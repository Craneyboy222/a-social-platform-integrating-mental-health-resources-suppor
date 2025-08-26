import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();
(async () => {
  try {
    await prisma.item.create({ data: { title: "Getting started with A social platform integrating mental health resources, support groups, and well-being tools to promote positive online interactions.", description: "Your first record in the system." } });
  } finally {
    await prisma.$disconnect();
  }
})();
