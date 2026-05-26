"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function submitContactMessage(formData: FormData) {
  try {
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const phone = formData.get("phone") as string;
    const message = formData.get("message") as string;

    if (!name || !email || !message) {
      return { success: false, error: "Lütfen zorunlu alanları doldurun." };
    }

    await prisma.message.create({
      data: {
        name,
        email,
        phone: phone || null,
        message,
      },
    });

    revalidatePath("/admin/messages");
    return { success: true };
  } catch (error) {
    console.error("Mesaj gönderilirken hata:", error);
    return { success: false, error: "Mesaj gönderilirken bir hata oluştu." };
  }
}