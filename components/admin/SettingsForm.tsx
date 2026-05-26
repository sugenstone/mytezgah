"use client";

import { useState } from "react";
import { upsertSettings } from "@/lib/actions/settings";
import MediaPickerModal from "@/components/admin/MediaPickerModal";
import Image from "next/image";
import { ImageIcon, X } from "lucide-react";

type Setting = { key: string; value: string };

type Group = {
  title: string;
  description?: string;
  fields: { key: string; label: string; type?: "text" | "textarea" | "url" | "image"; placeholder?: string }[];
};

const GROUPS: Group[] = [
  {
    title: "İletişim Bilgileri",
    description: "Footer ve iletişim sayfasında gösterilen siteye ait genel iletişim bilgileri.",
    fields: [
      { key: "contact_phone", label: "Telefon" },
      { key: "contact_email", label: "E-posta" },
      { key: "contact_address", label: "Adres", type: "textarea" },
      { key: "contact_hours", label: "Çalışma Saatleri" },
    ],
  },
  {
    title: "WhatsApp Butonu",
    description: "Sitenin sağ alt köşesindeki float WhatsApp butonu. Numara boş bırakılırsa buton gizlenir.",
    fields: [
      { key: "whatsapp_number", label: "Telefon Numarası", placeholder: "+905551234567" },
      { key: "whatsapp_message", label: "Varsayılan Mesaj", placeholder: "Merhaba, bilgi almak istiyorum." },
    ],
  },
];

type Props = { settings: Setting[] };

export default function SettingsForm({ settings }: Props) {
  const initial: Record<string, string> = {};
  settings.forEach((s) => { initial[s.key] = s.value; });

  const [values, setValues] = useState<Record<string, string>>(initial);
  const [saving, setSaving] = useState<string | null>(null);
  const [saved, setSaved] = useState<string | null>(null);
  const [pickerKey, setPickerKey] = useState<string | null>(null);

  function update(key: string, value: string) {
    setValues((prev) => ({ ...prev, [key]: value }));
  }

  async function saveGroup(group: Group) {
    setSaving(group.title);
    const entries = group.fields.map((f) => ({ key: f.key, value: values[f.key] ?? "" }));
    await upsertSettings(entries);
    setSaving(null);
    setSaved(group.title);
    setTimeout(() => setSaved(null), 2000);
  }

  const inputCls =
    "w-full bg-[#0f1117] border border-white/10 rounded-lg px-4 py-3 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-[var(--accent)] transition-colors";

  return (
    <div className="space-y-8 max-w-2xl">
      {GROUPS.map((group) => (
        <section key={group.title} className="bg-[#1a1d27] border border-white/5 rounded-xl p-6 space-y-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-sm font-semibold text-white">{group.title}</h2>
              {group.description && <p className="text-xs text-gray-500 mt-0.5">{group.description}</p>}
            </div>
            <button
              onClick={() => saveGroup(group)}
              disabled={saving === group.title}
              className={`shrink-0 text-xs px-3 py-1.5 rounded-lg transition-all ${
                saved === group.title
                  ? "bg-green-500/20 text-green-400"
                  : "bg-[var(--accent)] text-white hover:opacity-90"
              } disabled:opacity-50`}
            >
              {saving === group.title ? "Kaydediliyor…" : saved === group.title ? "✓ Kaydedildi" : "Kaydet"}
            </button>
          </div>
          {group.fields.map((field) => (
            <div key={field.key}>
              <label className="block text-xs font-medium text-gray-400 mb-1.5">{field.label}</label>
              {field.type === "image" ? (
                <div className="flex gap-3 items-start">
                  {values[field.key] ? (
                    <div className="relative w-20 h-20 rounded-lg overflow-hidden shrink-0 bg-white/5 border border-white/10">
                      <Image src={values[field.key]} alt={field.label} fill className="object-cover" sizes="80px" />
                    </div>
                  ) : (
                    <div className="flex items-center justify-center w-20 h-20 rounded-lg bg-white/5 border border-white/10 shrink-0 text-gray-600">
                      <ImageIcon size={24} />
                    </div>
                  )}
                  <div className="flex-1 space-y-2">
                    <input
                      type="text"
                      className={inputCls}
                      placeholder="Medyadan seçin veya URL girin…"
                      value={values[field.key] ?? ""}
                      onChange={(e) => update(field.key, e.target.value)}
                    />
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setPickerKey(field.key)}
                        className="flex items-center gap-1.5 px-3 py-1.5 text-xs bg-white/5 border border-white/10 rounded-lg text-gray-300 hover:bg-white/10 hover:text-white transition-colors"
                      >
                        <ImageIcon size={12} />
                        Medyadan Seç
                      </button>
                      {values[field.key] && (
                        <button
                          type="button"
                          onClick={() => update(field.key, "")}
                          className="flex items-center gap-1 px-2 py-1.5 text-xs text-gray-500 hover:text-red-400 transition-colors"
                        >
                          <X size={12} />
                          Temizle
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ) : field.type === "textarea" ? (
                <textarea
                  rows={3}
                  className={inputCls}
                  placeholder={field.placeholder}
                  value={values[field.key] ?? ""}
                  onChange={(e) => update(field.key, e.target.value)}
                />
              ) : (
                <input
                  type={field.type ?? "text"}
                  className={inputCls}
                  placeholder={field.placeholder}
                  value={values[field.key] ?? ""}
                  onChange={(e) => update(field.key, e.target.value)}
                />
              )}
            </div>
          ))}
        </section>
      ))}

      <MediaPickerModal
        open={pickerKey !== null}
        onClose={() => setPickerKey(null)}
        onSelect={(url) => {
          if (pickerKey) update(pickerKey, url);
          setPickerKey(null);
        }}
      />
    </div>
  );
}
