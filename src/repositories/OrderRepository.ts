import { Pool } from 'pg';
import { SupportGroup } from '../models/SupportGroup';
import { BaseRepository } from './BaseRepository';

class OrderRepository extends BaseRepository<SupportGroup> {
  constructor(pool: Pool) {
    super(pool, 'support_groups');
  }

  async findByName(name: string): Promise<SupportGroup | null> {
    try {
      const result = await this.pool.query('SELECT * FROM support_groups WHERE name = $1', [name]);
      return result.rows[0] || null;
    } catch (error) {
      console.error('Error finding support group by name:', error);
      throw new Error('Database query failed');
    }
  }

  async create(group: SupportGroup): Promise<void> {
    try {
      await this.pool.query(
        'INSERT INTO support_groups (name, description) VALUES ($1, $2)',
        [group.name, group.description]
      );
    } catch (error) {
      console.error('Error creating support group:', error);
      throw new Error('Database query failed');
    }
  }
}

export { OrderRepository };