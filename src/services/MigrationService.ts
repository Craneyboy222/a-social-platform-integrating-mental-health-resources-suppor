import { exec } from 'child_process';

class MigrationService {
  runMigrations() {
    exec('npm run migrate', (error, stdout, stderr) => {
      if (error) {
        console.error(`Migration error: ${error.message}`);
        return;
      }
      if (stderr) {
        console.error(`Migration stderr: ${stderr}`);
        return;
      }
      console.log(`Migration stdout: ${stdout}`);
    });
  }
}

export default new MigrationService();