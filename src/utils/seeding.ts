import { Client } from 'pg';
import { logError } from './logger';

export async function seedDatabase(seedData: Array<{ table: string, data: any[] }>) {
  const client = new Client();
  try {
    await client.connect();
    for (const { table, data } of seedData) {
      for (const record of data) {
        const keys = Object.keys(record).join(', ');
        const values = Object.values(record).map(v => `'${v}'`).join(', ');
        await client.query(`INSERT INTO ${table} (${keys}) VALUES (${values})`);
      }
    }
    console.log('Database seeded successfully');
  } catch (error) {
    logError('Seeding Error', error);
    throw new Error('Seeding failed');
  } finally {
    await client.end();
  }
}