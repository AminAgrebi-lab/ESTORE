import { PrismaClient } from '@prisma/client';

// Single shared Prisma client instance for the whole admin app (Singleton).
// Every server action imports `db` from here instead of opening
// its own connection.
export const db = new PrismaClient();