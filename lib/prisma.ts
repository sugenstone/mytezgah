import { PrismaClient } from "@prisma/client";
import { PrismaLibSql } from "@prisma/adapter-libsql";
import path from "path";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

function resolveDbUrl(): string {
  const raw = process.env.DATABASE_URL ?? "file:./dev.db";
  // Convert relative file: URL to absolute file:/// for libsql on all platforms
  if (raw.startsWith("file:") && !raw.startsWith("file:///") && !raw.startsWith("file://localhost")) {
    const relativePath = raw.replace(/^file:/, "");
    const absolute = path.resolve(process.cwd(), relativePath);
    return `file:///${absolute.replace(/\\/g, "/")}`;
  }
  return raw;
}

function createPrismaClient() {
  const adapter = new PrismaLibSql({ url: resolveDbUrl() });
  return new PrismaClient({
    adapter,
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
