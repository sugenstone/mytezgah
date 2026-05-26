"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const MessageSchema = z.object({
  name: z.string().min(1, "Ad zorunlu"),
  email: z.string().email("Geçerli e-posta girin"),
  phone: z.string().optional(),
  subject: z.string().optional(),
  message: z.string().min(10, "Mesaj en az 10 karakter olmalı"),
});

export async function createMessage(formData: FormData) {
  const raw = {
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone") || undefined,
    subject: formData.get("subject") || undefined,
    message: formData.get("message"),
  };

  const parsed = MessageSchema.safeParse(raw);
  if (!parsed.success) {
    return { error: parsed.error.issues[0].message };
  }

  await prisma.message.create({ data: parsed.data });
  revalidatePath("/admin/messages");
  return { success: true };
}

export async function markMessageRead(id: string): Promise<void> {
  await prisma.message.update({
    where: { id },
    data: { isRead: true },
  });
  revalidatePath("/admin/messages");
}

export async function deleteMessage(id: string): Promise<void> {
  await prisma.message.delete({ where: { id } });
  revalidatePath("/admin/messages");
}
