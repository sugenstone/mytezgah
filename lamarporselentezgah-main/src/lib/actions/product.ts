"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

const ProductSchema = z.object({
  name: z.string().min(2, "İsim en az 2 karakter olmalıdır"),
  slug: z.string().min(2, "Slug en az 2 karakter olmalıdır"),
  description: z.string().optional(),
  content: z.string().optional(),
  price: z.coerce.number().optional(),
  isFeatured: z.boolean().default(false),
  isNew: z.boolean().default(false),
  features: z.string().optional(),
  technicalDetails: z.string().optional(),
  metaTitle: z.string().optional(),
  metaDescription: z.string().optional(),
  mainImage: z.string().optional().nullable(),
  surfacePresetId: z.string().optional().nullable(),
});

export async function createProduct(formData: FormData, mediaIds: string[] = [], categoryIds: string[] = []) {
  const name = formData.get("name") as string;
  const slug = formData.get("slug") as string;
  const description = formData.get("description") as string;
  const content = formData.get("content") as string;
  const price = formData.get("price") ? parseFloat(formData.get("price") as string) : null;
  const isFeatured = formData.get("isFeatured") === "on";
  const isNew = formData.get("isNew") === "on";
  const features = formData.get("features") as string;
  const technicalDetails = formData.get("technicalDetails") as string;
  const metaTitle = formData.get("metaTitle") as string;
  const metaDescription = formData.get("metaDescription") as string;
  const mainImage = (formData.get("mainImage") as string) || null;
  const surfacePresetId = (formData.get("surfacePresetId") as string) || null;

  const validated = ProductSchema.safeParse({
    name,
    slug,
    description,
    content,
    price,
    isFeatured,
    isNew,
    features: features || undefined,
    technicalDetails: technicalDetails || undefined,
    metaTitle,
    metaDescription,
    mainImage,
    surfacePresetId,
  });

  if (!validated.success) {
    return { error: validated.error.flatten().fieldErrors };
  }

  try {
    await prisma.product.create({
      data: {
        ...validated.data,
        images: {
          connect: mediaIds.map(id => ({ id })),
        },
        categories: {
          connect: categoryIds.map(id => ({ id })),
        },
      },
    });
  } catch (err) {
    console.error(err);
    return { error: "Ürün oluşturulurken bir hata oluştu. Slug benzersiz olmalıdır." };
  }

  revalidatePath("/", "layout");
  redirect("/admin/products");
}

export async function updateProduct(id: string, formData: FormData, mediaIds: string[] = [], categoryIds: string[] = []) {
  const name = formData.get("name") as string;
  const slug = formData.get("slug") as string;
  const description = formData.get("description") as string;
  const content = formData.get("content") as string;
  const price = formData.get("price") ? parseFloat(formData.get("price") as string) : null;
  const isFeatured = formData.get("isFeatured") === "on";
  const isNew = formData.get("isNew") === "on";
  const features = formData.get("features") as string;
  const technicalDetails = formData.get("technicalDetails") as string;
  const metaTitle = formData.get("metaTitle") as string;
  const metaDescription = formData.get("metaDescription") as string;
  const mainImage = (formData.get("mainImage") as string) || null;
  const surfacePresetId = (formData.get("surfacePresetId") as string) || null;

  const validated = ProductSchema.safeParse({
    name,
    slug,
    description,
    content,
    price,
    isFeatured,
    isNew,
    features: features || undefined,
    technicalDetails: technicalDetails || undefined,
    metaTitle,
    metaDescription,
    mainImage,
    surfacePresetId,
  });

  if (!validated.success) {
    return { error: validated.error.flatten().fieldErrors };
  }

  try {
    await prisma.product.update({
      where: { id },
      data: { images: { set: [] }, categories: { set: [] } },
    });

    await prisma.product.update({
      where: { id },
      data: {
        ...validated.data,
        images: {
          connect: mediaIds.map(id => ({ id })),
        },
        categories: {
          connect: categoryIds.map(id => ({ id })),
        },
      },
    });
  } catch (err) {
    console.error(err);
    return { error: "Ürün güncellenirken bir hata oluştu." };
  }

  revalidatePath("/", "layout");
  redirect("/admin/products");
}

export async function deleteProduct(id: string) {
  try {
    await prisma.product.delete({
      where: { id },
    });
    revalidatePath("/", "layout");
    return { success: true };
  } catch (err) {
    return { error: "Ürün silinirken bir hata oluştu." };
  }
}
