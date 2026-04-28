import { Content, ContentSchedule, ContentSlot } from '../models/index.js';
import { Op } from 'sequelize';

export const getLiveContent = async (req, res) => {
  try {
    const { teacherId } = req.params;
    const { subject } = req.query;

    const now = new Date();

    // 1. Find all approved content for this teacher within the active time window
    const eligibleContent = await Content.findAll({
      where: {
        uploaded_by: teacherId,
        status: 'approved',
        start_time: { [Op.lte]: now },
        end_time: { [Op.gte]: now },
        ...(subject && { subject }), // Optional filter by subject
      },
      include: [{ model: ContentSchedule, as: 'schedule' }],
      order: [['created_at', 'ASC']],
    });

    if (eligibleContent.length === 0) {
      return res.json({ message: 'No content available' });
    }

    // 2. Group by subject if no subject was specified, or just handle the requested subject
    // For the assignment, usually students hit specific teacher endpoints.
    // If a subject is specified, we filter strictly. If not, we might pick the first subject or return all?
    // The prompt says "Students hit a teacher-specific public endpoint... applies scheduling/rotation logic only for that teacher's content".
    // "Returns the currently active content for that teacher".
    
    // Let's assume the system rotates across ALL active content for that teacher, 
    // OR if subject is provided, rotates within that subject.
    // Let's implement rotation within the filtered set.

    const totalDuration = eligibleContent.reduce((acc, item) => acc + (item.schedule?.duration || 5), 0);
    
    if (totalDuration === 0) return res.json({ message: 'No content available' });

    // Calculate current position in the rotation cycle (in minutes)
    // We use the current timestamp (minutes) modulo total duration
    const currentMinutes = Math.floor(Date.now() / 60000);
    const cycleOffset = currentMinutes % totalDuration;

    let accumulatedTime = 0;
    let activeItem = null;

    for (const item of eligibleContent) {
      const duration = item.schedule?.duration || 5;
      if (cycleOffset >= accumulatedTime && cycleOffset < accumulatedTime + duration) {
        activeItem = item;
        break;
      }
      accumulatedTime += duration;
    }

    if (!activeItem) {
      // Fallback to first item if calculation fails for some reason
      activeItem = eligibleContent[0];
    }

    res.json({
      active: true,
      content: {
        id: activeItem.id,
        title: activeItem.title,
        description: activeItem.description,
        subject: activeItem.subject,
        file_url: activeItem.file_url,
        file_type: activeItem.file_type,
      }
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
