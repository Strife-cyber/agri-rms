const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Setting = sequelize.define('Setting', {
  org_name: { type: DataTypes.STRING, defaultValue: 'AgriCorp' },
  timezone: { type: DataTypes.STRING, defaultValue: 'Europe/Paris' },
  notifications: { 
    type: DataTypes.JSON, 
    defaultValue: { stock_alerts: true, weekly_reports: false } 
  },
}, {
  underscored: true,
});

module.exports = Setting;
