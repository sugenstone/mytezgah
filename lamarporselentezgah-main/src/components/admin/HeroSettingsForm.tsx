"use client";

import { useState, useTransition, useRef } from "react";
import { Media } from "@prisma/client";
import { Image as ImageIcon, X, Check, Save, Loader2, Upload } from "lucide-react";
import { saveSettings } from "@/lib/actions/settings";

interface HeroSettingsFormProps {
  allMedia: Media[];
  settings: Record<string, string>;
}

export default function HeroSettingsForm({ allMedia, settings }: HeroSettingsFormProps) {
  const [isPending, startTransition] = useTransition();
  const [saved, setSaved] = useState(false);
  const [mediaModalOpen, setMediaModalOpen] = useState(false);
  const [heroImage, setHeroImage] = useState(settings["hero_image"] || "");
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

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    formData.set("hero_image", heroImage);

    startTransition(async () => {
      await saveSettings(formData);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Hero Image */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden">
        <div className="p-8 border-b border-gray-50 flex items-center gap-4 bg-gray-50/50">
          <ImageIcon className="w-6 h-6 text-sky-700" />
          <h3 className="font-bold text-gray-900 uppercase tracking-widest text-xs">Hero Arka Plan Görseli</h3>
        </div>
        <div className="p-8">
          <div className="relative aspect-video w-full overflow-hidden rounded-2xl border-2 border-dashed border-gray-200 bg-gray-50 flex items-center justify-center mb-6">
            {heroImage ? (
              <>
                <img src={heroImage} alt="Hero" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                  <button
                    type="button"
                    onClick={() => setHeroImage("")}
                    className="px-4 py-2 bg-red-500 text-white rounded-xl text-xs font-bold mr-2"
                  >
                    Kaldır
                  </button>
                  <button
                    type="button"
                    onClick={() => setMediaModalOpen(true)}
                    className="px-4 py-2 bg-sky-500 text-white rounded-xl text-xs font-bold"
                  >
                    Değiştir
                  </button>
                </div>
              </>
            ) : (
              <div className="text-center">
                <ImageIcon className="w-12 h-12 text-gray-200 mx-auto mb-4" />
                <p className="text-xs font-bold text-slate-600 uppercase tracking-widest mb-4">Görsel Seçilmedi</p>
                <button
                  type="button"
                  onClick={() => setMediaModalOpen(true)}
                  className="px-6 py-3 bg-gray-900 text-white rounded-xl text-xs font-bold hover:bg-sky-700 transition-all uppercase"
                >
                  Medyadan Seç
                </button>
              </div>
            )}
          </div>
          {heroImage && (
            <button
              type="button"
              onClick={() => setMediaModalOpen(true)}
              className="px-6 py-3 bg-gray-900 text-white rounded-xl text-xs font-bold hover:bg-sky-700 transition-all uppercase flex items-center gap-2"
            >
              <ImageIcon className="w-4 h-4" /> Görseli Değiştir
            </button>
          )}
        </div>
      </div>

      {/* Hero Texts */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden">
        <div className="p-8 border-b border-gray-50 bg-gray-50/50">
          <h3 className="font-bold text-gray-900 uppercase tracking-widest text-xs">Hero Metinleri</h3>
        </div>
        <div className="p-8 space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">Üst Başlık (Küçük metin)</label>
            <input
              name="hero_small_title"
              type="text"
              defaultValue={settings["hero_small_title"] || "LAMAR PORSELEN YÜZEYLER"}
              className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-sky-500 outline-none transition-all font-medium text-gray-900"
              placeholder="LAMAR PORSELEN YÜZEYLER"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-gray-600 uppercase tracking-widest">Ana Başlık (İnce)</label>
              <input
                name="hero_main_title"
                type="text"
                defaultValue={settings["hero_main_title"] || "ZAMANSIZ"}
                className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-sky-500 outline-none transition-all font-medium text-gray-900"
                placeholder="ZAMANSIZ"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-gray-600 uppercase tracking-widest">Ana Başlık (Kalın/İtalik)</label>
              <input
                name="hero_bold_title"
                type="text"
                defaultValue={settings["hero_bold_title"] || "MÜKEMMELİYET."}
                className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-sky-500 outline-none transition-all font-medium text-gray-900"
                placeholder="MÜKEMMELİYET."
              />
            </div>
          </div>
        </div>
      </div>

      {/* Hero Button */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden">
        <div className="p-8 border-b border-gray-50 bg-gray-50/50">
          <h3 className="font-bold text-gray-900 uppercase tracking-widest text-xs">Hero Butonu</h3>
        </div>
        <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-gray-600 uppercase tracking-widest">Buton Metni</label>
            <input
              name="hero_button_text"
              type="text"
              defaultValue={settings["hero_button_text"] || "KOLEKSİYONU KEŞFET"}
              className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-sky-500 outline-none transition-all font-medium text-gray-900"
              placeholder="KOLEKSİYONU KEŞFET"
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-gray-600 uppercase tracking-widest">Buton Linki (URL)</label>
            <input
              name="hero_button_url"
              type="text"
              defaultValue={settings["hero_button_url"] || "/urunler"}
              className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-sky-500 outline-none transition-all font-medium text-gray-900"
              placeholder="/urunler"
            />
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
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

      {/* Media Modal */}
      {mediaModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm">
          <div className="bg-white w-full max-w-4xl max-h-[80vh] rounded-3xl overflow-hidden flex flex-col shadow-2xl">
            <div className="p-8 border-b-2 border-gray-50 flex justify-between items-center bg-gray-50/50">
              <div>
                <h3 className="text-xl font-black text-gray-900 uppercase tracking-tighter">Medya Kütüphanesi</h3>
                <p className="text-[10px] font-bold text-slate-600 uppercase tracking-widest mt-1">Hero arka plan görseli seçin</p>
              </div>
              <div className="flex items-center gap-3">
                <input type="file" ref={fileInputRef} onChange={handleUpload} className="hidden" accept="image/*" />
                <button type="button" onClick={() => fileInputRef.current?.click()} disabled={isUploading} className="px-4 py-2 bg-gray-900 text-white text-[10px] font-black tracking-widest hover:bg-sky-700 transition-all uppercase flex items-center gap-2 disabled:opacity-50">
                  {isUploading ? <Loader2 className="w-3 h-3 animate-spin" /> : <Upload className="w-3 h-3" />} YENİ YÜKLE
                </button>
                <button type="button" onClick={() => setMediaModalOpen(false)} className="p-3 hover:bg-gray-100 rounded-full transition-all">
                  <X className="w-6 h-6 text-gray-900" />
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto p-8">
              {mediaItems.filter(m => m.type.startsWith("image/")).length === 0 ? (
                <div className="text-center py-20 text-slate-500 italic">Kütüphane boş. Önce medya kütüphanesinden görsel yükleyin.</div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {mediaItems.filter(m => m.type.startsWith("image/")).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setHeroImage(item.url);
                        setMediaModalOpen(false);
                      }}
                      className={`relative aspect-square rounded-xl overflow-hidden border-2 transition-all group ${
                        heroImage === item.url ? "border-sky-500 ring-2 ring-sky-500" : "border-gray-100 hover:border-sky-300"
                      }`}
                    >
                      <img src={item.url} alt={item.name} className="w-full h-full object-cover" />
                      {heroImage === item.url && (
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
