"use client";

import { useState, useTransition, useRef } from "react";
import { Save, Loader2, Check, Image as ImageIcon, X, Plus, Upload } from "lucide-react";
import { Media } from "@prisma/client";
import { saveSettings } from "@/lib/actions/settings";

interface GallerySettingsFormProps {
  settings: Record<string, string>;
  allMedia: Media[];
}

type ImageSlot = "gallery_image1" | "gallery_image2" | "gallery_image3";

const IMAGE_SLOTS: { key: ImageSlot; label: string; description: string }[] = [
  { key: "gallery_image1", label: "Büyük Görsel (Sol)", description: "2 satır yüksekliğinde, büyük bento görseli" },
  { key: "gallery_image2", label: "Küçük Görsel 1 (Sağ Üst)", description: "Sağ taraf üst görsel" },
  { key: "gallery_image3", label: "Küçük Görsel 2 (Sağ Alt)", description: "Sağ taraf alt görsel" },
];

export default function GallerySettingsForm({ settings, allMedia }: GallerySettingsFormProps) {
  const [isPending, startTransition] = useTransition();
  const [saved, setSaved] = useState(false);
  const [activeSlot, setActiveSlot] = useState<ImageSlot | null>(null);
  const [mediaItems, setMediaItems] = useState<Media[]>(allMedia);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploading(true);
    const fd = new FormData();
    fd.append("file", file);
    try {
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const result = await res.json();
      if (res.ok && result.media) {
        setMediaItems(prev => [result.media, ...prev]);
      } else {
        alert(result.error || "Yükleme sırasında bir hata oluştu.");
      }
    } catch {
      alert("Yükleme sırasında bir hata oluştu.");
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = "";
      setIsUploading(false);
    }
  }

  const [images, setImages] = useState<Record<ImageSlot, string>>({
    gallery_image1: settings["gallery_image1"] || "",
    gallery_image2: settings["gallery_image2"] || "",
    gallery_image3: settings["gallery_image3"] || "",
  });

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    Object.entries(images).forEach(([key, val]) => formData.set(key, val));

    startTransition(async () => {
      await saveSettings(formData);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    });
  }

  const imageMedia = mediaItems.filter(m => m.type.startsWith("image/"));

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Texts */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden">
        <div className="p-8 space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-gray-600 uppercase tracking-widest">Üst Etiket</label>
            <input
              name="gallery_label"
              type="text"
              defaultValue={settings["gallery_label"] || "İLHAMIN MERKEZİ"}
              className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-sky-500 outline-none transition-all font-medium text-gray-900"
              placeholder="İLHAMIN MERKEZİ"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-gray-600 uppercase tracking-widest">Başlık (İnce yazı)</label>
              <input
                name="gallery_title"
                type="text"
                defaultValue={settings["gallery_title"] || "Mekanların"}
                className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-sky-500 outline-none transition-all font-medium text-gray-900"
                placeholder="Mekanların"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-gray-600 uppercase tracking-widest">Başlık (Kalın/İtalik)</label>
              <input
                name="gallery_bold_title"
                type="text"
                defaultValue={settings["gallery_bold_title"] || "Yeni Ruhu."}
                className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-sky-500 outline-none transition-all font-medium text-gray-900"
                placeholder="Yeni Ruhu."
              />
            </div>
          </div>
        </div>
      </div>

      {/* Images */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden">
        <div className="p-8 border-b border-gray-50 flex items-center gap-4 bg-gray-50/50">
          <ImageIcon className="w-5 h-5 text-sky-700" />
          <h3 className="font-bold text-gray-900 uppercase tracking-widest text-xs">Galeri Görselleri</h3>
        </div>
        <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {IMAGE_SLOTS.map(({ key, label, description }) => (
            <div key={key} className="space-y-3">
              <div>
                <p className="text-[10px] font-bold text-gray-600 uppercase tracking-widest">{label}</p>
                <p className="text-[9px] text-slate-600 mt-1">{description}</p>
              </div>
              <div className="relative aspect-square rounded-2xl overflow-hidden border-2 border-dashed border-gray-200 bg-gray-50 flex items-center justify-center">
                {images[key] ? (
                  <>
                    <img src={images[key]} alt={label} className="absolute inset-0 w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity gap-2">
                      <button
                        type="button"
                        onClick={() => setImages(prev => ({ ...prev, [key]: "" }))}
                        className="px-3 py-2 bg-red-500 text-white rounded-xl text-xs font-bold"
                      >
                        Kaldır
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveSlot(key)}
                        className="px-3 py-2 bg-sky-500 text-white rounded-xl text-xs font-bold"
                      >
                        Değiştir
                      </button>
                    </div>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => setActiveSlot(key)}
                    className="flex flex-col items-center gap-2 text-slate-600 hover:text-sky-700 transition-colors"
                  >
                    <Plus className="w-8 h-8" />
                    <span className="text-[9px] font-bold uppercase tracking-widest">Görsel Seç</span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Save */}
      <div className="flex justify-end">
        <button
          type="submit"
          disabled={isPending}
          className="flex items-center gap-3 px-8 py-4 bg-gray-900 text-white rounded-xl font-bold text-sm hover:bg-sky-700 transition-all disabled:opacity-50 uppercase tracking-widest"
        >
          {isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : saved ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
          {saved ? "Kaydedildi!" : "Kaydet"}
        </button>
      </div>

      {/* Media Modal */}
      {activeSlot && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm">
          <div className="bg-white w-full max-w-4xl max-h-[80vh] rounded-3xl overflow-hidden flex flex-col shadow-2xl">
            <div className="p-8 border-b-2 border-gray-50 flex justify-between items-center bg-gray-50/50">
              <div>
                <h3 className="text-xl font-black text-gray-900 uppercase tracking-tighter">Medya Kütüphanesi</h3>
                <p className="text-[10px] font-bold text-slate-600 uppercase tracking-widest mt-1">
                  {IMAGE_SLOTS.find(s => s.key === activeSlot)?.label} için görsel seçin
                </p>
              </div>
              <div className="flex items-center gap-3">
                <input type="file" ref={fileInputRef} onChange={handleUpload} className="hidden" accept="image/*" />
                <button type="button" onClick={() => fileInputRef.current?.click()} disabled={isUploading} className="px-4 py-2 bg-gray-900 text-white text-[10px] font-black tracking-widest hover:bg-sky-700 transition-all uppercase flex items-center gap-2 disabled:opacity-50">
                  {isUploading ? <Loader2 className="w-3 h-3 animate-spin" /> : <Upload className="w-3 h-3" />} YENİ YÜKLE
                </button>
                <button type="button" onClick={() => setActiveSlot(null)} className="p-3 hover:bg-gray-100 rounded-full transition-all">
                  <X className="w-6 h-6 text-gray-900" />
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto p-8">
              {imageMedia.length === 0 ? (
                <div className="text-center py-20 text-slate-500 italic">
                  Kütüphane boş. Önce medya kütüphanesinden görsel yükleyin.
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {imageMedia.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setImages(prev => ({ ...prev, [activeSlot]: item.url }));
                        setActiveSlot(null);
                      }}
                      className={`relative aspect-square rounded-xl overflow-hidden border-2 transition-all ${
                        images[activeSlot] === item.url
                          ? "border-sky-500 ring-2 ring-sky-500"
                          : "border-gray-100 hover:border-sky-300"
                      }`}
                    >
                      <img src={item.url} alt={item.name} className="w-full h-full object-cover" />
                      {images[activeSlot] === item.url && (
                        <div className="absolute inset-0 bg-sky-500/20 flex items-center justify-center">
                          <Check className="w-8 h-8 text-sky-700" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </form>
  );
}
