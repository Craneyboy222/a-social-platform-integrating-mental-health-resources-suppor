import { Pool } from 'pg';
import { logError } from './logger';

const pool = new Pool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: parseInt(process.env.DB_PORT || '5432', 10),
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000
});

export const query = async (text: string, params?: any[]) => {
  const client = await pool.connect();
  try {
    return await client.query(text, params);
  } catch (err) {
    logError('Database query error', err);
    throw err;
  } finally {
    client.release();
  }
};

export const getClient = async () => {
  return await pool.connect();
};