import { Pool } from 'pg';
import { UserProgress } from '../models/UserProgress';
import { BaseRepository } from './BaseRepository';

class NotificationRepository extends BaseRepository<UserProgress> {
  constructor(pool: Pool) {
    super(pool, 'user_progress');
  }

  async findProgressByUserId(userId: number): Promise<UserProgress[]> {
    try {
      const result = await this.pool.query('SELECT * FROM user_progress WHERE user_id = $1', [userId]);
      return result.rows;
    } catch (error) {
      console.error('Error retrieving user progress:', error);
      throw new Error('Database query failed');
    }
  }

  async updateProgress(progress: UserProgress): Promise<void> {
    try {
      await this.pool.query(
        'UPDATE user_progress SET progress_data = $1, updated_at = $2 WHERE user_id = $3 AND tool_id = $4',
        [progress.progress_data, progress.updated_at, progress.user_id, progress.tool_id]
      );
    } catch (error) {
      console.error('Error updating user progress:', error);
      throw new Error('Database query failed');
    }
  }
}

export { NotificationRepository };