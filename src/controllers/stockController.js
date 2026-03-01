const { Stock } = require('../models');

/**
 * @openapi
 * /api/stocks:
 *   get:
 *     summary: Get all stock items
 *     tags: [Inventory]
 *     parameters:
 *       - in: query
 *         name: limit
 *         schema: { type: integer }
 *       - in: query
 *         name: offset
 *         schema: { type: integer }
 *     responses:
 *       200:
 *         description: List of stocks
 */
exports.getStocks = async (req, res) => {
  try {
    const { limit = 10, offset = 0 } = req.query;
    const stocks = await Stock.findAll({
      limit: parseInt(limit),
      offset: parseInt(offset),
    });
    res.json(stocks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * @openapi
 * /api/stocks/{id}/adjust:
 *   patch:
 *     summary: Adjust stock level
 *     tags: [Inventory]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               adjustment: { type: number }
 *               reason: { type: string }
 *     responses:
 *       200:
 *         description: Stock adjusted
 */
exports.adjustStock = async (req, res) => {
  try {
    const { id } = req.params;
    const { adjustment, reason } = req.body;

    const stock = await Stock.findByPk(id);
    if (!stock) return res.status(404).json({ message: 'Stock not found' });

    stock.quantity += adjustment;
    await stock.save();

    res.json(stock);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
