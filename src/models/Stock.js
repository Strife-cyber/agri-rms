const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Stock = sequelize.define('Stock', {
  name: { type: DataTypes.STRING, allowNull: false },
  type: { type: DataTypes.ENUM('FERTILIZER', 'PHYTO', 'SEED'), allowNull: false },
  quantity: { type: DataTypes.FLOAT, defaultValue: 0 },
  unit: { type: DataTypes.ENUM('kg', 'L'), allowNull: false },
  threshold: { type: DataTypes.FLOAT, defaultValue: 0 },
  warehouse: { type: DataTypes.STRING },
}, {
  underscored: true,
});

module.exports = Stock;
