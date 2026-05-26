"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/ğ/g, "g").replace(/ü/g, "u").replace(/ş/g, "s")
    .replace(/ı/g, "i").replace(/ö/g, "o").replace(/ç/g, "c")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export async function createBlogPost(formData: FormData): Promise<{ id: string }> {
  const title = (formData.get("title") as string).trim();
  const excerpt = (formData.get("excerpt") as string | null)?.trim() || null;
  const content = (formData.get("content") as string | null) || null;
  const featuredImage = (formData.get("featuredImage") as string | null)?.trim() || null;
  const published = formData.get("published") === "true";
  const metaTitle = (formData.get("metaTitle") as string | null)?.trim() || null;
  const metaDescription = (formData.get("metaDescription") as string | null)?.trim() || null;

  let slug = slugify(title);

  const existing = await prisma.blogPost.findUnique({ where: { slug } });
  if (existing) {
    slug = `${slug}-${Date.now()}`;
  }

  const post = await prisma.blogPost.create({
    data: { title, slug, excerpt, content, featuredImage, published, metaTitle, metaDescription },
  });

  revalidatePath("/admin/blog");
  revalidatePath("/blog");
  revalidatePath("/", "layout");

  return { id: post.id };
}

export async function updateBlogPost(id: string, formData: FormData): Promise<void> {
  const title = (formData.get("title") as string).trim();
  const excerpt = (formData.get("excerpt") as string | null)?.trim() || null;
  const content = (formData.get("content") as string | null) || null;
  const featuredImage = (formData.get("featuredImage") as string | null)?.trim() || null;
  const published = formData.get("published") === "true";
  const metaTitle = (formData.get("metaTitle") as string | null)?.trim() || null;
  const metaDescription = (formData.get("metaDescription") as string | null)?.trim() || null;

  await prisma.blogPost.update({
    where: { id },
    data: { title, excerpt, content, featuredImage, published, metaTitle, metaDescription },
  });

  revalidatePath("/admin/blog");
  revalidatePath("/blog");
  revalidatePath("/", "layout");
}

export async function deleteBlogPost(id: string): Promise<void> {
  await prisma.blogPost.delete({ where: { id } });
  revalidatePath("/admin/blog");
  revalidatePath("/blog");
  revalidatePath("/", "layout");
  redirect("/admin/blog");
}
