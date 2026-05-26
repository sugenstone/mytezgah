import { NextRequest, NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import { join, extname } from "path";
import { randomBytes } from "crypto";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif", "image/avif"];
const MAX_SIZE = 10 * 1024 * 1024; // 10 MB

export async function POST(req: NextRequest) {
  // Auth check
  const session = await auth();
  if (!session) {
    return NextResponse.json({ error: "Yetkisiz" }, { status: 401 });
  }

  const formData = await req.formData();
  const file = formData.get("file");

  if (!file || typeof file === "string") {
    return NextResponse.json({ error: "Dosya bulunamadı" }, { status: 400 });
  }

  if (!ALLOWED_TYPES.includes(file.type)) {
    return NextResponse.json({ error: "Desteklenmeyen dosya türü" }, { status: 400 });
  }

  const buffer = Buffer.from(await file.arrayBuffer());

  if (buffer.length > MAX_SIZE) {
    return NextResponse.json({ error: "Dosya çok büyük (maks. 10 MB)" }, { status: 400 });
  }

  // Safe filename
  const ext = extname(file.name).toLowerCase() || ".jpg";
  const safeName = randomBytes(12).toString("hex") + ext;

  const uploadsDir = join(process.cwd(), "public", "uploads");
  await mkdir(uploadsDir, { recursive: true });
  await writeFile(join(uploadsDir, safeName), buffer);

  const url = `/uploads/${safeName}`;

  const media = await prisma.media.create({
    data: {
      url,
      name: file.name,
      type: file.type,
      size: buffer.length,
    },
  });

  return NextResponse.json({
    id: media.id,
    url: media.url,
    name: media.name,
    type: media.type,
    size: media.size,
  });
}
