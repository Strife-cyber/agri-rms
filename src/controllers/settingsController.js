const { Setting } = require('../models');

/**
 * @openapi
 * /api/settings/org:
 *   get:
 *     summary: Get organization settings
 *     tags: [Settings]
 *     responses:
 *       200:
 *         description: Organization settings object
 */
exports.getSettings = async (req, res) => {
  try {
    let setting = await Setting.findOne();
    if (!setting) {
      setting = await Setting.create({});
    }
    res.json(setting);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * @openapi
 * /api/settings/org:
 *   put:
 *     summary: Update organization settings
 *     tags: [Settings]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               org_name: { type: string }
 *               timezone: { type: string }
 *               notifications: { type: object }
 *     responses:
 *       200:
 *         description: Settings updated
 */
exports.updateSettings = async (req, res) => {
  try {
    let setting = await Setting.findOne();
    if (!setting) {
      setting = await Setting.create(req.body);
    } else {
      await setting.update(req.body);
    }
    res.json(setting);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
