import cron from 'node-cron';
import { exec } from 'child_process';
import logger from '../utils/logger';

class BackupService {
  startBackupSchedule() {
    cron.schedule('0 0 * * *', () => {
      this.performBackup();
    });
  }

  performBackup() {
    exec('pg_dump mydatabase > backup.sql', (error, stdout, stderr) => {
      if (error) {
        logger.error('Backup failed', error);
        return;
      }
      logger.info('Backup successful', stdout);
    });
  }
}

export default new BackupService();