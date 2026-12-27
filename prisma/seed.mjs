import { PrismaClient } from '@prisma/client';
import {
  fallbackHero,
  fallbackAbout,
  fallbackContact,
  fallbackProjects,
  fallbackSkills,
  fallbackExperiences,
} from '../src/lib/fallbackData.ts';

const prisma = new PrismaClient();

async function main() {
  if ((await prisma.heroContent.count()) === 0) {
    await prisma.heroContent.create({ data: fallbackHero });
    console.log('Seeded hero_content');
  }

  if ((await prisma.aboutContent.count()) === 0) {
    await prisma.aboutContent.create({ data: fallbackAbout });
    console.log('Seeded about_content');
  }

  if ((await prisma.contactInfo.count()) === 0) {
    await prisma.contactInfo.create({ data: fallbackContact });
    console.log('Seeded contact_info');
  }

  if ((await prisma.project.count()) === 0) {
    await prisma.project.createMany({
      data: fallbackProjects.map((p) => ({
        ...p,
        tags: p.tags ?? [],
        order_index: p.order_index ?? 0,
      })),
    });
    console.log(`Seeded ${fallbackProjects.length} projects`);
  }

  if ((await prisma.skill.count()) === 0) {
    await prisma.skill.createMany({
      data: fallbackSkills.map((s) => ({
        ...s,
        level: s.level ?? 0,
        order_index: s.order_index ?? 0,
      })),
    });
    console.log(`Seeded ${fallbackSkills.length} skills`);
  }

  if ((await prisma.experience.count()) === 0) {
    await prisma.experience.createMany({
      data: fallbackExperiences.map((e) => ({
        ...e,
        technologies: e.technologies ?? [],
        order_index: e.order_index ?? 0,
      })),
    });
    console.log(`Seeded ${fallbackExperiences.length} experiences`);
  }
}

main()
  .catch((err) => {
    console.error('Seed error:', err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
