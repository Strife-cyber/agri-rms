const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');

const auth = require('../controllers/authController');
const farm = require('../controllers/farmController');
const activity = require('../controllers/activityController');
const stock = require('../controllers/stockController');
const dashboard = require('../controllers/dashboardController');
const settings = require('../controllers/settingsController');

// Auth
router.post('/auth/login', auth.login);
router.post('/auth/register', auth.register);
router.get('/users', protect, authorize('admin'), auth.getUsers);

// Exploitation
router.get('/farms', protect, farm.getFarms);
router.post('/farms', protect, authorize('admin', 'manager'), farm.createFarm);
router.get('/plots', protect, farm.getPlots);

// Activities
router.get('/activities', protect, activity.getActivities);
router.post('/activities', protect, activity.createActivity);

// Inventory
router.get('/stocks', protect, stock.getStocks);
router.patch('/stocks/:id/adjust', protect, stock.adjustStock);

// Intelligence
router.get('/dashboard/stats', protect, dashboard.getStats);
router.get('/ai/forecast/yield', protect, dashboard.getForecast);
router.get('/reports/performance', protect, dashboard.getPerformance);

// Settings
router.get('/settings/org', protect, settings.getSettings);
router.put('/settings/org', protect, authorize('admin'), settings.updateSettings);

module.exports = router;
