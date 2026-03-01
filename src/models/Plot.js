const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Plot = sequelize.define('Plot', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  name: { type: DataTypes.STRING, allowNull: false },
  farm_id: { type: DataTypes.INTEGER, allowNull: false },
  culture: { type: DataTypes.STRING },
  surface: { type: DataTypes.FLOAT },
  geo_json: { type: DataTypes.JSON },
  last_activity: { type: DataTypes.DATE },
}, {
  underscored: true,
});

module.exports = Plot;
