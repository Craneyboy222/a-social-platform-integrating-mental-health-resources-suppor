import { Pool } from 'pg';

class ConnectionPoolService {
  private pool: Pool;

  constructor() {
    this.pool = new Pool({
      max: 20,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 2000,
    });
  }

  getPool() {
    return this.pool;
  }
}

export default new ConnectionPoolService();