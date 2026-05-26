"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import ImageField from "@/components/admin/ImageField";

type Brand = {
  id?: string;
  name?: string;
  slug?: string;
  description?: string | null;
  logo?: string | null;
  website?: string | null;
  isActive?: boolean;
  commonFeatures?: string | null;
  commonTechnicalDetails?: string | null;
};

type Props = {
  brand?: Brand;
  action: (formData: FormData) => Promise<{ success?: boolean; error?: string }>;
};

function slugify(s: string) {
  return s
    .toLowerCase()
    .replace(/ğ/g, "g").replace(/ü/g, "u").replace(/ş/g, "s")
    .replace(/ı/g, "i").replace(/ö/g, "o").replace(/ç/g, "c")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function parseJson<T>(val: string | null | undefined, fallback: T): T {
  if (!val) return fallback;
  try { return JSON.parse(val) as T; } catch { return fallback; }
}

export default function BrandForm({ brand, action }: Props) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState(brand?.name ?? "");
  const [slug, setSlug] = useState(brand?.slug ?? "");
  const [autoSlug, setAutoSlug] = useState(!brand?.id);

  const [features, setFeatures] = useState<string[]>(
    parseJson<string[]>(brand?.commonFeatures, [])
  );
  const [techDetails, setTechDetails] = useState<{ key: string; value: string }[]>(
    parseJson<{ key: string; value: string }[]>(brand?.commonTechnicalDetails, [])
  );

  function handleNameChange(v: string) {
    setName(v);
    if (autoSlug) setSlug(slugify(v));
  }

  // Features helpers
  const addFeature = () => setFeatures([...features, ""]);
  const updateFeature = (i: number, val: string) =>
    setFeatures(features.map((f, idx) => (idx === i ? val : f)));
  const removeFeature = (i: number) =>
    setFeatures(features.filter((_, idx) => idx !== i));

  // Tech details helpers
  const addTechDetail = () => setTechDetails([...techDetails, { key: "", value: "" }]);
  const updateTechDetail = (i: number, field: "key" | "value", val: string) =>
    setTechDetails(techDetails.map((d, idx) => (idx === i ? { ...d, [field]: val } : d)));
  const removeTechDetail = (i: number) =>
    setTechDetails(techDetails.filter((_, idx) => idx !== i));

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const fd = new FormData(e.currentTarget);

    const filteredFeatures = features.filter((f) => f.trim());
    const filteredTech = techDetails.filter((d) => d.key.trim() && d.value.trim());
    fd.set("commonFeatures", filteredFeatures.length ? JSON.stringify(filteredFeatures) : "");
    fd.set("commonTechnicalDetails", filteredTech.length ? JSON.stringify(filteredTech) : "");

    const result = await action(fd);
    setLoading(false);
    if (result.error) {
      setError(result.error);
    } else {
      router.push("/admin/brands");
    }
  }

  const inputCls =
    "w-full bg-[#0f1117] border border-white/10 rounded-lg px-4 py-3 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-[var(--accent)] transition-colors";

  return (
    <form onSubmit={handleSubmit} className="space-y-5 max-w-2xl">
      <div>
        <label className="block text-xs font-medium text-gray-400 mb-1.5">Marka Adı *</label>
        <input
          name="name"
          value={name}
          onChange={(e) => handleNameChange(e.target.value)}
          required
          className={inputCls}
          placeholder="Rex Ceramiche"
        />
      </div>

      <div>
        <label className="block text-xs font-medium text-gray-400 mb-1.5">Slug *</label>
        <input
          name="slug"
          value={slug}
          onChange={(e) => { setSlug(e.target.value); setAutoSlug(false); }}
          required
          pattern="[a-z0-9-]+"
          className={inputCls}
          placeholder="rex-ceramiche"
        />
        <p className="text-xs text-gray-500 mt-1">/markalar/{slug || "..."}</p>
      </div>

      <div>
        <label className="block text-xs font-medium text-gray-400 mb-1.5">Açıklama</label>
        <textarea
          name="description"
          defaultValue={brand?.description ?? ""}
          rows={3}
          className={inputCls}
          placeholder="Marka hakkında kısa bir açıklama…"
        />
      </div>

      <ImageField
        name="logo"
        label="Logo"
        value={brand?.logo}
        hint="PNG veya WebP, saydam arka plan önerilir."
      />

      <div>
        <label className="block text-xs font-medium text-gray-400 mb-1.5">Web Sitesi</label>
        <input
          name="website"
          type="url"
          defaultValue={brand?.website ?? ""}
          className={inputCls}
          placeholder="https://..."
        />
      </div>

      <div className="flex items-center gap-3">
        <input type="hidden" name="isActive" value="false" />
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            name="isActive"
            value="true"
            defaultChecked={brand?.isActive ?? true}
            className="w-4 h-4 rounded"
          />
          <span className="text-sm text-gray-300">Aktif (sitede görünsün)</span>
        </label>
      </div>

      {/* Ortak Özellikler */}
      <div className="border border-white/10 rounded-xl p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-semibold text-gray-300 uppercase tracking-wider">
            Ortak Özellikler
          </h3>
          <button
            type="button"
            onClick={addFeature}
            className="flex items-center gap-1.5 text-xs text-[var(--accent)] hover:opacity-80 transition-opacity"
          >
            <Plus className="w-3.5 h-3.5" /> Özellik Ekle
          </button>
        </div>
        {features.length === 0 && (
          <p className="text-xs text-gray-600 italic">Henüz özellik eklenmedi.</p>
        )}
        {features.map((f, i) => (
          <div key={i} className="flex gap-2">
            <input
              type="text"
              value={f}
              onChange={(e) => updateFeature(i, e.target.value)}
              placeholder={`Özellik ${i + 1}`}
              className="flex-1 bg-[#0f1117] border border-white/10 rounded-lg px-3 py-2 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-[var(--accent)] transition-colors"
            />
            <button
              type="button"
              onClick={() => removeFeature(i)}
              className="p-2 text-gray-500 hover:text-red-400 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      {/* Teknik Özellikler */}
      <div className="border border-white/10 rounded-xl p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-semibold text-gray-300 uppercase tracking-wider">
            Teknik Özellikler
          </h3>
          <button
            type="button"
            onClick={addTechDetail}
            className="flex items-center gap-1.5 text-xs text-[var(--accent)] hover:opacity-80 transition-opacity"
          >
            <Plus className="w-3.5 h-3.5" /> Satır Ekle
          </button>
        </div>
        {techDetails.length === 0 && (
          <p className="text-xs text-gray-600 italic">Henüz teknik özellik eklenmedi.</p>
        )}
        {techDetails.map((d, i) => (
          <div key={i} className="flex gap-2">
            <input
              type="text"
              value={d.key}
              onChange={(e) => updateTechDetail(i, "key", e.target.value)}
              placeholder="Özellik adı (örn: Kalınlık)"
              className="w-2/5 bg-[#0f1117] border border-white/10 rounded-lg px-3 py-2 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-[var(--accent)] transition-colors"
            />
            <input
              type="text"
              value={d.value}
              onChange={(e) => updateTechDetail(i, "value", e.target.value)}
              placeholder="Değer (örn: 12 mm)"
              className="flex-1 bg-[#0f1117] border border-white/10 rounded-lg px-3 py-2 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-[var(--accent)] transition-colors"
            />
            <button
              type="button"
              onClick={() => removeTechDetail(i)}
              className="p-2 text-gray-500 hover:text-red-400 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      {error && <p className="text-red-400 text-sm">{error}</p>}

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={loading}
          className="bg-[var(--accent)] text-white text-sm px-6 py-2.5 rounded-lg hover:opacity-90 disabled:opacity-50 transition-opacity"
        >
          {loading ? "Kaydediliyor…" : brand?.id ? "Güncelle" : "Oluştur"}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="text-sm text-gray-400 hover:text-white px-4 py-2.5 rounded-lg border border-white/10 hover:border-white/20 transition-colors"
        >
          İptal
        </button>
      </div>
    </form>
  );
}
