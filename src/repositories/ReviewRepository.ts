import { Pool } from 'pg';
import { Message } from '../models/Message';
import { BaseRepository } from './BaseRepository';

class ReviewRepository extends BaseRepository<Message> {
  constructor(pool: Pool) {
    super(pool, 'messages');
  }

  async findMessagesByGroupId(groupId: number): Promise<Message[]> {
    try {
      const result = await this.pool.query('SELECT * FROM messages WHERE group_id = $1', [groupId]);
      return result.rows;
    } catch (error) {
      console.error('Error retrieving messages by group ID:', error);
      throw new Error('Database query failed');
    }
  }

  async create(message: Message): Promise<void> {
    try {
      await this.pool.query(
        'INSERT INTO messages (sender_id, group_id, content) VALUES ($1, $2, $3)',
        [message.sender_id, message.group_id, message.content]
      );
    } catch (error) {
      console.error('Error sending message:', error);
      throw new Error('Database query failed');
    }
  }
}

export { ReviewRepository };