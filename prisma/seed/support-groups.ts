import { PrismaClient } from '@prisma/client';

export default async function seedSupportGroups(prisma: PrismaClient) {
  const supportGroups = [
    { name: 'Anxiety Support Group', description: 'A group for discussing anxiety and coping strategies.' },
    { name: 'Mindfulness Practitioners', description: 'A community for those practicing mindfulness.' }
  ];

  for (const group of supportGroups) {
    await prisma.supportGroup.create({ data: group });
  }
}