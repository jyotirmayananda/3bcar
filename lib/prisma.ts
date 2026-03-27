// lib/prisma.ts
let prisma: any;

if (process.env.NODE_ENV === "production") {
  try {
    const { PrismaClient } = require("@prisma/client");
    prisma = new PrismaClient();
  } catch {
    console.warn("Prisma client not generated yet. Using mock client for build.");
    prisma = {
      user: { findUnique: () => Promise.resolve(null), update: () => Promise.resolve({}) },
      order: { create: () => Promise.resolve({}), findMany: () => Promise.resolve([]) },
    };
  }
} else {
  const { PrismaClient } = require("@prisma/client");
  if (!global.prisma) {
    global.prisma = new PrismaClient();
  }
  prisma = global.prisma;
}

export default prisma;
