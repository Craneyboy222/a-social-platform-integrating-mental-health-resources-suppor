import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { User } from '../models/User';
import { authenticateToken } from '../middleware/authenticateToken';

const router = express.Router();

// Environment variables
const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret';

// Error handling middleware
const handleErrors = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// GET /api/users - Retrieve all users
router.get('/', authenticateToken, async (req: Request, res: Response) => {
  try {
    const users = await User.findAll();
    res.json(users);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /api/users - Create a new user
router.post(
  '/',
  [
    body('username').isString().withMessage('Username must be a string'),
    body('password').isLength({ min: 5 }).withMessage('Password must be at least 5 characters long'),
    body('email').isEmail().withMessage('Email must be valid'),
  ],
  handleErrors,
  async (req: Request, res: Response) => {
    try {
      const { username, password, email } = req.body;
      const hashedPassword = await bcrypt.hash(password, 10);

      const user = await User.create({
        username,
        password_hash: hashedPassword,
        email,
      });

      res.status(201).json(user);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
);

// GET /api/users/:id - Retrieve user by ID
router.get(
  '/:id',
  [param('id').isInt().withMessage('ID must be an integer')],
  handleErrors,
  authenticateToken,
  async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const user = await User.findByPk(id);

      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }

      res.json(user);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
);

// PUT /api/users/:id - Update user by ID
router.put(
  '/:id',
  [
    param('id').isInt().withMessage('ID must be an integer'),
    body('username').optional().isString().withMessage('Username must be a string'),
    body('password').optional().isLength({ min: 5 }).withMessage('Password must be at least 5 characters long'),
    body('email').optional().isEmail().withMessage('Email must be valid'),
  ],
  handleErrors,
  authenticateToken,
  async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const { username, password, email } = req.body;

      const user = await User.findByPk(id);

      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }

      if (username) user.username = username;
      if (email) user.email = email;
      if (password) user.password_hash = await bcrypt.hash(password, 10);

      await user.save();

      res.json(user);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
);

// DELETE /api/users/:id - Delete user by ID
router.delete(
  '/:id',
  [param('id').isInt().withMessage('ID must be an integer')],
  handleErrors,
  authenticateToken,
  async (req: Request, res: Response) => {
    try {
      const { id } = req.params;

      const user = await User.findByPk(id);

      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }

      await user.destroy();

      res.json({ message: 'User deleted successfully' });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
);

export default router;
