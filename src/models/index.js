import User from './User.js';
import Content from './Content.js';
import ContentSlot from './ContentSlot.js';
import ContentSchedule from './ContentSchedule.js';

// User - Content
User.hasMany(Content, { foreignKey: 'uploaded_by', as: 'uploadedContent' });
Content.belongsTo(User, { foreignKey: 'uploaded_by', as: 'teacher' });

User.hasMany(Content, { foreignKey: 'approved_by', as: 'approvedContent' });
Content.belongsTo(User, { foreignKey: 'approved_by', as: 'principal' });

// Slot - Schedule
ContentSlot.hasMany(ContentSchedule, { foreignKey: 'slot_id', as: 'schedules' });
ContentSchedule.belongsTo(ContentSlot, { foreignKey: 'slot_id', as: 'slot' });

// Content - Schedule
Content.hasOne(ContentSchedule, { foreignKey: 'content_id', as: 'schedule' });
ContentSchedule.belongsTo(Content, { foreignKey: 'content_id', as: 'content' });

export {
  User,
  Content,
  ContentSlot,
  ContentSchedule,
};
