const User = require('./User');
const Farm = require('./Farm');
const Plot = require('./Plot');
const Activity = require('./Activity');
const Stock = require('./Stock');
const Setting = require('./Setting');

// Associations
Farm.hasMany(Plot, { foreignKey: 'farm_id' });
Plot.belongsTo(Farm, { foreignKey: 'farm_id' });

Farm.hasMany(User, { foreignKey: 'farm_id' });
User.belongsTo(Farm, { foreignKey: 'farm_id' });

Plot.hasMany(Activity, { foreignKey: 'plot_id' });
Activity.belongsTo(Plot, { foreignKey: 'plot_id' });

User.hasMany(Activity, { foreignKey: 'operator_id', as: 'operatedActivities' });
Activity.belongsTo(User, { foreignKey: 'operator_id', as: 'operator' });

module.exports = {
  User,
  Farm,
  Plot,
  Activity,
  Stock,
  Setting
};
