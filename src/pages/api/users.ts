import { NextApiRequest, NextApiResponse } from 'next';
import bcrypt from 'bcrypt';
import { pool } from '../../utils/db';
import { verifyToken } from '../../utils/auth';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const client = await pool.connect();

    if (req.method === 'GET') {
      const result = await client.query('SELECT * FROM Users');
      res.status(200).json(result.rows);
    } else if (req.method === 'POST') {
      const { username, password, email } = req.body;
      const passwordHash = await bcrypt.hash(password, 10);
      await client.query('INSERT INTO Users (username, password_hash, email) VALUES ($1, $2, $3)', [username, passwordHash, email]);
      res.status(201).json({ message: 'User created' });
    } else {
      res.setHeader('Allow', ['GET', 'POST']);
      res.status(405).end(`Method ${req.method} Not Allowed`);
    }

    client.release();
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
}