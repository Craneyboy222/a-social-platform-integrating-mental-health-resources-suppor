import { Pool } from 'pg';

class SeedingService {
  private pool: Pool;

  constructor() {
    this.pool = new Pool();
  }

  async seedDatabase() {
    const client = await this.pool.connect();
    try {
      await client.query("INSERT INTO Users (username, password_hash, email) VALUES ('testuser', 'hashedpassword', 'test@example.com');");
      console.log('Database seeding completed');
    } catch (error) {
      console.error('Database seeding error:', error);
    } finally {
      client.release();
    }
  }
}

export default new SeedingService();