import { Pool } from 'pg';
import { Resource } from '../models/Resource';
import { BaseRepository } from './BaseRepository';

class ProductRepository extends BaseRepository<Resource> {
  constructor(pool: Pool) {
    super(pool, 'resources');
  }

  async findByType(type: string): Promise<Resource[]> {
    try {
      const result = await this.pool.query('SELECT * FROM resources WHERE type = $1', [type]);
      return result.rows;
    } catch (error) {
      console.error('Error finding resources by type:', error);
      throw new Error('Database query failed');
    }
  }

  async create(resource: Resource): Promise<void> {
    try {
      await this.pool.query(
        'INSERT INTO resources (title, description, url, type) VALUES ($1, $2, $3, $4)',
        [resource.title, resource.description, resource.url, resource.type]
      );
    } catch (error) {
      console.error('Error creating resource:', error);
      throw new Error('Database query failed');
    }
  }
}

export { ProductRepository };