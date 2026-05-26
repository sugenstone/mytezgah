"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const ProjectSchema = z.object({
  slug: z
    .string()
    .min(1, "Slug zorunlu")
    .regex(/^[a-z0-9-]+$/, "Yalnızca küçük harf, rakam ve tire"),
  title: z.string().min(1, "Başlık zorunlu"),
  location: z.string().optional(),
  description: z.string().optional(),
  content: z.string().optional(),
  mainImage: z.string().optional(),
  images: z.string().optional(),
  videoUrl: z.string().optional(),
  brandIds: z.string().optional(),
  productIds: z.string().optional(),
  isActive: z.boolean().default(true),
  isFeatured: z.boolean().default(false),
  year: z.number().int().optional(),
  metaTitle: z.string().optional(),
  metaDescription: z.string().optional(),
});

export async function createProject(formData: FormData) {
  const yearStr = formData.get("year") as string;
  const raw = {
    slug: formData.get("slug"),
    title: formData.get("title"),
    location: formData.get("location") || undefined,
    description: formData.get("description") || undefined,
    content: formData.get("content") || undefined,
    mainImage: formData.get("mainImage") || undefined,
    images: formData.get("images") || undefined,
    videoUrl: formData.get("videoUrl") || undefined,
    brandIds: formData.get("brandIds") || undefined,
    productIds: formData.get("productIds") || undefined,
    isActive: formData.getAll("isActive").includes("true"),
    isFeatured: formData.getAll("isFeatured").includes("true"),
    year: yearStr ? parseInt(yearStr, 10) : undefined,
    metaTitle: formData.get("metaTitle") || undefined,
    metaDescription: formData.get("metaDescription") || undefined,
  };

  const parsed = ProjectSchema.safeParse(raw);
  if (!parsed.success) {
    return { error: parsed.error.issues[0].message };
  }

  try {
    await prisma.project.create({ data: parsed.data });
    revalidatePath("/admin/projects");
    revalidatePath("/galeri");
    return { success: true };
  } catch {
    return { error: "Bu slug zaten kullanımda." };
  }
}

export async function updateProject(id: string, formData: FormData) {
  const yearStr = formData.get("year") as string;
  const raw = {
    slug: formData.get("slug"),
    title: formData.get("title"),
    location: formData.get("location") || undefined,
    description: formData.get("description") || undefined,
    content: formData.get("content") || undefined,
    mainImage: formData.get("mainImage") || undefined,
    images: formData.get("images") || undefined,
    videoUrl: formData.get("videoUrl") || undefined,
    brandIds: formData.get("brandIds") || undefined,
    productIds: formData.get("productIds") || undefined,
    isActive: formData.getAll("isActive").includes("true"),
    isFeatured: formData.getAll("isFeatured").includes("true"),
    year: yearStr ? parseInt(yearStr, 10) : undefined,
    metaTitle: formData.get("metaTitle") || undefined,
    metaDescription: formData.get("metaDescription") || undefined,
  };

  const parsed = ProjectSchema.safeParse(raw);
  if (!parsed.success) {
    return { error: parsed.error.issues[0].message };
  }

  try {
    await prisma.project.update({ where: { id }, data: parsed.data });
    revalidatePath("/admin/projects");
    revalidatePath("/galeri");
    return { success: true };
  } catch {
    return { error: "Güncelleme başarısız." };
  }
}

export async function deleteProject(id: string) {
  await prisma.project.delete({ where: { id } });
  revalidatePath("/admin/projects");
  revalidatePath("/galeri");
  return { success: true };
}
