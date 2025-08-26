import { Pool } from 'pg';

class AuditLogRepository {
  private pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async logAction(userId: number, action: string, details: string): Promise<void> {
    try {
      await this.pool.query(
        'INSERT INTO audit_logs (user_id, action, details, created_at) VALUES ($1, $2, $3, NOW())',
        [userId, action, details]
      );
    } catch (error) {
      console.error('Error logging audit action:', error);
      throw new Error('Database query failed');
    }
  }
}

export { AuditLogRepository };