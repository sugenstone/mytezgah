"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { z } from "zod";

const CategorySchema = z.object({
  name: z.string().min(2, "İsim en az 2 karakter olmalıdır"),
  slug: z.string().min(2, "Slug en az 2 karakter olmalıdır"),
  description: z.string().optional(),
  commonFeatures: z.string().optional(),
  commonTechnicalDetails: z.string().optional(),
});

export async function createCategory(formData: FormData) {
  const name = formData.get("name") as string;
  const slug = formData.get("slug") as string;
  const description = formData.get("description") as string;
  const commonFeatures = formData.get("commonFeatures") as string;
  const commonTechnicalDetails = formData.get("commonTechnicalDetails") as string;

  const validated = CategorySchema.safeParse({ name, slug, description, commonFeatures, commonTechnicalDetails });

  if (!validated.success) {
    return { error: validated.error.flatten().fieldErrors };
  }

  try {
    await prisma.category.create({
      data: {
        name: validated.data.name,
        slug: validated.data.slug,
        description: validated.data.description || null,
        commonFeatures: validated.data.commonFeatures || null,
        commonTechnicalDetails: validated.data.commonTechnicalDetails || null,
      },
    });
  } catch (err) {
    return { error: "Kategori oluşturulurken hata oluştu. Slug benzersiz olmalıdır." };
  }

  revalidatePath("/", "layout");
}

export async function updateCategory(id: string, formData: FormData) {
  const name = formData.get("name") as string;
  const slug = formData.get("slug") as string;
  const description = formData.get("description") as string;
  const commonFeatures = formData.get("commonFeatures") as string;
  const commonTechnicalDetails = formData.get("commonTechnicalDetails") as string;

  const validated = CategorySchema.safeParse({ name, slug, description, commonFeatures, commonTechnicalDetails });

  if (!validated.success) {
    return { error: validated.error.flatten().fieldErrors };
  }

  try {
    await prisma.category.update({
      where: { id },
      data: {
        name: validated.data.name,
        slug: validated.data.slug,
        description: validated.data.description || null,
        commonFeatures: validated.data.commonFeatures || null,
        commonTechnicalDetails: validated.data.commonTechnicalDetails || null,
      },
    });
  } catch (err) {
    return { error: "Kategori güncellenirken hata oluştu. Slug benzersiz olmalıdır." };
  }

  revalidatePath("/", "layout");
}

export async function deleteCategory(id: string) {
  try {
    const productCount = await prisma.product.count({ where: { categories: { some: { id } } } });
    if (productCount > 0) {
      return { error: `Bu kategoride ${productCount} ürün bulunuyor. Önce ürünleri başka kategoriye taşıyın.` };
    }
    await prisma.category.delete({ where: { id } });
    revalidatePath("/", "layout");
    return { success: true };
  } catch (err) {
    return { error: "Kategori silinirken hata oluştu." };
  }
}
