"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import ImageField from "@/components/admin/ImageField";

type Brand = { id: string; name: string; logo: string | null };
type ProductItem = { id: string; name: string; mainImage: string | null; brandId: string | null };

type Project = {
  id?: string;
  slug?: string;
  title?: string;
  location?: string | null;
  description?: string | null;
  content?: string | null;
  mainImage?: string | null;
  images?: string | null;
  videoUrl?: string | null;
  brandIds?: string | null;
  productIds?: string | null;
  isActive?: boolean;
  isFeatured?: boolean;
  year?: number | null;
  metaTitle?: string | null;
  metaDescription?: string | null;
};

type Props = {
  project?: Project;
  brands?: Brand[];
  products?: ProductItem[];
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

function parseJsonArr(val: string | null | undefined): string[] {
  if (!val) return [];
  try { return JSON.parse(val) as string[]; } catch { return []; }
}

function parseImages(val: string | null | undefined): string {
  const arr = parseJsonArr(val);
  return arr.join("\n");
}

function isYoutube(url: string) {
  return /youtu\.?be/.test(url);
}

const inputCls =
  "w-full bg-[#0f1117] border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:ring-1 focus:ring-[var(--accent)]/50";
const labelCls = "block space-y-1.5";
const labelTextCls = "text-xs text-gray-400 font-medium";

export default function ProjectForm({ project, brands = [], products = [], action }: Props) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const [title, setTitle] = useState(project?.title ?? "");
  const [slug, setSlug] = useState(project?.slug ?? "");
  const [autoSlug, setAutoSlug] = useState(!project?.id);

  const [videoUrl, setVideoUrl] = useState(project?.videoUrl ?? "");
  const [selectedBrandIds, setSelectedBrandIds] = useState<string[]>(
    parseJsonArr(project?.brandIds)
  );
  const [selectedProductIds, setSelectedProductIds] = useState<string[]>(
    parseJsonArr(project?.productIds)
  );

  function handleTitleChange(v: string) {
    setTitle(v);
    if (autoSlug) setSlug(slugify(v));
  }

  function toggleBrand(id: string) {
    setSelectedBrandIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }

  function toggleProduct(id: string) {
    setSelectedProductIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const fd = new FormData(e.currentTarget);

    // Convert images textarea (one URL per line) to JSON array
    const imagesRaw = (fd.get("imagesText") as string) ?? "";
    const imagesArr = imagesRaw.split("\n").map((u) => u.trim()).filter(Boolean);
    fd.set("images", JSON.stringify(imagesArr));
    fd.delete("imagesText");

    const res = await action(fd);
    setLoading(false);
    if (res.error) {
      setError(res.error);
    } else {
      router.push("/admin/projects");
      router.refresh();
    }
  }

  // Seçili marka yoksa tüm ürünler, varsa yalnızca o markaya ait ürünler
  const visibleProducts =
    selectedBrandIds.length === 0
      ? products
      : products.filter((p) => p.brandId && selectedBrandIds.includes(p.brandId));

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl">
      {/* Hidden inputs for state-managed fields */}
      <input type="hidden" name="videoUrl" value={videoUrl} />
      <input type="hidden" name="brandIds" value={JSON.stringify(selectedBrandIds)} />
      <input type="hidden" name="productIds" value={JSON.stringify(selectedProductIds)} />

      {error && (
        <div className="bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-3 text-sm text-red-400">
          {error}
        </div>
      )}

      {/* Title + Slug */}
      <div className="grid grid-cols-2 gap-4">
        <label className={labelCls}>
          <span className={labelTextCls}>Başlık *</span>
          <input
            name="title"
            value={title}
            onChange={(e) => handleTitleChange(e.target.value)}
            className={inputCls}
            required
          />
        </label>
        <label className={labelCls}>
          <span className={labelTextCls}>Slug *</span>
          <input
            name="slug"
            value={slug}
            onChange={(e) => { setAutoSlug(false); setSlug(e.target.value); }}
            className={inputCls}
            pattern="[a-z0-9\-]+"
            required
          />
        </label>
      </div>

      {/* Location + Year */}
      <div className="grid grid-cols-2 gap-4">
        <label className={labelCls}>
          <span className={labelTextCls}>Konum</span>
          <input
            name="location"
            defaultValue={project?.location ?? ""}
            placeholder="Nişantaşı, İstanbul"
            className={inputCls}
          />
        </label>
        <label className={labelCls}>
          <span className={labelTextCls}>Yıl</span>
          <input
            name="year"
            type="number"
            defaultValue={project?.year ?? ""}
            placeholder={String(new Date().getFullYear())}
            className={inputCls}
          />
        </label>
      </div>

      {/* Description */}
      <label className={labelCls}>
        <span className={labelTextCls}>Kısa Açıklama</span>
        <textarea
          name="description"
          rows={3}
          defaultValue={project?.description ?? ""}
          className={inputCls}
        />
      </label>

      {/* Content */}
      <label className={labelCls}>
        <span className={labelTextCls}>Detaylı İçerik</span>
        <textarea
          name="content"
          rows={6}
          defaultValue={project?.content ?? ""}
          className={inputCls}
        />
      </label>

      {/* Main Image */}
      <ImageField
        name="mainImage"
        label="Ana Görsel"
        value={project?.mainImage}
        hint="Galeri listesinde ve detay sayfasında gösterilir."
      />

      {/* Extra Images */}
      <label className={labelCls}>
        <span className={labelTextCls}>Ek Görsel URL'leri (her satıra bir URL)</span>
        <textarea
          name="imagesText"
          rows={4}
          defaultValue={parseImages(project?.images)}
          placeholder={"https://example.com/image1.jpg\nhttps://example.com/image2.jpg"}
          className={inputCls}
        />
      </label>

      {/* Video URL */}
      <div className="space-y-1.5">
        <label className={labelTextCls}>Video URL</label>
        <input
          value={videoUrl}
          onChange={(e) => setVideoUrl(e.target.value)}
          placeholder="https://www.youtube.com/watch?v=... veya doğrudan video URL"
          className={inputCls}
        />
        {videoUrl && isYoutube(videoUrl) && (
          <p className="text-xs text-emerald-400">YouTube bağlantısı algılandı — detay sayfasında embed olarak gösterilecek.</p>
        )}
        {videoUrl && !isYoutube(videoUrl) && (
          <p className="text-xs text-gray-500">Doğrudan video dosyası — tarayıcının video oynatıcısıyla gösterilecek.</p>
        )}
      </div>

      {/* Brands */}
      {brands.length > 0 && (
        <div className="space-y-2">
          <p className={labelTextCls}>Kullanılan Markalar</p>
          <div className="grid grid-cols-2 gap-2 p-4 bg-[#0f1117] border border-white/10 rounded-lg">
            {brands.map((b) => (
              <label key={b.id} className="flex items-center gap-3 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={selectedBrandIds.includes(b.id)}
                  onChange={() => toggleBrand(b.id)}
                  className="accent-[var(--accent)]"
                />
                {b.logo && (
                  <img src={b.logo} alt={b.name} className="w-6 h-6 object-contain opacity-70 group-hover:opacity-100" />
                )}
                <span className="text-sm text-gray-300">{b.name}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Products */}
      {products.length > 0 && (
        <div className="space-y-2">
          <p className={labelTextCls}>
            Kullanılan Ürünler
            {selectedBrandIds.length > 0 && (
              <span className="ml-2 text-gray-500 font-normal">
                (seçili markalara göre filtrelendi — {visibleProducts.length} ürün)
              </span>
            )}
          </p>
          <div className="grid grid-cols-2 gap-2 p-4 bg-[#0f1117] border border-white/10 rounded-lg max-h-48 overflow-y-auto">
            {visibleProducts.length === 0 ? (
              <p className="col-span-2 text-xs text-gray-600 py-2">Seçili markalara ait ürün bulunamadı.</p>
            ) : visibleProducts.map((p) => (
              <label key={p.id} className="flex items-center gap-3 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={selectedProductIds.includes(p.id)}
                  onChange={() => toggleProduct(p.id)}
                  className="accent-[var(--accent)]"
                />
                {p.mainImage && (
                  <img src={p.mainImage} alt={p.name} className="w-7 h-7 object-cover rounded opacity-70 group-hover:opacity-100" />
                )}
                <span className="text-sm text-gray-300">{p.name}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Flags */}
      <div className="flex gap-6">
        <label className="flex items-center gap-2 text-sm text-gray-300 cursor-pointer">
          <input
            type="checkbox"
            name="isActive"
            value="true"
            defaultChecked={project?.isActive !== false}
            className="accent-[var(--accent)]"
          />
          Aktif
        </label>
        <label className="flex items-center gap-2 text-sm text-gray-300 cursor-pointer">
          <input
            type="checkbox"
            name="isFeatured"
            value="true"
            defaultChecked={project?.isFeatured ?? false}
            className="accent-[var(--accent)]"
          />
          Öne Çıkan
        </label>
      </div>

      {/* SEO */}
      <div className="border-t border-white/5 pt-6 space-y-4">
        <p className="text-xs text-gray-500 uppercase tracking-widest">SEO</p>
        <label className={labelCls}>
          <span className={labelTextCls}>Meta Başlık</span>
          <input name="metaTitle" defaultValue={project?.metaTitle ?? ""} className={inputCls} />
        </label>
        <label className={labelCls}>
          <span className={labelTextCls}>Meta Açıklama</span>
          <textarea
            name="metaDescription"
            rows={2}
            defaultValue={project?.metaDescription ?? ""}
            className={inputCls}
          />
        </label>
      </div>

      {/* Submit */}
      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={loading}
          className="bg-[var(--accent)] text-white text-sm px-6 py-2.5 rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50"
        >
          {loading ? "Kaydediliyor…" : "Kaydet"}
        </button>
        <button
          type="button"
          onClick={() => router.push("/admin/projects")}
          className="text-sm text-gray-400 px-6 py-2.5 rounded-lg border border-white/10 hover:bg-white/5 transition-colors"
        >
          İptal
        </button>
      </div>
    </form>
  );
}
