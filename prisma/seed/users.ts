import { PrismaClient } from '@prisma/client';

export default async function seedUsers(prisma: PrismaClient) {
  const users = [
    { username: 'john_doe', password_hash: 'hashed_password_1', email: 'john@example.com' },
    { username: 'jane_doe', password_hash: 'hashed_password_2', email: 'jane@example.com' }
  ];

  for (const user of users) {
    await prisma.user.create({ data: user });
  }
}