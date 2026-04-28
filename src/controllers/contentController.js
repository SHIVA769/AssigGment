import { Content, ContentSlot, ContentSchedule, User } from '../models/index.js';

export const uploadContent = async (req, res) => {
  try {
    const { title, description, subject, start_time, end_time, duration } = req.body;

    if (!req.file) return res.status(400).json({ message: 'File is required' });

    const content = await Content.create({
      title,
      description,
      subject,
      start_time: start_time || null,
      end_time: end_time || null,
      file_url: `/uploads/${req.file.filename}`,
      file_type: req.file.mimetype,
      file_size: req.file.size,
      uploaded_by: req.user.id,
      status: 'pending',
    });

    // If duration is provided, we can pre-create a schedule (optional, or wait for approval)
    // Actually, let's create a slot if it doesn't exist for this teacher/subject
    let slot = await ContentSlot.findOne({ where: { subject, teacher_id: req.user.id } });
    if (!slot) {
      slot = await ContentSlot.create({ subject, teacher_id: req.user.id });
    }

    await ContentSchedule.create({
      content_id: content.id,
      slot_id: slot.id,
      duration: duration || 5, // Default 5 mins
      rotation_order: 0, // Simplified
    });

    res.status(201).json({ message: 'Content uploaded and pending approval', content });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getTeacherContent = async (req, res) => {
  try {
    const content = await Content.findAll({ 
      where: { uploaded_by: req.user.id },
      include: [{ model: ContentSchedule, as: 'schedule' }]
    });
    res.json(content);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getPendingContent = async (req, res) => {
  try {
    const content = await Content.findAll({ 
      where: { status: 'pending' },
      include: [{ model: User, as: 'teacher', attributes: ['name', 'email'] }]
    });
    res.json(content);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const approveRejectContent = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, rejection_reason } = req.body;

    if (!['approved', 'rejected'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const content = await Content.findByPk(id);
    if (!content) return res.status(404).json({ message: 'Content not found' });

    content.status = status;
    content.rejection_reason = status === 'rejected' ? rejection_reason : null;
    content.approved_by = req.user.id;
    content.approved_at = status === 'approved' ? new Date() : null;

    await content.save();

    res.json({ message: `Content ${status}`, content });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
