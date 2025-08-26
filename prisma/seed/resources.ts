import { PrismaClient } from '@prisma/client';

export default async function seedResources(prisma: PrismaClient) {
  const resources = [
    { title: 'Mindfulness Guide', description: 'A comprehensive guide to mindfulness.', url: 'https://example.com/mindfulness', type: 'Guide' },
    { title: 'Anxiety Management', description: 'Techniques for managing anxiety.', url: 'https://example.com/anxiety', type: 'Article' }
  ];

  for (const resource of resources) {
    await prisma.resource.create({ data: resource });
  }
}