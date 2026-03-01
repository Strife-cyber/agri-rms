const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Activity = sequelize.define('Activity', {
  plot_id: { type: DataTypes.UUID, allowNull: false },
  type: { type: DataTypes.ENUM('PHYTO', 'SEEDING', 'HARVEST', 'OTHER'), allowNull: false },
  input_id: { type: DataTypes.INTEGER },
  quantity: { type: DataTypes.FLOAT },
  operator_id: { type: DataTypes.INTEGER },
  date: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  notes: { type: DataTypes.TEXT },
  status: { type: DataTypes.ENUM('pending', 'in_progress', 'completed'), defaultValue: 'pending' },
}, {
  underscored: true,
});

module.exports = Activity;
