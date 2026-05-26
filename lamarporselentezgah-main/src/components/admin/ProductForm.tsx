"use client";

import { useState, useEffect } from "react";
import { Category, Product, Media, SurfacePreset } from "@prisma/client";
import { createProduct, updateProduct } from "@/lib/actions/product";
import { Save, ArrowLeft, Loader2, Sparkles, Plus, Trash2, Box, X, ImageIcon as ImageIc } from "lucide-react";
import Link from "next/link";
import MediaSelector from "./MediaSelector";

interface ProductFormProps {
  initialData?: (Product & { images: Media[]; categories: Category[] }) | null;
  categories: Category[];
  allMedia: Media[];
  surfacePresets: SurfacePreset[];
}

const slugify = (text: string) => {
  return text
    .toString()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w-]+/g, '')
    .replace(/--+/g, '-');
};

function parseJsonField<T>(value: string | null | undefined, fallback: T): T {
  if (!value) return fallback;
  try { return JSON.parse(value) as T; } catch { return fallback; }
}

export default function ProductForm({ initialData, categories, allMedia, surfacePresets }: ProductFormProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<any>(null);
  const [name, setName] = useState(initialData?.name || "");
  const [slug, setSlug] = useState(initialData?.slug || "");
  const [description, setDescription] = useState(initialData?.description || "");
  const [metaTitle, setMetaTitle] = useState(initialData?.metaTitle || "");
  const [metaDescription, setMetaDescription] = useState(initialData?.metaDescription || "");
  const [autoUpdate, setAutoUpdate] = useState(!initialData);
  const [selectedMediaIds, setSelectedIds] = useState<string[]>(
    initialData?.images.map(img => img.id) || []
  );
  const [selectedCategoryIds, setSelectedCategoryIds] = useState<string[]>(
    initialData?.categories?.map(c => c.id) || []
  );
  const [mainImage, setMainImage] = useState<string>((initialData as any)?.mainImage || "");
  const [surfacePresetId, setSurfacePresetId] = useState<string>((initialData as any)?.surfacePresetId || "");
  const [mainImageModalOpen, setMainImageModalOpen] = useState(false);

  // Features: list of strings
  const [features, setFeatures] = useState<string[]>(
    parseJsonField<string[]>((initialData as any)?.features, [])
  );

  // Technical details: list of {key, value}
  const [techDetails, setTechDetails] = useState<{ key: string; value: string }[]>(
    parseJsonField<{ key: string; value: string }[]>((initialData as any)?.technicalDetails, [])
  );

  // Auto-generate slug and SEO
  useEffect(() => {
    if (autoUpdate && !initialData) {
      const generatedSlug = slugify(name);
      setSlug(generatedSlug);
      if (name) {
        setMetaTitle(`${name} | Lamar Porselen Tezgah`);
      } else {
        setMetaTitle("");
      }
    }
  }, [name, autoUpdate, initialData]);

  useEffect(() => {
    if (autoUpdate && !initialData) {
      if (description) {
        setMetaDescription(description.substring(0, 160));
      } else {
        setMetaDescription("");
      }
    }
  }, [description, autoUpdate, initialData]);

  // Features helpers
  const addFeature = () => setFeatures([...features, ""]);
  const updateFeature = (i: number, val: string) =>
    setFeatures(features.map((f, idx) => (idx === i ? val : f)));
  const removeFeature = (i: number) => setFeatures(features.filter((_, idx) => idx !== i));

  // Tech details helpers
  const addTechDetail = () => setTechDetails([...techDetails, { key: "", value: "" }]);
  const updateTechDetail = (i: number, field: "key" | "value", val: string) =>
    setTechDetails(techDetails.map((d, idx) => (idx === i ? { ...d, [field]: val } : d)));
  const removeTechDetail = (i: number) => setTechDetails(techDetails.filter((_, idx) => idx !== i));

  const handleSubmit = async (formData: FormData) => {
    setLoading(true);
    setError(null);

    // Inject serialized JSON into formData
    const filteredFeatures = features.filter(f => f.trim());
    const filteredTech = techDetails.filter(d => d.key.trim() || d.value.trim());
    if (filteredFeatures.length) formData.set("features", JSON.stringify(filteredFeatures));
    if (filteredTech.length) formData.set("technicalDetails", JSON.stringify(filteredTech));
    formData.set("mainImage", mainImage);
    formData.set("surfacePresetId", surfacePresetId);

    let result;
    if (initialData) {
      result = await updateProduct(initialData.id, formData, selectedMediaIds, selectedCategoryIds);
    } else {
      result = await createProduct(formData, selectedMediaIds, selectedCategoryIds);
    }

    if (result?.error) {
      setError(result.error);
      setLoading(false);
    }
  };

  return (
    <form action={handleSubmit} className="space-y-12 max-w-5xl">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-light tracking-tighter text-gray-900 uppercase">
            {initialData ? "Ürünü" : "Yeni"} <span className="font-black italic text-sky-700">{initialData ? "Düzenle" : "Ürün."}</span>
          </h1>
          <p className="text-gray-900 mt-2 font-bold text-lg uppercase tracking-tight">Lamar koleksiyonuna yeni bir parça ekleyin.</p>
        </div>
        <div className="flex gap-4">
          <Link 
            href="/admin/products" 
            className="px-6 py-4 bg-white text-gray-900 border-2 border-gray-200 rounded-xl font-black tracking-widest hover:bg-gray-50 transition-all flex items-center gap-2 text-xs uppercase"
          >
            <ArrowLeft className="w-5 h-5" /> VAZGEÇ
          </Link>
          <button 
            type="submit"
            disabled={loading}
            className="px-8 py-4 bg-gray-900 text-white rounded-xl font-black tracking-widest hover:bg-sky-700 transition-all flex items-center gap-3 shadow-2xl disabled:opacity-50 text-xs uppercase"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
            {initialData ? "GÜNCELLE" : "KAYDET"}
          </button>
        </div>
      </div>

      {error && typeof error === 'string' && (
        <div className="p-4 bg-red-50 border-2 border-red-200 text-red-600 rounded-xl text-sm font-black uppercase tracking-tight">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* General Info */}
          <div className="bg-white p-8 rounded-3xl border-2 border-gray-100 shadow-2xl space-y-8">
            <div className="flex justify-between items-center border-b-2 border-gray-50 pb-4">
               <h3 className="text-[11px] font-black text-gray-900 uppercase tracking-[0.2em]">Genel Bilgiler</h3>
               {!initialData && (
                 <button 
                   type="button"
                   onClick={() => setAutoUpdate(!autoUpdate)}
                   className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-[10px] font-black tracking-widest transition-all ${autoUpdate ? 'bg-sky-100 text-sky-800 border-2 border-sky-200' : 'bg-gray-100 text-slate-600 border-2 border-gray-200'}`}
                 >
                   <Sparkles className="w-3 h-3" /> {autoUpdate ? "OTO OLUŞTURMA AÇIK" : "OTO OLUŞTURMA KAPALI"}
                 </button>
               )}
            </div>

            <div className="space-y-2">
              <label className="text-[11px] font-black text-gray-900 uppercase tracking-widest">Ürün Adı</label>
              <input 
                name="name"
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full px-6 py-4 bg-gray-50 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-sky-500/20 focus:border-sky-500 outline-none transition-all font-bold text-gray-900 text-lg"
                placeholder="Örn: Lamar Statuario Extra"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[11px] font-black text-gray-900 uppercase tracking-widest">URL (Slug)</label>
              <input 
                name="slug"
                type="text" 
                value={slug}
                onChange={(e) => {
                  setSlug(e.target.value);
                  if (autoUpdate) setAutoUpdate(false);
                }}
                required
                className="w-full px-6 py-4 bg-gray-50 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-sky-500/20 focus:border-sky-500 outline-none transition-all font-bold text-sky-700"
                placeholder="orn-lamar-statuario-extra"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[11px] font-black text-gray-900 uppercase tracking-widest">Kısa Açıklama</label>
              <textarea 
                name="description"
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-6 py-4 bg-gray-50 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-sky-500/20 focus:border-sky-500 outline-none transition-all font-bold text-gray-900 resize-none"
                placeholder="Ürün hakkında kısa bir özet..."
              ></textarea>
            </div>

            <div className="space-y-2">
              <label className="text-[11px] font-black text-gray-900 uppercase tracking-widest">Detaylı İçerik</label>
              <textarea 
                name="content"
                rows={8}
                defaultValue={initialData?.content || ""}
                className="w-full px-6 py-4 bg-gray-50 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-sky-500/20 focus:border-sky-500 outline-none transition-all font-bold text-gray-900 resize-none"
                placeholder="Ürün tanıtım metni..."
              ></textarea>
            </div>
          </div>

          {/* Features */}
          <div className="bg-white p-8 rounded-3xl border-2 border-gray-100 shadow-2xl space-y-6">
            <div className="flex justify-between items-center border-b-2 border-gray-50 pb-4">
              <h3 className="text-[11px] font-black text-gray-900 uppercase tracking-[0.2em]">Ürün Özellikleri</h3>
              <button
                type="button"
                onClick={addFeature}
                className="flex items-center gap-2 px-3 py-1.5 bg-gray-900 text-white rounded-lg text-[10px] font-black tracking-widest hover:bg-sky-700 transition-all"
              >
                <Plus className="w-3 h-3" /> ÖZELLİK EKLE
              </button>
            </div>

            {features.length === 0 && (
              <p className="text-xs text-slate-600 font-bold italic text-center py-4">
                Henüz özellik eklenmedi. "Özellik Ekle" butonuna tıklayın.
              </p>
            )}

            <div className="space-y-3">
              {features.map((feature, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="w-6 h-6 shrink-0 bg-sky-500 text-gray-900 rounded-full flex items-center justify-center text-[10px] font-black">
                    {i + 1}
                  </span>
                  <input
                    type="text"
                    value={feature}
                    onChange={(e) => updateFeature(i, e.target.value)}
                    className="flex-1 px-5 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-sky-500/20 focus:border-sky-500 outline-none transition-all font-bold text-gray-900"
                    placeholder="Örn: Donma ve çözülmeye dayanıklı"
                  />
                  <button
                    type="button"
                    onClick={() => removeFeature(i)}
                    className="p-2.5 hover:bg-red-50 text-red-400 hover:text-red-600 rounded-xl transition-all border-2 border-transparent hover:border-red-200"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Details */}
          <div className="bg-white p-8 rounded-3xl border-2 border-gray-100 shadow-2xl space-y-6">
            <div className="flex justify-between items-center border-b-2 border-gray-50 pb-4">
              <h3 className="text-[11px] font-black text-gray-900 uppercase tracking-[0.2em]">Teknik Detaylar</h3>
              <button
                type="button"
                onClick={addTechDetail}
                className="flex items-center gap-2 px-3 py-1.5 bg-gray-900 text-white rounded-lg text-[10px] font-black tracking-widest hover:bg-sky-700 transition-all"
              >
                <Plus className="w-3 h-3" /> DETAY EKLE
              </button>
            </div>

            {techDetails.length === 0 && (
              <p className="text-xs text-slate-600 font-bold italic text-center py-4">
                Henüz teknik detay eklenmedi. "Detay Ekle" butonuna tıklayın.
              </p>
            )}

            <div className="space-y-3">
              {techDetails.map((detail, i) => (
                <div key={i} className="flex items-center gap-3">
                  <input
                    type="text"
                    value={detail.key}
                    onChange={(e) => updateTechDetail(i, "key", e.target.value)}
                    className="w-2/5 px-5 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-sky-500/20 focus:border-sky-500 outline-none transition-all font-black text-gray-900 text-sm"
                    placeholder="Örn: Kalınlık"
                  />
                  <span className="text-slate-600 font-black">:</span>
                  <input
                    type="text"
                    value={detail.value}
                    onChange={(e) => updateTechDetail(i, "value", e.target.value)}
                    className="flex-1 px-5 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-sky-500/20 focus:border-sky-500 outline-none transition-all font-bold text-gray-900 text-sm"
                    placeholder="Örn: 20 mm"
                  />
                  <button
                    type="button"
                    onClick={() => removeTechDetail(i)}
                    className="p-2.5 hover:bg-red-50 text-red-400 hover:text-red-600 rounded-xl transition-all border-2 border-transparent hover:border-red-200"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Media */}
          <div className="bg-white p-8 rounded-3xl border-2 border-gray-100 shadow-2xl space-y-8">
            <MediaSelector 
              allMedia={allMedia} 
              selectedIds={selectedMediaIds} 
              onSelect={setSelectedIds} 
            />
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-white p-8 rounded-3xl border-2 border-gray-100 shadow-2xl space-y-6">
            <div className="space-y-2">
              <label className="text-[11px] font-black text-gray-900 uppercase tracking-widest">Kategoriler</label>
              <div className="space-y-2 max-h-48 overflow-y-auto border-2 border-gray-200 rounded-xl p-3">
                {categories.length === 0 ? (
                  <p className="text-xs text-gray-500 italic">Kategori bulunamadı.</p>
                ) : (
                  categories.map((cat) => (
                    <label key={cat.id} className="flex items-center gap-3 cursor-pointer hover:bg-sky-50 rounded-lg px-2 py-1.5 transition-colors">
                      <input
                        type="checkbox"
                        checked={selectedCategoryIds.includes(cat.id)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedCategoryIds(prev => [...prev, cat.id]);
                          } else {
                            setSelectedCategoryIds(prev => prev.filter(id => id !== cat.id));
                          }
                        }}
                        className="w-4 h-4 accent-sky-700"
                      />
                      <span className="text-sm font-bold text-gray-900">{cat.name}</span>
                    </label>
                  ))
                )}
              </div>
              {selectedCategoryIds.length === 0 && (
                <p className="text-[10px] text-sky-700 font-bold uppercase tracking-widest">En az bir kategori seçin</p>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-[11px] font-black text-gray-900 uppercase tracking-widest">Fiyat (Opsiyonel)</label>
              <input 
                name="price"
                type="number" 
                step="0.01"
                defaultValue={initialData?.price || ""}
                className="w-full px-6 py-4 bg-gray-50 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-sky-500/20 focus:border-sky-500 outline-none transition-all font-bold text-gray-900"
                placeholder="0.00"
              />
            </div>

            <div className="space-y-4">
               <div className="flex items-center gap-3 p-4 bg-sky-50 rounded-xl border-2 border-sky-100">
                <input 
                  name="isFeatured"
                  type="checkbox" 
                  defaultChecked={initialData?.isFeatured}
                  className="w-6 h-6 accent-sky-700"
                  id="isFeatured"
                />
                <label htmlFor="isFeatured" className="text-[11px] font-black text-sky-950 uppercase tracking-widest cursor-pointer">Öne Çıkarılan</label>
              </div>

              <div className="flex items-center gap-3 p-4 bg-blue-50 rounded-xl border-2 border-blue-100">
                <input 
                  name="isNew"
                  type="checkbox" 
                  defaultChecked={initialData?.isNew}
                  className="w-6 h-6 accent-blue-600"
                  id="isNew"
                />
                <label htmlFor="isNew" className="text-[11px] font-black text-blue-900 uppercase tracking-widest cursor-pointer">Yeni Çıkan Ürün</label>
              </div>
            </div>
          </div>

          {/* 3D Viewer Settings */}
          <div className="bg-white p-8 rounded-3xl border-2 border-gray-100 shadow-2xl space-y-6">
            <div className="flex items-center justify-between border-b-2 border-gray-50 pb-4">
              <h4 className="text-[11px] font-black text-gray-900 uppercase tracking-widest flex items-center gap-2">
                <Box className="w-3 h-3 text-sky-700" /> 3D Görselleştirme
              </h4>
            </div>

            {/* Main Image picker */}
            <div className="space-y-2">
              <label className="text-[11px] font-black text-gray-900 uppercase tracking-widest">Ana Görsel (3D Doku)</label>
              <p className="text-[10px] text-slate-600 font-medium">3D modelde plate/küp/küre üzerine sarılacak doku.</p>
              {mainImage ? (
                <div className="relative w-full aspect-video rounded-2xl overflow-hidden border-2 border-gray-100 group">
                  <img src={mainImage} alt="3D ana görsel" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => setMainImageModalOpen(true)}
                    className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100"
                  >
                    <span className="px-4 py-2 bg-white rounded-xl text-xs font-bold uppercase tracking-widest">Değiştir</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setMainImage("")}
                    className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-xl shadow-lg hover:bg-red-600"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setMainImageModalOpen(true)}
                  className="w-full py-8 border-2 border-dashed border-gray-200 rounded-2xl text-xs font-bold uppercase tracking-widest text-slate-600 hover:border-sky-500 hover:text-sky-700 transition-all flex flex-col items-center gap-2"
                >
                  <ImageIc className="w-6 h-6" />
                  Ana Görsel Seç
                </button>
              )}
            </div>

            {/* Surface preset selector */}
            <div className="space-y-2">
              <label className="text-[11px] font-black text-gray-900 uppercase tracking-widest">Yüzey Preset</label>
              {surfacePresets.length === 0 ? (
                <Link href="/admin/surface-presets/new" className="block p-4 bg-sky-50 border-2 border-sky-100 rounded-xl text-xs font-bold text-sky-800 hover:bg-sky-100 transition-all">
                  Henüz preset yok. Yeni preset oluştur →
                </Link>
              ) : (
                <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                  <button
                    type="button"
                    onClick={() => setSurfacePresetId("")}
                    className={`w-full text-left p-3 rounded-xl border-2 transition-all ${
                      !surfacePresetId ? "border-gray-900 bg-gray-50" : "border-gray-100 hover:border-gray-200"
                    }`}
                  >
                    <span className="text-xs font-bold uppercase tracking-widest text-slate-700">Preset Yok</span>
                  </button>
                  {surfacePresets.map((preset) => (
                    <button
                      type="button"
                      key={preset.id}
                      onClick={() => setSurfacePresetId(preset.id)}
                      className={`w-full text-left p-3 rounded-xl border-2 transition-all flex items-center gap-3 ${
                        surfacePresetId === preset.id ? "border-sky-500 bg-sky-50" : "border-gray-100 hover:border-gray-200"
                      }`}
                    >
                      <div
                        className="w-10 h-10 shrink-0 rounded-xl border border-gray-200"
                        style={{ backgroundColor: preset.baseColor }}
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-gray-900 truncate">{preset.name}</p>
                        <p className="text-[10px] text-slate-700 truncate">
                          R:{preset.roughness.toFixed(2)} · M:{preset.metalness.toFixed(2)} · C:{preset.clearcoat.toFixed(2)}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl border-2 border-gray-100 shadow-2xl space-y-6">
            <h4 className="text-[11px] font-black text-gray-900 uppercase tracking-widest border-b-2 border-gray-50 pb-4 italic">SEO AYARLARI</h4>
            
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-[11px] font-black text-gray-900 uppercase tracking-widest">Meta Başlık</label>
                <button
                  type="button"
                  onClick={() => name && setMetaTitle(`${name} | Lamar Porselen Tezgah`)}
                  className="flex items-center gap-1 text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-lg bg-sky-50 text-sky-800 border border-sky-200 hover:bg-sky-100 transition-all"
                >
                  <Sparkles className="w-3 h-3" /> OTO OLUŞTUR
                </button>
              </div>
              <input 
                name="metaTitle"
                type="text" 
                value={metaTitle}
                onChange={(e) => setMetaTitle(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-lg focus:ring-4 focus:ring-sky-500/20 focus:border-sky-500 outline-none transition-all font-bold text-gray-900"
                placeholder={name ? `${name} | Lamar Porselen Tezgah` : "Ürün adı girilince otomatik oluşturulur"}
              />
              <p className="text-[10px] text-slate-600 font-medium">{metaTitle.length}/60 karakter</p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-[11px] font-black text-gray-900 uppercase tracking-widest">Meta Açıklama</label>
                <button
                  type="button"
                  onClick={() => description && setMetaDescription(description.substring(0, 160))}
                  className="flex items-center gap-1 text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-lg bg-sky-50 text-sky-800 border border-sky-200 hover:bg-sky-100 transition-all"
                >
                  <Sparkles className="w-3 h-3" /> OTO OLUŞTUR
                </button>
              </div>
              <textarea 
                name="metaDescription"
                rows={3}
                value={metaDescription}
                onChange={(e) => setMetaDescription(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-lg focus:ring-4 focus:ring-sky-500/20 focus:border-sky-500 outline-none transition-all font-bold text-gray-900 resize-none"
                placeholder={description ? `${description.substring(0, 80)}...` : "Açıklama girilince otomatik oluşturulur"}
              ></textarea>
              <p className={`text-[10px] font-medium ${metaDescription.length > 160 ? 'text-red-500' : 'text-slate-600'}`}>{metaDescription.length}/160 karakter</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Image Modal */}
      {mainImageModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm">
          <div className="bg-white w-full max-w-4xl max-h-[80vh] rounded-3xl overflow-hidden flex flex-col shadow-2xl">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
              <h3 className="font-bold text-gray-900">3D Ana Görsel Seç</h3>
              <button type="button" onClick={() => setMainImageModalOpen(false)} className="p-2 rounded-xl hover:bg-gray-100">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {allMedia.filter(m => m.type.startsWith("image/")).map((m) => (
                <button
                  type="button"
                  key={m.id}
                  onClick={() => { setMainImage(m.url); setMainImageModalOpen(false); }}
                  className={`aspect-square rounded-xl overflow-hidden border-2 transition-colors ${
                    mainImage === m.url ? "border-sky-500" : "border-gray-100 hover:border-sky-500"
                  }`}
                >
                  <img src={m.url} alt={m.alt ?? m.name} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </form>
  );
}
