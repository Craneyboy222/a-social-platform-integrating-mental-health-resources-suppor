import { exec } from 'child_process';
import { logError } from './logger';

export function backupDatabase(outputPath: string) {
  exec(`pg_dump -U postgres -f ${outputPath}`, (error, stdout, stderr) => {
    if (error) {
      logError('Backup Error', error);
      throw new Error('Backup failed');
    }
    console.log('Backup successful:', stdout);
  });
}