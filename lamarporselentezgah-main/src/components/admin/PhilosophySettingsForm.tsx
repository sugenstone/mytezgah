"use client";

import { useState, useTransition, useRef } from "react";
import { Save, Loader2, Check, Image as ImageIcon, X, Upload } from "lucide-react";
import { Media } from "@prisma/client";
import { saveSettings } from "@/lib/actions/settings";

interface PhilosophySettingsFormProps {
  settings: Record<string, string>;
  allMedia: Media[];
}

export default function PhilosophySettingsForm({ settings, allMedia }: PhilosophySettingsFormProps) {
  const [isPending, startTransition] = useTransition();
  const [saved, setSaved] = useState(false);
  const [philosophyImage, setPhilosophyImage] = useState(settings["philosophy_image"] || "");
  const [mediaModalOpen, setMediaModalOpen] = useState(false);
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
    formData.set("philosophy_image", philosophyImage);

    startTransition(async () => {
      await saveSettings(formData);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Image */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden">
        <div className="p-8 border-b border-gray-50 flex items-center gap-4 bg-gray-50/50">
          <ImageIcon className="w-5 h-5 text-sky-700" />
          <h3 className="font-bold text-gray-900 uppercase tracking-widest text-xs">Felsefe Görseli</h3>
        </div>
        <div className="p-8">
          <div className="relative aspect-square max-w-xs overflow-hidden rounded-2xl border-2 border-dashed border-gray-200 bg-gray-50 flex items-center justify-center mb-6">
            {philosophyImage ? (
              <>
                <img src={philosophyImage} alt="Felsefe" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity gap-2">
                  <button type="button" onClick={() => setPhilosophyImage("")} className="px-4 py-2 bg-red-500 text-white rounded-xl text-xs font-bold">Kaldır</button>
                  <button type="button" onClick={() => setMediaModalOpen(true)} className="px-4 py-2 bg-sky-500 text-white rounded-xl text-xs font-bold">Değiştir</button>
                </div>
              </>
            ) : (
              <div className="text-center">
                <ImageIcon className="w-12 h-12 text-gray-200 mx-auto mb-4" />
                <p className="text-xs font-bold text-slate-600 uppercase tracking-widest mb-4">Görsel Seçilmedi</p>
                <button type="button" onClick={() => setMediaModalOpen(true)} className="px-6 py-3 bg-gray-900 text-white rounded-xl text-xs font-bold hover:bg-sky-700 transition-all uppercase">Medyadan Seç</button>
              </div>
            )}
          </div>
          {philosophyImage && (
            <button type="button" onClick={() => setMediaModalOpen(true)} className="px-6 py-3 bg-gray-900 text-white rounded-xl text-xs font-bold hover:bg-sky-700 transition-all uppercase flex items-center gap-2">
              <ImageIcon className="w-4 h-4" /> Görseli Değiştir
            </button>
          )}
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden">
        <div className="p-8 space-y-6">
          {/* Titles */}
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-gray-600 uppercase tracking-widest">Üst Etiket (Küçük metin)</label>
            <input
              name="philosophy_label"
              type="text"
              defaultValue={settings["philosophy_label"] || "FELSEFEMİZ"}
              className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-sky-500 outline-none transition-all font-medium text-gray-900"
              placeholder="FELSEFEMİZ"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-gray-600 uppercase tracking-widest">Başlık (İnce yazı)</label>
              <input
                name="philosophy_title"
                type="text"
                defaultValue={settings["philosophy_title"] || "Doğanın Gücü,"}
                className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-sky-500 outline-none transition-all font-medium text-gray-900"
                placeholder="Doğanın Gücü,"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-gray-600 uppercase tracking-widest">Başlık (Kalın yazı)</label>
              <input
                name="philosophy_bold_title"
                type="text"
                defaultValue={settings["philosophy_bold_title"] || "Teknolojinin Zekası."}
                className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-sky-500 outline-none transition-all font-medium text-gray-900"
                placeholder="Teknolojinin Zekası."
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold text-gray-600 uppercase tracking-widest">Açıklama Metni</label>
            <textarea
              name="philosophy_desc"
              rows={3}
              defaultValue={settings["philosophy_desc"] || "Lamar porselen yüzeyler, dünyanın en saf minerallerinin yüksek basınç ve sıcaklık altında yeniden form bulmasıyla oluşur. Ne bıçak izi bırakır, ne de sıcak bir tencerenin ateşinden korkar."}
              className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-sky-500 outline-none transition-all font-medium text-gray-900 resize-none"
              placeholder="Açıklama metni..."
            />
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4 p-6 bg-gray-50 rounded-2xl border border-gray-100">
              <p className="text-[10px] font-bold text-gray-600 uppercase tracking-widest">1. İstatistik</p>
              <div className="space-y-2">
                <label className="text-[10px] text-slate-700 uppercase tracking-widest">Değer</label>
                <input
                  name="philosophy_stat1_value"
                  type="text"
                  defaultValue={settings["philosophy_stat1_value"] || "1200°C"}
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-sky-500 outline-none transition-all font-black text-lg text-gray-900"
                  placeholder="1200°C"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] text-slate-700 uppercase tracking-widest">Etiket</label>
                <input
                  name="philosophy_stat1_label"
                  type="text"
                  defaultValue={settings["philosophy_stat1_label"] || "Isı Direnci"}
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-sky-500 outline-none transition-all font-medium text-gray-900"
                  placeholder="Isı Direnci"
                />
              </div>
            </div>

            <div className="space-y-4 p-6 bg-gray-50 rounded-2xl border border-gray-100">
              <p className="text-[10px] font-bold text-gray-600 uppercase tracking-widest">2. İstatistik</p>
              <div className="space-y-2">
                <label className="text-[10px] text-slate-700 uppercase tracking-widest">Değer</label>
                <input
                  name="philosophy_stat2_value"
                  type="text"
                  defaultValue={settings["philosophy_stat2_value"] || "%0.02"}
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-sky-500 outline-none transition-all font-black text-lg text-gray-900"
                  placeholder="%0.02"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] text-slate-700 uppercase tracking-widest">Etiket</label>
                <input
                  name="philosophy_stat2_label"
                  type="text"
                  defaultValue={settings["philosophy_stat2_label"] || "Su Emme Oranı"}
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-sky-500 outline-none transition-all font-medium text-gray-900"
                  placeholder="Su Emme Oranı"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="px-8 py-6 bg-gray-50 border-t border-gray-100 flex justify-end">
          <button
            type="submit"
            disabled={isPending}
            className="flex items-center gap-3 px-8 py-4 bg-gray-900 text-white rounded-xl font-bold text-sm hover:bg-sky-700 transition-all disabled:opacity-50 uppercase tracking-widest"
          >
            {isPending ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : saved ? (
              <Check className="w-4 h-4" />
            ) : (
              <Save className="w-4 h-4" />
            )}
            {saved ? "Kaydedildi!" : "Kaydet"}
          </button>
        </div>
      </div>

      {/* Media Modal */}
      {mediaModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm">
          <div className="bg-white w-full max-w-4xl max-h-[80vh] rounded-3xl overflow-hidden flex flex-col shadow-2xl">
            <div className="p-8 border-b-2 border-gray-50 flex justify-between items-center bg-gray-50/50">
              <div>
                <h3 className="text-xl font-black text-gray-900 uppercase tracking-tighter">Medya Kütüphanesi</h3>
                <p className="text-[10px] font-bold text-slate-600 uppercase tracking-widest mt-1">Felsefemiz görseli seçin</p>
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
                      onClick={() => { setPhilosophyImage(item.url); setMediaModalOpen(false); }}
                      className={`relative aspect-square rounded-xl overflow-hidden border-2 transition-all group ${
                        philosophyImage === item.url ? "border-sky-500 ring-2 ring-sky-500" : "border-gray-100 hover:border-sky-300"
                      }`}
                    >
                      <img src={item.url} alt={item.name} className="w-full h-full object-cover" />
                      {philosophyImage === item.url && (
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
