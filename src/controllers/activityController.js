const { Activity, Plot } = require('../models');

/**
 * @openapi
 * /api/activities:
 *   get:
 *     summary: Get all activities
 *     tags: [Operations]
 *     parameters:
 *       - in: query
 *         name: period
 *         schema: { type: string }
 *       - in: query
 *         name: type
 *         schema: { type: string }
 *       - in: query
 *         name: plot_id
 *         schema: { type: string }
 *       - in: query
 *         name: limit
 *         schema: { type: integer }
 *       - in: query
 *         name: offset
 *         schema: { type: integer }
 *     responses:
 *       200:
 *         description: List of activities
 */
exports.getActivities = async (req, res) => {
  try {
    const { period, type, plot_id, limit = 10, offset = 0 } = req.query;
    const where = {};
    if (type) where.type = type;
    if (plot_id) where.plot_id = plot_id;
    // period logic would go here

    const activities = await Activity.findAll({
      where,
      include: [{ model: Plot, attributes: ['name'] }],
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [['date', 'DESC']]
    });

    res.json(activities.map(a => ({
      id: a.id,
      date: a.date,
      plot_name: a.Plot ? a.Plot.name : 'Unknown',
      type: a.type,
      operator: 'Operator Name', // Would join with User
      notes: a.notes,
      status: a.status
    })));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * @openapi
 * /api/activities:
 *   post:
 *     summary: Log a new field intervention
 *     tags: [Operations]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               plot_id: { type: string }
 *               type: { type: string, enum: [PHYTO, SEEDING, HARVEST] }
 *               input_id: { type: integer }
 *               quantity: { type: number }
 *     responses:
 *       201:
 *         description: Activity logged
 */
exports.createActivity = async (req, res) => {
  try {
    const activity = await Activity.create(req.body);
    res.status(201).json(activity);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
