import { Pool } from 'pg';
import { validate } from '../lib/validation';

class DatabaseService {
  private pool: Pool;

  constructor() {
    this.pool = new Pool();
  }

  async query(queryText: string, params?: any[]): Promise<any> {
    const client = await this.pool.connect();
    try {
      const res = await client.query(queryText, params);
      return res.rows;
    } catch (error) {
      console.error('Database query error:', error);
      throw error;
    } finally {
      client.release();
    }
  }

  async validateAndQuery(schema: any, data: any, queryText: string, params?: any[]): Promise<any> {
    const validationResult = validate(schema, data);
    if (!validationResult.isValid) {
      throw new Error(validationResult.error);
    }
    return this.query(queryText, params);
  }
}

export default new DatabaseService();