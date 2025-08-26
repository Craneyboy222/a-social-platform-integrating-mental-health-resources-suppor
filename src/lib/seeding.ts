import { seedDatabase } from '../utils/seeding';

export const runSeed = async () => {
  try {
    await seedDatabase();
    console.log('Seeding completed successfully.');
  } catch (err) {
    console.error('Seeding failed:', err);
  }
};