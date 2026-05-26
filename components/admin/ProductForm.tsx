"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import ImageField from "@/components/admin/ImageField";

type Brand = { id: string; name: string };
type SurfacePreset = { id: string; name: string };

type Product = {
  id?: string;
  name?: string;
  slug?: string;
  description?: string | null;
  content?: string | null;
  price?: number | null;
  isFeatured?: boolean;
  isNew?: boolean;
  isActive?: boolean;
  features?: string | null;
  technicalDetails?: string | null;
  metaTitle?: string | null;
  metaDescription?: string | null;
  mainImage?: string | null;
  brandId?: string | null;
  surfacePresetId?: string | null;
};

type Props = {
  product?: Product;
  brands: Brand[];
  presets: SurfacePreset[];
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

export default function ProductForm({ product, brands, presets, action }: Props) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState(product?.name ?? "");
  const [slug, setSlug] = useState(product?.slug ?? "");
  const [autoSlug, setAutoSlug] = useState(!product?.id);

  function handleNameChange(v: string) {
    setName(v);
    if (autoSlug) setSlug(slugify(v));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const fd = new FormData(e.currentTarget);
    const result = await action(fd);
    setLoading(false);
    if (result.error) {
      setError(result.error);
    } else {
      router.push("/admin/products");
    }
  }

  const inputCls =
    "w-full bg-[#0f1117] border border-white/10 rounded-lg px-4 py-3 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-[var(--accent)] transition-colors";

  const selectCls =
    "w-full bg-[#0f1117] border border-white/10 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-[var(--accent)] transition-colors";

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-2xl">
      {/* Basic info */}
      <section className="space-y-5">
        <h2 className="text-sm font-semibold text-gray-300 uppercase tracking-wider border-b border-white/5 pb-2">
          Temel Bilgiler
        </h2>

        <div>
          <label className="block text-xs font-medium text-gray-400 mb-1.5">Ürün Adı *</label>
          <input
            name="name"
            value={name}
            onChange={(e) => handleNameChange(e.target.value)}
            required
            className={inputCls}
            placeholder="Carrara Beyaz Porselen"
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
          />
          <p className="text-xs text-gray-500 mt-1">/urunler/{slug || "..."}</p>
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-400 mb-1.5">Marka</label>
          <select name="brandId" defaultValue={product?.brandId ?? ""} className={selectCls}>
            <option value="">— Marka Seçin —</option>
            {brands.map((b) => (
              <option key={b.id} value={b.id}>{b.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-400 mb-1.5">Kısa Açıklama</label>
          <textarea
            name="description"
            defaultValue={product?.description ?? ""}
            rows={3}
            className={inputCls}
            placeholder="Ürünün kısa açıklaması…"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-400 mb-1.5">İçerik (Uzun Açıklama)</label>
          <textarea
            name="content"
            defaultValue={product?.content ?? ""}
            rows={5}
            className={inputCls}
            placeholder="Detaylı içerik, HTML desteklenmez…"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-400 mb-1.5">Fiyat (₺, opsiyonel)</label>
          <input
            name="price"
            type="number"
            step="0.01"
            defaultValue={product?.price ?? ""}
            className={inputCls}
            placeholder="0.00"
          />
        </div>
      </section>

      {/* Flags */}
      <section className="space-y-3">
        <h2 className="text-sm font-semibold text-gray-300 uppercase tracking-wider border-b border-white/5 pb-2">
          Etiketler
        </h2>
        <div className="flex flex-wrap gap-6">
          {[
            { name: "isActive", label: "Aktif" },
            { name: "isFeatured", label: "Öne Çıkan" },
            { name: "isNew", label: "Yeni" },
          ].map(({ name: n, label }) => (
            <label key={n} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                name={n}
                value="true"
                defaultChecked={(product as Record<string, unknown>)?.[n] as boolean ?? (n === "isActive")}
                className="w-4 h-4 rounded"
              />
              <span className="text-sm text-gray-300">{label}</span>
            </label>
          ))}
        </div>
      </section>

      {/* Features & Technical */}
      <section className="space-y-5">
        <h2 className="text-sm font-semibold text-gray-300 uppercase tracking-wider border-b border-white/5 pb-2">
          Özellikler
        </h2>
        <div>
          <label className="block text-xs font-medium text-gray-400 mb-1.5">
            Özellikler (JSON dizi)
          </label>
          <textarea
            name="features"
            defaultValue={product?.features ?? ""}
            rows={4}
            className={`${inputCls} font-mono text-xs`}
            placeholder='["Su geçirmez yüzey", "UV dayanımlı", "Isıya dirençli"]'
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-400 mb-1.5">
            Teknik Detaylar (JSON dizi)
          </label>
          <textarea
            name="technicalDetails"
            defaultValue={product?.technicalDetails ?? ""}
            rows={4}
            className={`${inputCls} font-mono text-xs`}
            placeholder='[{"key":"Kalınlık","value":"15 mm"},{"key":"Boyut","value":"120x60 cm"}]'
          />
        </div>
      </section>

      {/* 3D & Media */}
      <section className="space-y-5">
        <h2 className="text-sm font-semibold text-gray-300 uppercase tracking-wider border-b border-white/5 pb-2">
          3D Görünüm & Medya
        </h2>
        <ImageField
          name="mainImage"
          label="Ana Görsel / 3D Doku"
          value={product?.mainImage}
          hint="Bu görsel hem galeride hem de 3D viewer'da kullanılır."
        />

        <div>
          <label className="block text-xs font-medium text-gray-400 mb-1.5">Yüzey Preset</label>
          <select name="surfacePresetId" defaultValue={product?.surfacePresetId ?? ""} className={selectCls}>
            <option value="">— Preset Seçin —</option>
            {presets.map((p) => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
          <p className="text-xs text-gray-500 mt-1">
            PBR malzeme parametreleri için bir preset seçin. Yoksa{" "}
            <a href="/admin/surface-presets/new" target="_blank" className="text-[var(--accent)] hover:underline">
              yeni preset oluşturun →
            </a>
          </p>
        </div>
      </section>

      {/* SEO */}
      <section className="space-y-5">
        <h2 className="text-sm font-semibold text-gray-300 uppercase tracking-wider border-b border-white/5 pb-2">
          SEO
        </h2>
        <div>
          <label className="block text-xs font-medium text-gray-400 mb-1.5">Meta Başlık</label>
          <input
            name="metaTitle"
            defaultValue={product?.metaTitle ?? ""}
            className={inputCls}
            placeholder="Sayfa başlığı (opsiyonel)"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-400 mb-1.5">Meta Açıklama</label>
          <textarea
            name="metaDescription"
            defaultValue={product?.metaDescription ?? ""}
            rows={2}
            className={inputCls}
            placeholder="Arama motoru açıklaması (opsiyonel)"
          />
        </div>
      </section>

      {error && <p className="text-red-400 text-sm">{error}</p>}

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={loading}
          className="bg-[var(--accent)] text-white text-sm px-6 py-2.5 rounded-lg hover:opacity-90 disabled:opacity-50 transition-opacity"
        >
          {loading ? "Kaydediliyor…" : product?.id ? "Güncelle" : "Oluştur"}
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
