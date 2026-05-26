"use client";

import { useState } from "react";
import type { ContactData } from "@/lib/blocks";

export default function ContactBlock({ data }: { data: ContactData }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    const body = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      phone: (form.elements.namedItem("phone") as HTMLInputElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
    };
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (res.ok) {
        setStatus("sent");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="px-4 py-20 md:px-8">
      <div className="shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        {/* Sol panel — iletişim detayları */}
        <div className="bg-[var(--accent-deep)] p-8 text-white md:p-12 relative overflow-hidden border border-[var(--line)]">
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
              backgroundSize: "4rem 4rem",
            }}
          />
          <div className="relative z-10">
            {data.eyebrow && (
              <p className="text-xs md:text-sm font-semibold uppercase tracking-widest text-[#737373]">
                {data.eyebrow}
              </p>
            )}
            <h2 className="mt-6 text-4xl md:text-5xl font-light text-white">{data.title ?? "Bize ulaşın"}</h2>
            <div className="mt-12 flex flex-col gap-8">
              {data.details.map((item) => (
                <div key={item.label}>
                  <p className="text-xs md:text-sm font-bold uppercase tracking-[0.2em] text-[#a3a3a3]">{item.label}</p>
                  <p className="mt-2 text-lg font-light text-white/90">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sağ panel — form */}
        {data.showForm && (
          <div className="bg-[var(--surface-strong)] border border-[var(--line)] p-8 md:p-12">
            <h2 className="text-2xl font-light text-[var(--accent-deep)]">Mesaj bırakın</h2>

            {status === "sent" ? (
              <p className="mt-8 text-base text-[var(--accent)]">
                Mesajınız alındı. En kısa sürede dönüş yapacağız.
              </p>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                <div className="grid gap-5 md:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="field-label">Adınız soyadınız</label>
                    <input id="name" name="name" type="text" required className="field" placeholder="Ahmet Yılmaz" />
                  </div>
                  <div>
                    <label htmlFor="phone" className="field-label">Telefon</label>
                    <input id="phone" name="phone" type="tel" className="field" placeholder="05xx xxx xx xx" />
                  </div>
                </div>
                <div>
                  <label htmlFor="email" className="field-label">E-posta</label>
                  <input id="email" name="email" type="email" required className="field" placeholder="info@ornek.com" />
                </div>
                <div>
                  <label htmlFor="message" className="field-label">Proje özeti</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    className="field resize-none"
                    placeholder="Mutfak ölçüleri, porselen veya kuvars tercihiniz ve teslim zamanı gibi detayları yazabilirsiniz."
                  />
                </div>
                {status === "error" && (
                  <p className="text-sm text-red-500">Bir hata oluştu. Lütfen tekrar deneyin.</p>
                )}
                <button type="submit" disabled={status === "sending"} className="btn-primary w-full md:w-auto disabled:opacity-60">
                  {status === "sending" ? "Gönderiliyor…" : "Mesajı gönder"}
                </button>
              </form>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
