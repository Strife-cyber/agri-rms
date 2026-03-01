const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Farm = sequelize.define('Farm', {
  name: { type: DataTypes.STRING, allowNull: false },
  location: { type: DataTypes.STRING },
  city: { type: DataTypes.STRING },
  surface_total: { type: DataTypes.FLOAT },
  culture_type: { type: DataTypes.STRING },
  status: { type: DataTypes.ENUM('active', 'maintenance'), defaultValue: 'active' },
  manager_id: { type: DataTypes.INTEGER },
}, {
  underscored: true,
});

module.exports = Farm;
