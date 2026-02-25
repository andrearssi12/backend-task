const { DataTypes } = require('sequelize');
const sequelize = require('./sequelize');
const User = require('./user');

const Task = sequelize.define('Task', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  title: { type: DataTypes.STRING(200), allowNull: false },
  status: { type: DataTypes.STRING(40), allowNull: false, defaultValue: 'pending' },
  start_time: { type: DataTypes.DATE, allowNull: true },
  end_time: { type: DataTypes.DATE, allowNull: true },
  duration_minutes: { type: DataTypes.INTEGER, allowNull: true },
  proof: { type: DataTypes.STRING(80), allowNull: true },
}, { timestamps: true });

Task.belongsTo(User, { foreignKey: 'owner_id', as: 'owner' });
User.hasMany(Task, { foreignKey: 'owner_id' });

module.exports = Task;