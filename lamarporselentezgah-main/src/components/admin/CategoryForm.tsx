"use client";

import { useState, useEffect } from "react";
import { Category } from "@prisma/client";
import { createCategory, updateCategory } from "@/lib/actions/category";
import { Save, Loader2, Sparkles, X, Plus, Trash2 } from "lucide-react";

function parseJsonField<T>(value: string | null | undefined, fallback: T): T {
  if (!value) return fallback;
  try { return JSON.parse(value) as T; } catch { return fallback; }
}

const slugify = (text: string) =>
  text
    .toString()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]+/g, "")
    .replace(/--+/g, "-");

interface CategoryFormProps {
  initialData?: Category | null;
  onClose?: () => void;
}

export default function CategoryForm({ initialData, onClose }: CategoryFormProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [name, setName] = useState(initialData?.name || "");
  const [slug, setSlug] = useState(initialData?.slug || "");
  const [description, setDescription] = useState(initialData?.description || "");
  const [autoSlug, setAutoSlug] = useState(!initialData);

  const [commonFeatures, setCommonFeatures] = useState<string[]>(
    parseJsonField<string[]>((initialData as any)?.commonFeatures, [])
  );
  const [commonTechDetails, setCommonTechDetails] = useState<{ key: string; value: string }[]>(
    parseJsonField<{ key: string; value: string }[]>((initialData as any)?.commonTechnicalDetails, [])
  );

  useEffect(() => {
    if (autoSlug && !initialData) {
      setSlug(slugify(name));
    }
  }, [name, autoSlug, initialData]);

  const addFeature = () => setCommonFeatures([...commonFeatures, ""]);
  const updateFeature = (i: number, val: string) => setCommonFeatures(commonFeatures.map((f, idx) => idx === i ? val : f));
  const removeFeature = (i: number) => setCommonFeatures(commonFeatures.filter((_, idx) => idx !== i));

  const addTechDetail = () => setCommonTechDetails([...commonTechDetails, { key: "", value: "" }]);
  const updateTechDetail = (i: number, field: "key" | "value", val: string) =>
    setCommonTechDetails(commonTechDetails.map((d, idx) => idx === i ? { ...d, [field]: val } : d));
  const removeTechDetail = (i: number) => setCommonTechDetails(commonTechDetails.filter((_, idx) => idx !== i));

  const handleSubmit = async (formData: FormData) => {
    setLoading(true);
    setError(null);

    const filteredFeatures = commonFeatures.filter(f => f.trim());
    const filteredTech = commonTechDetails.filter(d => d.key.trim() && d.value.trim());
    formData.set("commonFeatures", filteredFeatures.length ? JSON.stringify(filteredFeatures) : "");
    formData.set("commonTechnicalDetails", filteredTech.length ? JSON.stringify(filteredTech) : "");

    const result = initialData
      ? await updateCategory(initialData.id, formData)
      : await createCategory(formData);

    if (result?.error) {
      setError(typeof result.error === "string" ? result.error : "Bir hata oluştu.");
      setLoading(false);
    } else {
      setLoading(false);
      if (!initialData) {
        setName("");
        setSlug("");
        setDescription("");
        setAutoSlug(true);
        setCommonFeatures([]);
        setCommonTechDetails([]);
      }
      onClose?.();
    }
  };

  return (
    <form action={handleSubmit} className="space-y-6">
      {error && (
        <div className="p-4 bg-red-50 border-2 border-red-200 text-red-600 rounded-xl text-sm font-black uppercase tracking-tight">
          {error}
        </div>
      )}

      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <label className="text-[11px] font-black text-gray-900 uppercase tracking-widest">Kategori Adı</label>
          {!initialData && (
            <button
              type="button"
              onClick={() => setAutoSlug(!autoSlug)}
              className={`flex items-center gap-1 px-2 py-1 rounded-lg text-[9px] font-black tracking-widest transition-all ${autoSlug ? "bg-sky-100 text-sky-800 border border-sky-200" : "bg-gray-100 text-slate-600 border border-gray-200"}`}
            >
              <Sparkles className="w-3 h-3" /> OTO SLUG
            </button>
          )}
        </div>
        <input
          name="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="w-full px-5 py-3.5 bg-gray-50 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-sky-500/20 focus:border-sky-500 outline-none transition-all font-bold text-gray-900"
          placeholder="Örn: Mermer Serisi"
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
            setAutoSlug(false);
          }}
          required
          className="w-full px-5 py-3.5 bg-gray-50 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-sky-500/20 focus:border-sky-500 outline-none transition-all font-bold text-sky-700"
          placeholder="mermer-serisi"
        />
      </div>

      <div className="space-y-2">
        <label className="text-[11px] font-black text-gray-900 uppercase tracking-widest">Açıklama (Opsiyonel)</label>
        <textarea
          name="description"
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full px-5 py-3.5 bg-gray-50 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-sky-500/20 focus:border-sky-500 outline-none transition-all font-bold text-gray-900 resize-none"
          placeholder="Kategori hakkında kısa bir açıklama..."
        />
      </div>

      {/* Ortak Özellikler */}
      <div className="space-y-3 border-t-2 border-gray-100 pt-5">
        <div className="flex items-center justify-between">
          <div>
            <label className="text-[11px] font-black text-gray-900 uppercase tracking-widest">Kategoriye Ortak Özellikler</label>
            <p className="text-[9px] text-gray-400 uppercase tracking-widest mt-0.5">Bu kategorideki tüm ürünlerde gösterilir</p>
          </div>
          <button
            type="button"
            onClick={addFeature}
            className="flex items-center gap-1 px-3 py-1.5 bg-gray-900 text-white text-[9px] font-black tracking-widest rounded-lg hover:bg-sky-700 transition-all"
          >
            <Plus className="w-3 h-3" /> EKLE
          </button>
        </div>
        {commonFeatures.map((f, i) => (
          <div key={i} className="flex gap-2">
            <input
              type="text"
              value={f}
              onChange={(e) => updateFeature(i, e.target.value)}
              className="flex-1 px-4 py-2.5 bg-gray-50 border-2 border-gray-200 rounded-xl text-sm font-semibold text-gray-900 outline-none focus:border-sky-500"
              placeholder="Örn: Düşük gözenek yapısı"
            />
            <button type="button" onClick={() => removeFeature(i)} className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all">
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
        {commonFeatures.length === 0 && (
          <p className="text-[10px] text-gray-400 italic">Henüz ortak özellik eklenmedi.</p>
        )}
      </div>

      {/* Ortak Teknik Özellikler */}
      <div className="space-y-3 border-t-2 border-gray-100 pt-5">
        <div className="flex items-center justify-between">
          <div>
            <label className="text-[11px] font-black text-gray-900 uppercase tracking-widest">Kategoriye Ortak Teknik Özellikler</label>
            <p className="text-[9px] text-gray-400 uppercase tracking-widest mt-0.5">Kalınlık, boyut, malzeme gibi sabit değerler</p>
          </div>
          <button
            type="button"
            onClick={addTechDetail}
            className="flex items-center gap-1 px-3 py-1.5 bg-gray-900 text-white text-[9px] font-black tracking-widest rounded-lg hover:bg-sky-700 transition-all"
          >
            <Plus className="w-3 h-3" /> EKLE
          </button>
        </div>
        {commonTechDetails.map((d, i) => (
          <div key={i} className="flex gap-2">
            <input
              type="text"
              value={d.key}
              onChange={(e) => updateTechDetail(i, "key", e.target.value)}
              className="w-2/5 px-4 py-2.5 bg-gray-50 border-2 border-gray-200 rounded-xl text-sm font-semibold text-gray-900 outline-none focus:border-sky-500"
              placeholder="Özellik (Kalınlık)"
            />
            <input
              type="text"
              value={d.value}
              onChange={(e) => updateTechDetail(i, "value", e.target.value)}
              className="flex-1 px-4 py-2.5 bg-gray-50 border-2 border-gray-200 rounded-xl text-sm font-semibold text-gray-900 outline-none focus:border-sky-500"
              placeholder="Değer (12mm / 20mm)"
            />
            <button type="button" onClick={() => removeTechDetail(i)} className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all">
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
        {commonTechDetails.length === 0 && (
          <p className="text-[10px] text-gray-400 italic">Henüz ortak teknik özellik eklenmedi.</p>
        )}
      </div>

      <div className="flex gap-3 pt-2">
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="flex items-center gap-2 px-6 py-3.5 bg-white text-gray-900 border-2 border-gray-200 rounded-xl font-black tracking-widest hover:bg-gray-50 transition-all text-xs uppercase"
          >
            <X className="w-4 h-4" /> İPTAL
          </button>
        )}
        <button
          type="submit"
          disabled={loading}
          className="flex-1 flex items-center justify-center gap-2 px-6 py-3.5 bg-gray-900 text-white rounded-xl font-black tracking-widest hover:bg-sky-700 transition-all shadow-xl disabled:opacity-50 text-xs uppercase"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          {initialData ? "GÜNCELLE" : "KAYDET"}
        </button>
      </div>
    </form>
  );
}
