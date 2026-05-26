import { PrismaClient } from "@prisma/client";
import { PrismaLibSql } from "@prisma/adapter-libsql";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dbPath = path.resolve(__dirname, "../dev.db");
const adapter = new PrismaLibSql({ url: `file:///${dbPath.replace(/\\/g, "/")}` });
const p = new PrismaClient({ adapter });
const result = await p.brand.updateMany({ where: { isActive: false }, data: { isActive: true } });
console.log("Updated brands:", result.count);
await p.$disconnect();
