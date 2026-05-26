"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const PostSchema = z.object({
  slug: z
    .string()
    .min(1, "Slug zorunlu")
    .regex(/^[a-z0-9-]+$/, "Yalnızca küçük harf, rakam ve tire"),
  title: z.string().min(1, "Başlık zorunlu"),
  excerpt: z.string().optional(),
  content: z.string().optional(),
  mainImage: z.string().optional(),
  tags: z.string().optional(),
  authorName: z.string().optional(),
  isPublished: z.boolean().default(false),
  readTime: z.number().int().optional(),
  metaTitle: z.string().optional(),
  metaDescription: z.string().optional(),
});

export async function createPost(formData: FormData) {
  const readTimeStr = formData.get("readTime") as string;
  const raw = {
    slug: formData.get("slug"),
    title: formData.get("title"),
    excerpt: formData.get("excerpt") || undefined,
    content: formData.get("content") || undefined,
    mainImage: formData.get("mainImage") || undefined,
    tags: formData.get("tags") || undefined,
    authorName: formData.get("authorName") || undefined,
    isPublished: formData.getAll("isPublished").includes("true"),
    readTime: readTimeStr ? parseInt(readTimeStr, 10) : undefined,
    metaTitle: formData.get("metaTitle") || undefined,
    metaDescription: formData.get("metaDescription") || undefined,
  };

  const parsed = PostSchema.safeParse(raw);
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  try {
    const data = {
      ...parsed.data,
      publishedAt: parsed.data.isPublished ? new Date() : null,
    };
    await prisma.post.create({ data });
    revalidatePath("/admin/blog");
    revalidatePath("/blog");
    return { success: true };
  } catch {
    return { error: "Bu slug zaten kullanımda." };
  }
}

export async function updatePost(id: string, formData: FormData) {
  const readTimeStr = formData.get("readTime") as string;
  const raw = {
    slug: formData.get("slug"),
    title: formData.get("title"),
    excerpt: formData.get("excerpt") || undefined,
    content: formData.get("content") || undefined,
    mainImage: formData.get("mainImage") || undefined,
    tags: formData.get("tags") || undefined,
    authorName: formData.get("authorName") || undefined,
    isPublished: formData.getAll("isPublished").includes("true"),
    readTime: readTimeStr ? parseInt(readTimeStr, 10) : undefined,
    metaTitle: formData.get("metaTitle") || undefined,
    metaDescription: formData.get("metaDescription") || undefined,
  };

  const parsed = PostSchema.safeParse(raw);
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  try {
    const existing = await prisma.post.findUnique({ where: { id }, select: { publishedAt: true, isPublished: true } });
    const wasPublished = existing?.isPublished ?? false;
    const data = {
      ...parsed.data,
      // Set publishedAt when first publishing; keep it if already published
      publishedAt: parsed.data.isPublished
        ? (wasPublished ? existing?.publishedAt : new Date())
        : null,
    };
    await prisma.post.update({ where: { id }, data });
    revalidatePath("/admin/blog");
    revalidatePath("/blog");
    revalidatePath(`/blog/${parsed.data.slug}`);
    return { success: true };
  } catch {
    return { error: "Güncelleme başarısız." };
  }
}

export async function deletePost(id: string) {
  await prisma.post.delete({ where: { id } });
  revalidatePath("/admin/blog");
  revalidatePath("/blog");
  return { success: true };
}
