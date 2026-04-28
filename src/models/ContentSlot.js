import { DataTypes } from 'sequelize';
import sequelize from '../utils/database.js';

const ContentSlot = sequelize.define('ContentSlot', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  subject: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  teacher_id: {
    type: DataTypes.UUID,
    allowNull: false,
  }
}, {
  tableName: 'content_slots',
});

export default ContentSlot;
