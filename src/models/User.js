const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const User = sequelize.define('User', {
  firstname: { type: DataTypes.STRING, allowNull: false },
  lastname: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false, unique: true, validate: { isEmail: true } },
  password: { type: DataTypes.STRING, allowNull: false },
  role: { type: DataTypes.ENUM('admin', 'manager', 'operator'), defaultValue: 'operator' },
  farm_id: { type: DataTypes.INTEGER },
  status: { type: DataTypes.ENUM('active', 'suspended'), defaultValue: 'active' },
  last_login: { type: DataTypes.DATE },
}, {
  underscored: true,
});

module.exports = User;
