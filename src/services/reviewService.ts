import { Pool } from 'pg';
import { Logger } from 'winston';

const pool = new Pool();
const logger: Logger = require('../utils/logger');

export const createReview = async (userId: number, productId: number, rating: number, comment: string) => {
  try {
    const client = await pool.connect();
    const result = await client.query('INSERT INTO Reviews (user_id, product_id, rating, comment) VALUES ($1, $2, $3, $4) RETURNING *', [userId, productId, rating, comment]);
    client.release();
    return result.rows[0];
  } catch (error) {
    logger.error('Error creating review', { error });
    throw new Error('Review creation failed');
  }
};