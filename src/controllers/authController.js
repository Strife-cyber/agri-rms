const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { User } = require('../models');

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'secret', {
    expiresIn: '30d',
  });
};

/**
 * @openapi
 * /api/auth/register:
 *   post:
 *     summary: Register a new user
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               firstname: { type: string }
 *               lastname: { type: string }
 *               email: { type: string }
 *               password: { type: string }
 *               role: { type: string }
 *               farm_id: { type: number }
 *     responses:
 *       201:
 *         description: User created
 */
exports.register = async (req, res) => {
  try {
    const { firstname, lastname, email, password, role, farm_id } = req.body;

    const userExists = await User.findOne({ where: { email } });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    await User.create({
      firstname,
      lastname,
      email,
      password: hashedPassword,
      role,
      farm_id,
    });

    res.status(201).json({ message: 'User created' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * @openapi
 * /api/auth/login:
 *   post:
 *     summary: Login user
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               username: { type: string }
 *               password: { type: string }
 *     responses:
 *       200:
 *         description: Login successful
 */
exports.login = async (req, res) => {
  try {
    const { username, password } = req.body; // username is email in spec

    const user = await User.findOne({ where: { email: username } });

    if (user && (await bcrypt.compare(password, user.password))) {
      user.last_login = new Date();
      await user.save();

      res.json({
        token: generateToken(user.id),
        user: {
          id: user.id,
          role: user.role,
          name: `${user.firstname} ${user.lastname}`,
        },
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * @openapi
 * /api/users:
 *   get:
 *     summary: Get all users
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: limit
 *         schema: { type: integer }
 *       - in: query
 *         name: offset
 *         schema: { type: integer }
 *     responses:
 *       200:
 *         description: List of users
 */
exports.getUsers = async (req, res) => {
  try {
    const { limit = 10, offset = 0 } = req.query;
    const users = await User.findAll({
      attributes: ['id', 'firstname', 'lastname', 'email', 'role', 'last_login', 'status'],
      limit: parseInt(limit),
      offset: parseInt(offset),
    });

    const formattedUsers = users.map(u => ({
      id: u.id,
      name: `${u.firstname} ${u.lastname}`,
      email: u.email,
      role: u.role,
      last_login: u.last_login,
      status: u.status
    }));

    res.json(formattedUsers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
