const { Farm, Plot } = require('../models');

/**
 * @openapi
 * /api/farms:
 *   get:
 *     summary: Get all farms
 *     tags: [Exploitation]
 *     parameters:
 *       - in: query
 *         name: limit
 *         schema: { type: integer }
 *       - in: query
 *         name: offset
 *         schema: { type: integer }
 *     responses:
 *       200:
 *         description: List of farms
 */
exports.getFarms = async (req, res) => {
  try {
    const { limit = 10, offset = 0 } = req.query;
    const farms = await Farm.findAll({
      limit: parseInt(limit),
      offset: parseInt(offset),
    });
    res.json(farms.map(f => ({
      ...f.toJSON(),
      plot_count: 0, 
      manager_name: 'John Doe' 
    })));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * @openapi
 * /api/farms:
 *   post:
 *     summary: Create a new farm
 *     tags: [Exploitation]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name: { type: string }
 *               location: { type: string }
 *               manager_id: { type: integer }
 *               culture_type: { type: string }
 *     responses:
 *       201:
 *         description: Farm created
 */
exports.createFarm = async (req, res) => {
  try {
    const farm = await Farm.create(req.body);
    res.status(201).json(farm);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * @openapi
 * /api/plots:
 *   get:
 *     summary: Get all plots
 *     tags: [Exploitation]
 *     parameters:
 *       - in: query
 *         name: farm_id
 *         schema: { type: integer }
 *       - in: query
 *         name: culture_type
 *         schema: { type: string }
 *       - in: query
 *         name: limit
 *         schema: { type: integer }
 *       - in: query
 *         name: offset
 *         schema: { type: integer }
 *     responses:
 *       200:
 *         description: List of plots
 */
exports.getPlots = async (req, res) => {
  try {
    const { farm_id, culture_type, limit = 10, offset = 0 } = req.query;
    const where = {};
    if (farm_id) where.farm_id = farm_id;
    if (culture_type) where.culture = culture_type;

    const plots = await Plot.findAll({
      where,
      limit: parseInt(limit),
      offset: parseInt(offset),
    });
    res.json(plots);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
