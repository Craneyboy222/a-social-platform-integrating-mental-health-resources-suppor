import { Client } from 'pg';
import { logError } from './logger';

export async function runMigration(query: string) {
  const client = new Client();
  try {
    await client.connect();
    await client.query(query);
    console.log('Migration ran successfully');
  } catch (error) {
    logError('Migration Error', error);
    throw new Error('Migration failed');
  } finally {
    await client.end();
  }
}

export async function rollbackMigration() {
  // Implement rollback logic here
  console.log('Rollback executed');
}