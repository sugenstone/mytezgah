"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const ProductSchema = z.object({
  name: z.string().min(1, "İsim zorunlu"),
  slug: z
    .string()
    .min(1)
    .regex(/^[a-z0-9-]+$/, "Yalnızca küçük harf, rakam ve tire"),
  description: z.string().optional(),
  content: z.string().optional(),
  price: z.coerce.number().optional(),
  isFeatured: z.boolean().default(false),
  isNew: z.boolean().default(false),
  isActive: z.boolean().default(true),
  features: z.string().optional(),
  technicalDetails: z.string().optional(),
  metaTitle: z.string().optional(),
  metaDescription: z.string().optional(),
  mainImage: z.string().optional(),
  brandId: z.string().optional(),
  surfacePresetId: z.string().optional(),
});

function extractFormData(formData: FormData) {
  return {
    name: formData.get("name"),
    slug: formData.get("slug"),
    description: formData.get("description") || undefined,
    content: formData.get("content") || undefined,
    price: formData.get("price") ? Number(formData.get("price")) : undefined,
    isFeatured: formData.get("isFeatured") === "true",
    isNew: formData.get("isNew") === "true",
    isActive: formData.get("isActive") === "true",
    features: formData.get("features") || undefined,
    technicalDetails: formData.get("technicalDetails") || undefined,
    metaTitle: formData.get("metaTitle") || undefined,
    metaDescription: formData.get("metaDescription") || undefined,
    mainImage: formData.get("mainImage") || undefined,
    brandId: formData.get("brandId") || undefined,
    surfacePresetId: formData.get("surfacePresetId") || undefined,
  };
}

export async function createProduct(formData: FormData) {
  const raw = extractFormData(formData);
  const parsed = ProductSchema.safeParse(raw);
  if (!parsed.success) {
    return { error: parsed.error.issues[0].message };
  }

  try {
    await prisma.product.create({ data: parsed.data });
    revalidatePath("/admin/products");
    return { success: true };
  } catch {
    return { error: "Bu slug zaten kullanımda." };
  }
}

export async function updateProduct(id: string, formData: FormData) {
  const raw = extractFormData(formData);
  const parsed = ProductSchema.safeParse(raw);
  if (!parsed.success) {
    return { error: parsed.error.issues[0].message };
  }

  try {
    await prisma.product.update({ where: { id }, data: parsed.data });
    revalidatePath("/admin/products");
    revalidatePath(`/urunler/${parsed.data.slug}`);
    return { success: true };
  } catch {
    return { error: "Güncelleme başarısız." };
  }
}

export async function deleteProduct(id: string) {
  await prisma.product.delete({ where: { id } });
  revalidatePath("/admin/products");
  return { success: true };
}

/** Aktif ürünlere ait dolu mainImage URL'lerini döndürür (Three.js texture için) */
export async function getProductTextureUrls(): Promise<string[]> {
  const products = await prisma.product.findMany({
    where: { isActive: true, mainImage: { not: null } },
    select: { mainImage: true },
    take: 20,
  });
  return products
    .map((p) => p.mainImage as string)
    .filter(Boolean);
}

/** Hero bloğu için ürün + surface preset verisi */
export async function getHeroProduct(productId: string) {
  if (!productId) return null;
  return prisma.product.findUnique({
    where: { id: productId },
    select: {
      mainImage: true,
      surfacePreset: {
        select: {
          roughness: true,
          metalness: true,
          clearcoat: true,
          clearcoatRoughness: true,
          reflectivity: true,
          envMapIntensity: true,
          normalScale: true,
          displacementScale: true,
          textureRepeat: true,
          baseColor: true,
        },
      },
    },
  });
}

/** Admin form için ürün listesi (sadece id, name, mainImage) */
export async function getProductsForPicker() {
  return prisma.product.findMany({
    where: { isActive: true },
    select: { id: true, name: true, mainImage: true },
    orderBy: { name: "asc" },
  });
}
