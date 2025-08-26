import { Pool } from 'pg';

global.beforeEach(async () => {
  const pool = new Pool({ connectionString: process.env.DATABASE_URL });
  await pool.query('BEGIN');
  global.__POOL__ = pool;
});

global.afterEach(async () => {
  await global.__POOL__.query('ROLLBACK');
});