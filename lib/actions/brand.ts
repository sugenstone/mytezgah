"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const BrandSchema = z.object({
  name: z.string().min(1, "İsim zorunlu"),
  slug: z
    .string()
    .min(1)
    .regex(/^[a-z0-9-]+$/, "Yalnızca küçük harf, rakam ve tire"),
  description: z.string().optional(),
  logo: z.string().optional(),
  website: z.string().url("Geçerli URL girin").optional().or(z.literal("")),
  isActive: z.boolean().default(true),
  commonFeatures: z.string().optional(),
  commonTechnicalDetails: z.string().optional(),
});

export async function createBrand(formData: FormData) {
  const raw = {
    name: formData.get("name"),
    slug: formData.get("slug"),
    description: formData.get("description") || undefined,
    logo: formData.get("logo") || undefined,
    website: formData.get("website") || undefined,
    isActive: formData.getAll("isActive").includes("true"),
    commonFeatures: (formData.get("commonFeatures") as string) || undefined,
    commonTechnicalDetails: (formData.get("commonTechnicalDetails") as string) || undefined,
  };

  const parsed = BrandSchema.safeParse(raw);
  if (!parsed.success) {
    return { error: parsed.error.issues[0].message };
  }

  try {
    await prisma.brand.create({ data: parsed.data });
    revalidatePath("/admin/brands");
    revalidatePath("/markalar");
    return { success: true };
  } catch {
    return { error: "Bu slug zaten kullanımda." };
  }
}

export async function updateBrand(id: string, formData: FormData) {
  const raw = {
    name: formData.get("name"),
    slug: formData.get("slug"),
    description: formData.get("description") || undefined,
    logo: formData.get("logo") || undefined,
    website: formData.get("website") || undefined,
    isActive: formData.getAll("isActive").includes("true"),
    commonFeatures: (formData.get("commonFeatures") as string) || undefined,
    commonTechnicalDetails: (formData.get("commonTechnicalDetails") as string) || undefined,
  };

  const parsed = BrandSchema.safeParse(raw);
  if (!parsed.success) {
    return { error: parsed.error.issues[0].message };
  }

  try {
    await prisma.brand.update({ where: { id }, data: parsed.data });
    revalidatePath("/admin/brands");
    revalidatePath("/markalar");
    return { success: true };
  } catch {
    return { error: "Güncelleme başarısız." };
  }
}

export async function deleteBrand(id: string) {
  await prisma.brand.delete({ where: { id } });
  revalidatePath("/admin/brands");
  revalidatePath("/markalar");
  return { success: true };
}
