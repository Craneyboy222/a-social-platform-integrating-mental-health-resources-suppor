import { Pool } from 'pg';
import { WellBeingTool } from '../models/WellBeingTool';
import { BaseRepository } from './BaseRepository';

class CategoryRepository extends BaseRepository<WellBeingTool> {
  constructor(pool: Pool) {
    super(pool, 'well_being_tools');
  }

  async findByType(type: string): Promise<WellBeingTool[]> {
    try {
      const result = await this.pool.query('SELECT * FROM well_being_tools WHERE type = $1', [type]);
      return result.rows;
    } catch (error) {
      console.error('Error finding well-being tools by type:', error);
      throw new Error('Database query failed');
    }
  }

  async create(tool: WellBeingTool): Promise<void> {
    try {
      await this.pool.query(
        'INSERT INTO well_being_tools (name, description, type) VALUES ($1, $2, $3)',
        [tool.name, tool.description, tool.type]
      );
    } catch (error) {
      console.error('Error creating well-being tool:', error);
      throw new Error('Database query failed');
    }
  }
}

export { CategoryRepository };