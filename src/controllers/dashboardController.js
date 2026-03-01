const { Plot, Activity } = require('../models');

/**
 * @openapi
 * /api/dashboard/stats:
 *   get:
 *     summary: Get dashboard global statistics
 *     tags: [Intelligence]
 *     responses:
 *       200:
 *         description: Global stats object
 */
exports.getStats = async (req, res) => {
  try {
    // Mocking stats for the prototype
    res.json({
      avg_yield: 8.4,
      yield_trend: 5.2,
      production_cost: 845,
      margin_est: 320,
      active_plots: 24,
      critical_stocks: 3
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * @openapi
 * /api/ai/forecast/yield:
 *   get:
 *     summary: Get AI yield forecast
 *     tags: [Intelligence]
 *     parameters:
 *       - in: query
 *         name: plot_id
 *         schema: { type: string }
 *       - in: query
 *         name: culture
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Yield forecast data
 */
exports.getForecast = async (req, res) => {
  try {
    res.json({
      predicted_yield: 8.7,
      confidence_score: 0.94,
      factors: ["weather", "soil_moisture"],
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * @openapi
 * /api/reports/performance:
 *   get:
 *     summary: Get performance reports
 *     tags: [Intelligence]
 *     responses:
 *       200:
 *         description: Performance KPIs list
 */
exports.getPerformance = async (req, res) => {
  try {
    res.json([
      { date: "2023-10-01", site: "North Field", culture: "Wheat", kpi: "Yield", value: 8.5, trend: 0.2 },
      { date: "2023-10-01", site: "South Field", culture: "Corn", kpi: "Yield", value: 9.1, trend: -0.1 }
    ]);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
