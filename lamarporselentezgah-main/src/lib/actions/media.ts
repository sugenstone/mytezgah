"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { v4 as uuidv4 } from "uuid";
import fs from "fs/promises";
import path from "path";

export async function uploadMedia(formData: FormData) {
  const file = formData.get("file") as File;
  if (!file) {
    return { error: "Dosya seçilmedi" };
  }

  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  const fileExtension = path.extname(file.name);
  const fileName = `${uuidv4()}${fileExtension}`;
  const uploadDir = path.join(process.cwd(), "public", "uploads");
  
  // Ensure directory exists
  try {
    await fs.access(uploadDir);
  } catch {
    await fs.mkdir(uploadDir, { recursive: true });
  }

  const filePath = path.join(uploadDir, fileName);
  await fs.writeFile(filePath, buffer);

  const url = `/uploads/${fileName}`;

  try {
    const media = await prisma.media.create({
      data: {
        url,
        name: file.name,
        alt: file.name.split(".")[0].replace(/[-_]/g, " "),
        title: file.name.split(".")[0].replace(/[-_]/g, " "),
        type: file.type,
        size: file.size,
      },
    });
    revalidatePath("/admin/media");
    return { success: true, media };
  } catch (err) {
    return { error: "Veritabanına kaydedilirken bir hata oluştu." };
  }
}

export async function updateMedia(id: string, formData: FormData) {
  const alt = formData.get("alt") as string;
  const title = formData.get("title") as string;

  try {
    await prisma.media.update({
      where: { id },
      data: { alt, title },
    });
    revalidatePath("/admin/media");
    return { success: true };
  } catch (err) {
    return { error: "Medya güncellenirken bir hata oluştu." };
  }
}

export async function deleteMedia(id: string) {
  try {
    const media = await prisma.media.findUnique({ where: { id } });
    if (!media) return { error: "Dosya bulunamadı" };

    // Delete file from disk
    const filePath = path.join(process.cwd(), "public", media.url);
    try {
      await fs.unlink(filePath);
    } catch (err) {
      console.error("Dosya silinirken hata oluştu:", err);
    }

    await prisma.media.delete({ where: { id } });
    revalidatePath("/admin/media");
    return { success: true };
  } catch (err) {
    return { error: "Dosya silinirken bir hata oluştu." };
  }
}

export async function getMediaLibrary() {
  return await prisma.media.findMany({
    orderBy: { createdAt: "desc" },
  });
}
