import { Pool } from 'pg';
import { Logger } from 'winston';

const pool = new Pool();
const logger: Logger = require('../utils/logger');

export const createCategory = async (name: string, description: string) => {
  try {
    const client = await pool.connect();
    const result = await client.query('INSERT INTO Categories (name, description) VALUES ($1, $2) RETURNING *', [name, description]);
    client.release();
    return result.rows[0];
  } catch (error) {
    logger.error('Error creating category', { error });
    throw new Error('Category creation failed');
  }
};