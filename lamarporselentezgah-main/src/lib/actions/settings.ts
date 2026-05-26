"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function saveSettings(formData: FormData) {
  const entries: { key: string; value: string }[] = [];

  formData.forEach((value, key) => {
    if (typeof value === "string") {
      entries.push({ key, value });
    }
  });

  for (const entry of entries) {
    await prisma.setting.upsert({
      where: { key: entry.key },
      update: { value: entry.value },
      create: { key: entry.key, value: entry.value },
    });
  }

  revalidatePath("/", "layout");

  return { success: true };
}

export async function getSettings(): Promise<Record<string, string>> {
  const settings = await prisma.setting.findMany();
  return Object.fromEntries(settings.map((s) => [s.key, s.value]));
}
