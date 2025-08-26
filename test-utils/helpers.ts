import { Pool } from 'pg';

export async function createTestUser(pool: Pool, username: string, password: string, email: string) {
  const result = await pool.query(
    'INSERT INTO Users (username, password_hash, email) VALUES ($1, $2, $3) RETURNING *',
    [username, password, email]
  );
  return result.rows[0];
}

export async function deleteTestUser(pool: Pool, userId: number) {
  await pool.query('DELETE FROM Users WHERE id = $1', [userId]);
}