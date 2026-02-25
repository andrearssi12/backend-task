const { DataTypes } = require('sequelize');
const sequelize = require('./sequelize');

const User = sequelize.define('User', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  name: { type: DataTypes.STRING(120), allowNull: false },
  email: { type: DataTypes.STRING(120), allowNull: false, unique: true },
  role: { type: DataTypes.STRING(40), allowNull: false },
  hashed_password: { type: DataTypes.STRING(255), allowNull: false },
  zone: { type: DataTypes.STRING(120), allowNull: true },
}, { timestamps: true });

module.exports = User;