import { Pool } from 'pg';
import { User } from '../models/User';
import { BaseRepository } from './BaseRepository';

class UserRepository extends BaseRepository<User> {
  constructor(pool: Pool) {
    super(pool, 'users');
  }

  async findByUsername(username: string): Promise<User | null> {
    try {
      const result = await this.pool.query('SELECT * FROM users WHERE username = $1', [username]);
      return result.rows[0] || null;
    } catch (error) {
      console.error('Error finding user by username:', error);
      throw new Error('Database query failed');
    }
  }

  async create(user: User): Promise<void> {
    try {
      await this.pool.query(
        'INSERT INTO users (username, password_hash, email) VALUES ($1, $2, $3)',
        [user.username, user.password_hash, user.email]
      );
    } catch (error) {
      console.error('Error creating user:', error);
      throw new Error('Database query failed');
    }
  }
}

export { UserRepository };