import { PrismaClient, Role } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

const SKILLS: Array<[string, string]> = [
  ['NestJS', 'Backend'], ['Node.js', 'Backend'], ['TypeScript', 'Langage'], ['JavaScript', 'Langage'],
  ['Python', 'Langage'], ['Java', 'Langage'], ['PHP', 'Langage'], ['Spring Boot', 'Backend'],
  ['Laravel', 'Backend'], ['React', 'Frontend'], ['Angular', 'Frontend'], ['Vue.js', 'Frontend'],
  ['HTML/CSS', 'Frontend'], ['PostgreSQL', 'Base de données'], ['MySQL', 'Base de données'],
  ['MongoDB', 'Base de données'], ['SQL', 'Base de données'], ['Docker', 'DevOps'], ['Git', 'Outils'],
  ['Linux', 'Système'], ['CI/CD', 'DevOps'], ['REST API', 'Backend'], ['Réseaux', 'Réseaux'],
  ['Cybersécurité', 'Sécurité'], ['Machine Learning', 'IA'], ['UML', 'Conception'], ['Figma', 'Design'],
];

async function main() {
  const adminEmail = (process.env.ADMIN_EMAIL ?? 'admin@interntrack.local').toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD ?? 'Admin12345';

  await prisma.user.upsert({
    where: { email: adminEmail },
    update: {},
    create: { email: adminEmail, passwordHash: await bcrypt.hash(adminPassword, 10), role: Role.ADMIN },
  });

  for (const [name, category] of SKILLS) {
    await prisma.skill.upsert({ where: { name }, update: { category }, create: { name, category } });
  }

  console.log(`Seed terminé : admin ${adminEmail} + ${SKILLS.length} compétences.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
