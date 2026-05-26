"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const PresetSchema = z.object({
  name: z.string().min(1, "İsim zorunlu"),
  description: z.string().optional(),
  roughness: z.coerce.number().min(0).max(1).default(0.5),
  metalness: z.coerce.number().min(0).max(1).default(0),
  clearcoat: z.coerce.number().min(0).max(1).default(0),
  clearcoatRoughness: z.coerce.number().min(0).max(1).default(0.1),
  reflectivity: z.coerce.number().min(0).max(1).default(0.5),
  envMapIntensity: z.coerce.number().min(0).max(5).default(1),
  normalScale: z.coerce.number().min(0).max(2).default(0.5),
  displacementScale: z.coerce.number().min(0).max(1).default(0),
  textureRepeat: z.coerce.number().min(0.1).max(20).default(4),
  baseColor: z.string().default("#ffffff"),
  environment: z.string().default("studio"),
});

function extractFormData(formData: FormData) {
  return {
    name: formData.get("name"),
    description: formData.get("description") || undefined,
    roughness: formData.get("roughness"),
    metalness: formData.get("metalness"),
    clearcoat: formData.get("clearcoat"),
    clearcoatRoughness: formData.get("clearcoatRoughness"),
    reflectivity: formData.get("reflectivity"),
    envMapIntensity: formData.get("envMapIntensity"),
    normalScale: formData.get("normalScale"),
    displacementScale: formData.get("displacementScale"),
    textureRepeat: formData.get("textureRepeat"),
    baseColor: formData.get("baseColor") || "#ffffff",
    environment: formData.get("environment") || "studio",
  };
}

export async function createSurfacePreset(formData: FormData) {
  const parsed = PresetSchema.safeParse(extractFormData(formData));
  if (!parsed.success) {
    return { error: parsed.error.issues[0].message };
  }

  await prisma.surfacePreset.create({ data: parsed.data });
  revalidatePath("/admin/surface-presets");
  return { success: true };
}

export async function updateSurfacePreset(id: string, formData: FormData) {
  const parsed = PresetSchema.safeParse(extractFormData(formData));
  if (!parsed.success) {
    return { error: parsed.error.issues[0].message };
  }

  await prisma.surfacePreset.update({ where: { id }, data: parsed.data });
  revalidatePath("/admin/surface-presets");
  return { success: true };
}

export async function deleteSurfacePreset(id: string) {
  await prisma.surfacePreset.delete({ where: { id } });
  revalidatePath("/admin/surface-presets");
  return { success: true };
}
