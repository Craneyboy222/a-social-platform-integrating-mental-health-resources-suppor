import express, { Request, Response } from 'express';
import { body, validationResult } from 'express-validator';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { Pool } from 'pg';
import { User } from '../types';
import { logError } from '../utils/logger';
import { authenticateToken } from '../middleware/authMiddleware';

const router = express.Router();
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

// JWT Secret
const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret';

// Register a new user
router.post('/register', [
  body('username').isString().notEmpty(),
  body('email').isEmail(),
  body('password').isLength({ min: 6 })
], async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { username, email, password } = req.body;

  try {
    const client = await pool.connect();
    const userQuery = await client.query('SELECT * FROM Users WHERE email = $1', [email]);
    if (userQuery.rows.length > 0) {
      return res.status(400).json({ message: 'Email already in use' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const newUser = await client.query(
      'INSERT INTO Users (username, email, password_hash) VALUES ($1, $2, $3) RETURNING *',
      [username, email, passwordHash]
    );

    client.release();

    const user: User = newUser.rows[0];
    const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '1h' });
    res.status(201).json({ token, user });
  } catch (error) {
    logError(error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Login user
router.post('/login', [
  body('email').isEmail(),
  body('password').isString().notEmpty()
], async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { email, password } = req.body;

  try {
    const client = await pool.connect();
    const userQuery = await client.query('SELECT * FROM Users WHERE email = $1', [email]);
    if (userQuery.rows.length === 0) {
      return res.status(404).json({ message: 'User not found' });
    }

    const user: User = userQuery.rows[0];
    const isPasswordValid = await bcrypt.compare(password, user.password_hash);
    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Invalid password' });
    }

    const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '1h' });
    client.release();

    res.status(200).json({ token, user });
  } catch (error) {
    logError(error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Get current user profile
router.get('/profile', authenticateToken, async (req: Request, res: Response) => {
  const userId = req.user.userId;

  try {
    const client = await pool.connect();
    const userQuery = await client.query('SELECT id, username, email, created_at FROM Users WHERE id = $1', [userId]);
    client.release();

    if (userQuery.rows.length === 0) {
      return res.status(404).json({ message: 'User not found' });
    }

    const user: User = userQuery.rows[0];
    res.status(200).json(user);
  } catch (error) {
    logError(error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

export default router;
