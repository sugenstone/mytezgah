"use client";

import { useState, useTransition } from "react";
import { Save, Loader2, Check } from "lucide-react";
import { saveSettings } from "@/lib/actions/settings";

interface ContactSettingsFormProps {
  settings: Record<string, string>;
}

export default function ContactSettingsForm({ settings }: ContactSettingsFormProps) {
  const [isPending, startTransition] = useTransition();
  const [saved, setSaved] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    startTransition(async () => {
      await saveSettings(formData);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    });
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden">
        <div className="p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-gray-600 uppercase tracking-widest">E-posta Adresi</label>
              <input
                name="contact_email"
                type="email"
                defaultValue={settings["contact_email"] || "info@lamarporselen.com"}
                className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-sky-500 outline-none transition-all font-medium text-gray-900"
                placeholder="info@lamarporselen.com"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-gray-600 uppercase tracking-widest">Telefon</label>
              <input
                name="contact_phone"
                type="text"
                defaultValue={settings["contact_phone"] || "+90 (212) 123 45 67"}
                className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-sky-500 outline-none transition-all font-medium text-gray-900"
                placeholder="+90 (212) 123 45 67"
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-gray-600 uppercase tracking-widest">Adres Bilgisi</label>
            <textarea
              name="contact_address"
              rows={3}
              defaultValue={settings["contact_address"] || "İstanbul Showroom, Türkiye"}
              className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-sky-500 outline-none transition-all font-medium text-gray-900 resize-none"
              placeholder="İstanbul Showroom, Türkiye"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">Instagram URL</label>
              <input
                name="social_instagram"
                type="text"
                defaultValue={settings["social_instagram"] || ""}
                className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-sky-500 outline-none transition-all font-medium text-gray-900"
                placeholder="https://instagram.com/..."
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-gray-600 uppercase tracking-widest">WhatsApp Numarası</label>
              <input
                name="social_whatsapp"
                type="text"
                defaultValue={settings["social_whatsapp"] || ""}
                className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-sky-500 outline-none transition-all font-medium text-gray-900"
                placeholder="+905001234567"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-end mt-6">
        <button
          type="submit"
          disabled={isPending}
          className="px-10 py-4 bg-sky-700 text-white rounded-xl font-bold hover:bg-sky-800 transition-all flex items-center gap-3 shadow-lg disabled:opacity-70"
        >
          {isPending ? (
            <><Loader2 className="w-5 h-5 animate-spin" /> Kaydediliyor...</>
          ) : saved ? (
            <><Check className="w-5 h-5" /> Kaydedildi!</>
          ) : (
            <><Save className="w-5 h-5" /> KAYDET</>
          )}
        </button>
      </div>
    </form>
  );
}
