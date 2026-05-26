"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

function parseNumber(value: FormDataEntryValue | null, fallback: number): number {
  if (value === null || value === "") return fallback;
  const n = parseFloat(value as string);
  return Number.isFinite(n) ? n : fallback;
}

function extractData(formData: FormData) {
  return {
    name: ((formData.get("name") as string) || "").trim(),
    description: ((formData.get("description") as string | null)?.trim() || null),
    roughness: parseNumber(formData.get("roughness"), 0.5),
    metalness: parseNumber(formData.get("metalness"), 0.0),
    clearcoat: parseNumber(formData.get("clearcoat"), 0.0),
    clearcoatRoughness: parseNumber(formData.get("clearcoatRoughness"), 0.1),
    reflectivity: parseNumber(formData.get("reflectivity"), 0.5),
    envMapIntensity: parseNumber(formData.get("envMapIntensity"), 1.0),
    normalScale: parseNumber(formData.get("normalScale"), 0.5),
    displacementScale: parseNumber(formData.get("displacementScale"), 0.0),
    textureRepeat: parseNumber(formData.get("textureRepeat"), 1.0),
    baseColor: ((formData.get("baseColor") as string) || "#ffffff").trim(),
    environment: ((formData.get("environment") as string) || "studio").trim(),
  };
}

export async function createSurfacePreset(formData: FormData): Promise<{ id: string }> {
  const data = extractData(formData);
  if (!data.name) throw new Error("Preset adı zorunlu");

  const preset = await prisma.surfacePreset.create({ data });

  revalidatePath("/admin/surface-presets");
  revalidatePath("/", "layout");
  return { id: preset.id };
}

export async function updateSurfacePreset(id: string, formData: FormData): Promise<void> {
  const data = extractData(formData);
  if (!data.name) throw new Error("Preset adı zorunlu");

  await prisma.surfacePreset.update({ where: { id }, data });

  revalidatePath("/admin/surface-presets");
  revalidatePath(`/admin/surface-presets/${id}`);
  revalidatePath("/", "layout");
}

export async function deleteSurfacePreset(id: string): Promise<void> {
  // Detach products first to avoid FK errors
  await prisma.product.updateMany({
    where: { surfacePresetId: id },
    data: { surfacePresetId: null },
  });
  await prisma.surfacePreset.delete({ where: { id } });
  revalidatePath("/admin/surface-presets");
  revalidatePath("/", "layout");
  redirect("/admin/surface-presets");
}
