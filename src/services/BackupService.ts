import { exec } from 'child_process';

class BackupService {
  backupDatabase() {
    exec('pg_dump mydatabase > backup.sql', (error, stdout, stderr) => {
      if (error) {
        console.error(`Backup error: ${error.message}`);
        return;
      }
      if (stderr) {
        console.error(`Backup stderr: ${stderr}`);
        return;
      }
      console.log('Backup completed successfully');
    });
  }
}

export default new BackupService();