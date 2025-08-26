import { Request, Response, NextFunction } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { Pool } from 'pg';
import { validationResult } from 'express-validator';
import { OAuth2Client } from 'google-auth-library';
import { User } from '../models/user'; // Assume this is a TypeScript interface

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: parseInt(process.env.DB_PORT || '5432'),
});

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

export class UserService {
  public static async getUsers(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await pool.query('SELECT id, username, email, created_at FROM Users');
      return res.status(200).json(result.rows);
    } catch (error) {
      console.error('Error fetching users:', error);
      return res.status(500).json({ error: 'Internal Server Error' });
    }
  }

  public static async createUser(req: Request, res: Response, next: NextFunction) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const { username, password, email } = req.body;
    try {
      const salt = await bcrypt.genSalt(10);
      const passwordHash = await bcrypt.hash(password, salt);
      const result = await pool.query(
        'INSERT INTO Users (username, password_hash, email) VALUES ($1, $2, $3) RETURNING id, username, email',
        [username, passwordHash, email]
      );
      return res.status(201).json(result.rows[0]);
    } catch (error) {
      console.error('Error creating user:', error);
      if (error.code === '23505') {
        return res.status(409).json({ error: 'Username or email already exists' });
      }
      return res.status(500).json({ error: 'Internal Server Error' });
    }
  }

  public static async getUser(req: Request, res: Response, next: NextFunction) {
    const userId = parseInt(req.params.id);
    try {
      const result = await pool.query('SELECT id, username, email, created_at FROM Users WHERE id = $1', [userId]);
      if (result.rows.length === 0) {
        return res.status(404).json({ error: 'User not found' });
      }
      return res.status(200).json(result.rows[0]);
    } catch (error) {
      console.error('Error fetching user:', error);
      return res.status(500).json({ error: 'Internal Server Error' });
    }
  }

  public static async updateUser(req: Request, res: Response, next: NextFunction) {
    const userId = parseInt(req.params.id);
    const { username, email } = req.body;
    try {
      const result = await pool.query(
        'UPDATE Users SET username = $1, email = $2 WHERE id = $3 RETURNING id, username, email',
        [username, email, userId]
      );
      if (result.rows.length === 0) {
        return res.status(404).json({ error: 'User not found' });
      }
      return res.status(200).json(result.rows[0]);
    } catch (error) {
      console.error('Error updating user:', error);
      return res.status(500).json({ error: 'Internal Server Error' });
    }
  }

  public static async deleteUser(req: Request, res: Response, next: NextFunction) {
    const userId = parseInt(req.params.id);
    try {
      const result = await pool.query('DELETE FROM Users WHERE id = $1 RETURNING id', [userId]);
      if (result.rows.length === 0) {
        return res.status(404).json({ error: 'User not found' });
      }
      return res.status(204).send();
    } catch (error) {
      console.error('Error deleting user:', error);
      return res.status(500).json({ error: 'Internal Server Error' });
    }
  }

  public static async authenticateUser(req: Request, res: Response, next: NextFunction) {
    const { email, password } = req.body;
    try {
      const result = await pool.query('SELECT id, username, password_hash FROM Users WHERE email = $1', [email]);
      if (result.rows.length === 0) {
        return res.status(401).json({ error: 'Invalid email or password' });
      }
      const user = result.rows[0];
      const isMatch = await bcrypt.compare(password, user.password_hash);
      if (!isMatch) {
        return res.status(401).json({ error: 'Invalid email or password' });
      }
      const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET as string, { expiresIn: '1h' });
      return res.status(200).json({ token, user: { id: user.id, username: user.username } });
    } catch (error) {
      console.error('Error authenticating user:', error);
      return res.status(500).json({ error: 'Internal Server Error' });
    }
  }

  public static async googleSignIn(req: Request, res: Response, next: NextFunction) {
    const { tokenId } = req.body;
    try {
      const ticket = await client.verifyIdToken({
        idToken: tokenId,
        audience: process.env.GOOGLE_CLIENT_ID,
      });
      const payload = ticket.getPayload();
      if (!payload) {
        return res.status(401).json({ error: 'Invalid token' });
      }
      const { email, name } = payload;
      const result = await pool.query('SELECT id, username FROM Users WHERE email = $1', [email]);
      let user = result.rows[0];
      if (!user) {
        const newUserResult = await pool.query(
          'INSERT INTO Users (username, email) VALUES ($1, $2) RETURNING id, username',
          [name, email]
        );
        user = newUserResult.rows[0];
      }
      const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET as string, { expiresIn: '1h' });
      return res.status(200).json({ token, user });
    } catch (error) {
      console.error('Error during Google sign-in:', error);
      return res.status(500).json({ error: 'Internal Server Error' });
    }
  }
}

// Note: Proper TypeScript types for the User model and environment variable handling are assumed to be defined elsewhere in your application.