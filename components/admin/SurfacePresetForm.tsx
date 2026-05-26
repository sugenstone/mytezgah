"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import type { Media } from "@prisma/client";
import { Save, Loader2, Check, Trash2, X, Sparkles } from "lucide-react";
import { createSurfacePreset, updateSurfacePreset, deleteSurfacePreset } from "@/lib/actions/surfacePreset";
import type { PresetParams } from "@/components/three/SurfaceMesh";
import { ENVIRONMENTS, DEFAULT_ENV_ID, polyhavenThumbUrl } from "@/lib/environments";

const ProductViewer = dynamic(() => import("@/components/three/ProductViewer"), { ssr: false });

const DEFAULT_TEXTURE =
  "https://images.unsplash.com/photo-1615971677499-5467cbab01c0?q=80&w=1024&auto=format&fit=crop";

const PRESETS_QUICK = [
  { name: "Parlak Cila", roughness: 0.05, metalness: 0.0, clearcoat: 1.0, clearcoatRoughness: 0.05, reflectivity: 0.9, envMapIntensity: 1.5 },
  { name: "Mat", roughness: 0.85, metalness: 0.0, clearcoat: 0.0, clearcoatRoughness: 0.5, reflectivity: 0.3, envMapIntensity: 0.8 },
  { name: "Saten", roughness: 0.4, metalness: 0.1, clearcoat: 0.3, clearcoatRoughness: 0.4, reflectivity: 0.5, envMapIntensity: 1.0 },
  { name: "Metalik", roughness: 0.2, metalness: 0.9, clearcoat: 0.0, clearcoatRoughness: 0.1, reflectivity: 1.0, envMapIntensity: 1.3 },
];

interface PresetData {
  id: string;
  name: string;
  description: string | null;
  roughness: number;
  metalness: number;
  clearcoat: number;
  clearcoatRoughness: number;
  reflectivity: number;
  envMapIntensity: number;
  normalScale: number;
  displacementScale: number;
  textureRepeat: number;
  baseColor: string;
  environment: string;
}

interface Props {
  preset?: PresetData;
  allMedia: Media[];
}

export default function SurfacePresetForm({ preset, allMedia }: Props) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [saved, setSaved] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [mediaModalOpen, setMediaModalOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState<string>(DEFAULT_TEXTURE);

  const [form, setForm] = useState<PresetData>({
    id: preset?.id ?? "",
    name: preset?.name ?? "",
    description: preset?.description ?? "",
    roughness: preset?.roughness ?? 0.5,
    metalness: preset?.metalness ?? 0.0,
    clearcoat: preset?.clearcoat ?? 0.0,
    clearcoatRoughness: preset?.clearcoatRoughness ?? 0.1,
    reflectivity: preset?.reflectivity ?? 0.5,
    envMapIntensity: preset?.envMapIntensity ?? 1.0,
    normalScale: preset?.normalScale ?? 0.5,
    displacementScale: preset?.displacementScale ?? 0.0,
    textureRepeat: preset?.textureRepeat ?? 1.0,
    baseColor: preset?.baseColor ?? "#ffffff",
    environment: preset?.environment ?? DEFAULT_ENV_ID,
  });

  const isEditing = !!preset;
  const imageMedia = allMedia.filter((m) => m.type.startsWith("image/"));

  function update<K extends keyof PresetData>(key: K, value: PresetData[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function applyQuickPreset(p: (typeof PRESETS_QUICK)[0]) {
    setForm((f) => ({
      ...f,
      roughness: p.roughness,
      metalness: p.metalness,
      clearcoat: p.clearcoat,
      clearcoatRoughness: p.clearcoatRoughness,
      reflectivity: p.reflectivity,
      envMapIntensity: p.envMapIntensity,
    }));
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData();
    Object.entries(form).forEach(([k, v]) => {
      if (k === "id") return;
      formData.set(k, String(v ?? ""));
    });

    startTransition(async () => {
      if (isEditing) {
        await updateSurfacePreset(preset.id, formData);
        router.refresh();
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
      } else {
        await createSurfacePreset(formData);
        router.push("/admin/surface-presets");
      }
    });
  }

  function handleDelete() {
    startTransition(async () => {
      await deleteSurfacePreset(preset!.id);
      router.push("/admin/surface-presets");
    });
  }

  const previewParams: PresetParams = {
    roughness: form.roughness,
    metalness: form.metalness,
    clearcoat: form.clearcoat,
    clearcoatRoughness: form.clearcoatRoughness,
    reflectivity: form.reflectivity,
    envMapIntensity: form.envMapIntensity,
    normalScale: form.normalScale,
    displacementScale: form.displacementScale,
    textureRepeat: form.textureRepeat,
    baseColor: form.baseColor,
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <h1 className="text-2xl font-bold text-gray-900">
          {isEditing ? "Yüzey Preset'ini Düzenle" : "Yeni Yüzey Preset"}
        </h1>
        <div className="flex items-center gap-3">
          {isEditing && !confirmDelete && (
            <button
              type="button"
              onClick={() => setConfirmDelete(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold border-2 border-red-200 text-red-500 hover:bg-red-50"
            >
              <Trash2 className="w-4 h-4" /> Sil
            </button>
          )}
          {isEditing && confirmDelete && (
            <div className="flex items-center gap-2">
              <span className="text-xs text-red-600 font-bold">Emin misiniz?</span>
              <button
                type="button"
                onClick={handleDelete}
                className="px-3 py-2 rounded-xl text-xs font-bold bg-red-600 text-white"
              >
                Evet
              </button>
              <button
                type="button"
                onClick={() => setConfirmDelete(false)}
                className="px-3 py-2 rounded-xl text-xs font-bold bg-gray-100"
              >
                İptal
              </button>
            </div>
          )}
          <button
            type="submit"
            disabled={isPending}
            className="flex items-center gap-2 px-6 py-2 bg-gray-900 text-white rounded-xl font-bold text-sm hover:bg-sky-700 transition-all disabled:opacity-50 uppercase tracking-widest"
          >
            {isPending ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : saved ? (
              <Check className="w-4 h-4" />
            ) : (
              <Save className="w-4 h-4" />
            )}
            {saved ? "Kaydedildi!" : isEditing ? "Kaydet" : "Oluştur"}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* LEFT: Live 3D Preview */}
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="aspect-square">
              <ProductViewer
                textureUrl={previewImage}
                preset={previewParams}
                environment={form.environment}
                initialShape="plate"
              />
            </div>
          </div>

          {/* Preview texture chooser */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
            <div className="flex items-center justify-between mb-3">
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-700">Önizleme Dokusu</p>
              <button
                type="button"
                onClick={() => setMediaModalOpen(true)}
                className="text-[10px] font-bold uppercase tracking-widest text-sky-700 hover:text-sky-800"
              >
                Medyadan Seç
              </button>
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1">
              {[DEFAULT_TEXTURE, ...imageMedia.slice(0, 6).map((m) => m.url)].map((url) => (
                <button
                  type="button"
                  key={url}
                  onClick={() => setPreviewImage(url)}
                  className={`shrink-0 w-14 h-14 rounded-lg overflow-hidden border-2 transition-all ${
                    previewImage === url ? "border-sky-500" : "border-transparent"
                  }`}
                >
                  <img src={url} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Quick presets */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-700 mb-3 flex items-center gap-2">
              <Sparkles className="w-3 h-3" /> Hızlı Şablonlar
            </p>
            <div className="grid grid-cols-2 gap-2">
              {PRESETS_QUICK.map((p) => (
                <button
                  type="button"
                  key={p.name}
                  onClick={() => applyQuickPreset(p)}
                  className="px-3 py-2 rounded-xl text-xs font-bold bg-gray-50 hover:bg-sky-50 hover:text-sky-800 border border-gray-100 transition-colors"
                >
                  {p.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT: Parameters */}
        <div className="space-y-4">
          {/* Name & description */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-4">
            <div>
              <label className="text-[10px] font-bold uppercase tracking-widest text-slate-700 block mb-2">
                Preset Adı
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => update("name", e.target.value)}
                required
                placeholder="Örn: Parlak Cilalı, Mat Beton..."
                className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl text-gray-900 font-medium focus:ring-2 focus:ring-sky-500 outline-none"
              />
            </div>
            <div>
              <label className="text-[10px] font-bold uppercase tracking-widest text-slate-700 block mb-2">
                Açıklama
              </label>
              <input
                type="text"
                value={form.description ?? ""}
                onChange={(e) => update("description", e.target.value)}
                placeholder="Kısa açıklama (opsiyonel)"
                className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl text-gray-700 text-sm focus:ring-2 focus:ring-sky-500 outline-none"
              />
            </div>
          </div>

          {/* PBR Sliders */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-5">
            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-700">Yüzey Özellikleri</p>
            <SliderField label="Pürüzlülük (Roughness)" value={form.roughness} min={0} max={1} step={0.01} onChange={(v) => update("roughness", v)} />
            <SliderField label="Metaliklik (Metalness)" value={form.metalness} min={0} max={1} step={0.01} onChange={(v) => update("metalness", v)} />
            <SliderField label="Cila Kalınlığı (Clearcoat)" value={form.clearcoat} min={0} max={1} step={0.01} onChange={(v) => update("clearcoat", v)} />
            <SliderField label="Cila Pürüzlülüğü" value={form.clearcoatRoughness} min={0} max={1} step={0.01} onChange={(v) => update("clearcoatRoughness", v)} />
            <SliderField label="Yansıtıcılık" value={form.reflectivity} min={0} max={1} step={0.01} onChange={(v) => update("reflectivity", v)} />
            <SliderField label="Ortam Işık Yoğunluğu" value={form.envMapIntensity} min={0} max={3} step={0.05} onChange={(v) => update("envMapIntensity", v)} />
            <SliderField label="Normal Map Etkisi" value={form.normalScale} min={0} max={2} step={0.05} onChange={(v) => update("normalScale", v)} />
            <SliderField label="Doku Tekrar Sayısı" value={form.textureRepeat} min={0.5} max={6} step={0.1} onChange={(v) => update("textureRepeat", v)} />
          </div>

          {/* Color & Environment */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-4">
            <div>
              <label className="text-[10px] font-bold uppercase tracking-widest text-slate-700 block mb-2">
                Taban Renk Tonu
              </label>
              <div className="flex items-center gap-3">
                <input
                  type="color"
                  value={form.baseColor}
                  onChange={(e) => update("baseColor", e.target.value)}
                  className="w-12 h-12 rounded-xl border border-gray-200 cursor-pointer"
                />
                <input
                  type="text"
                  value={form.baseColor}
                  onChange={(e) => update("baseColor", e.target.value)}
                  className="flex-1 px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl text-gray-700 text-sm font-mono"
                />
              </div>
            </div>

            <div>
              <label className="text-[10px] font-bold uppercase tracking-widest text-slate-700 block mb-3">
                Ortam (Polyhaven HDRI)
              </label>
              {(["Stüdyo", "İç Mekan", "Dış Mekan", "Dramatik"] as const).map((cat) => {
                const group = ENVIRONMENTS.filter((e) => e.category === cat);
                return (
                  <div key={cat} className="mb-4">
                    <p className="text-[9px] font-black uppercase tracking-widest text-slate-600 mb-2">{cat}</p>
                    <div className="grid grid-cols-4 gap-2">
                      {group.map((env) => {
                        const thumb = env.slug ? polyhavenThumbUrl(env.slug) : "";
                        const active = form.environment === env.id;
                        return (
                          <button
                            type="button"
                            key={env.id}
                            onClick={() => update("environment", env.id)}
                            title={env.label}
                            className={`relative rounded-xl overflow-hidden aspect-video border-2 transition-all ${
                              active
                                ? "border-sky-500 ring-2 ring-sky-500"
                                : "border-gray-100 hover:border-sky-300"
                            }`}
                          >
                            {thumb ? (
                              <img
                                src={thumb}
                                alt={env.label}
                                className="w-full h-full object-cover"
                                loading="lazy"
                              />
                            ) : (
                              <div className="w-full h-full bg-gray-100" />
                            )}
                            <div
                              className={`absolute inset-0 flex items-end justify-center p-1 ${
                                active ? "bg-sky-500/20" : "bg-black/20 hover:bg-black/10"
                              }`}
                            >
                              <span className="text-[8px] font-black text-white drop-shadow leading-tight text-center">
                                {env.label}
                              </span>
                            </div>
                            {active && (
                              <div className="absolute top-1 right-1 w-3 h-3 bg-sky-500 rounded-full shadow" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Media picker modal */}
      {mediaModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm">
          <div className="bg-white w-full max-w-4xl max-h-[80vh] rounded-3xl overflow-hidden flex flex-col shadow-2xl">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
              <h3 className="font-bold text-gray-900">Önizleme Görseli Seç</h3>
              <button
                type="button"
                onClick={() => setMediaModalOpen(false)}
                className="p-2 rounded-xl hover:bg-gray-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {imageMedia.length === 0 ? (
                <p className="col-span-full text-center text-slate-600 py-12">Görsel bulunmuyor.</p>
              ) : (
                imageMedia.map((m) => (
                  <button
                    type="button"
                    key={m.id}
                    onClick={() => {
                      setPreviewImage(m.url);
                      setMediaModalOpen(false);
                    }}
                    className="aspect-square rounded-xl overflow-hidden border border-gray-100 hover:border-sky-500 transition-colors"
                  >
                    <img src={m.url} alt={m.name} className="w-full h-full object-cover" />
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </form>
  );
}

function SliderField({
  label,
  value,
  min,
  max,
  step,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
}) {
  return (
    <div>
      <div className="flex justify-between items-center mb-2">
        <label className="text-xs font-medium text-gray-600">{label}</label>
        <span className="text-xs font-mono font-bold text-sky-700">{value.toFixed(2)}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full accent-sky-500"
      />
    </div>
  );
}


