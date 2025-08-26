import { Pool } from 'pg';
import { logError } from './logger';

const pool = new Pool({
  max: 20,
  connectionTimeoutMillis: 0,
  idleTimeoutMillis: 10000
});

export async function query(text: string, params?: any[]) {
  const client = await pool.connect();
  try {
    const res = await client.query(text, params);
    return res;
  } catch (error) {
    logError('Query Error', error);
    throw new Error('Query failed');
  } finally {
    client.release();
  }
}

export default pool;