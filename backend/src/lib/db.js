import { PrismaClient } from '@prisma/client';
export const prisma = new PrismaClient();

export async function initDb(){
  try {
    await prisma.$connect();
    console.log('Prisma: connected to database');
  } catch (err) {
    console.error('Prisma connection error', err);
    process.exit(1);
  }
}
