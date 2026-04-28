import { DataTypes } from 'sequelize';
import sequelize from '../utils/database.js';

const ContentSchedule = sequelize.define('ContentSchedule', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  content_id: {
    type: DataTypes.UUID,
    allowNull: false,
  },
  slot_id: {
    type: DataTypes.UUID,
    allowNull: false,
  },
  rotation_order: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
  duration: {
    type: DataTypes.INTEGER,
    defaultValue: 5, // Default 5 minutes
  },
}, {
  tableName: 'content_schedules',
});

export default ContentSchedule;
