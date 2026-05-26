"use client";

import { useState } from "react";
import { Media } from "@prisma/client";
import { updateMedia } from "@/lib/actions/media";
import { X, Save, Loader2, Info } from "lucide-react";

interface MediaEditModalProps {
  media: Media;
  onClose: () => void;
}

export default function MediaEditModal({ media, onClose }: MediaEditModalProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (formData: FormData) => {
    setLoading(true);
    setError(null);
    const result = await updateMedia(media.id, formData);
    if (result.error) {
      setError(result.error);
      setLoading(false);
    } else {
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/80 backdrop-blur-md">
      <div className="bg-white w-full max-w-2xl rounded-3xl overflow-hidden flex flex-col shadow-2xl border-2 border-gray-100">
        <div className="p-8 border-b-2 border-gray-50 flex justify-between items-center bg-gray-50/50">
          <div>
            <h3 className="text-xl font-black text-gray-900 uppercase tracking-tighter flex items-center gap-3">
              <Info className="w-6 h-6 text-sky-700" /> SEO AYARLARI
            </h3>
            <p className="text-[10px] font-bold text-slate-600 uppercase tracking-widest mt-1">Görsel detaylarını düzenle</p>
          </div>
          <button onClick={onClose} className="p-3 hover:bg-gray-100 rounded-full transition-all">
            <X className="w-6 h-6 text-gray-900" />
          </button>
        </div>

        <form action={handleSubmit} className="p-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="aspect-square rounded-2xl overflow-hidden border-2 border-gray-100 bg-gray-50">
              <img src={media.url} alt={media.name} className="w-full h-full object-contain" />
            </div>
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[11px] font-black text-gray-900 uppercase tracking-widest">Görsel Adı (Alt Text)</label>
                <input 
                  name="alt"
                  type="text" 
                  defaultValue={media.alt || ""}
                  required
                  className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-sky-500/20 focus:border-sky-500 outline-none transition-all font-bold text-gray-900"
                  placeholder="SEO Alt Metni"
                />
                <p className="text-[9px] text-slate-600 font-bold leading-tight italic">Arama motorları ve görme engelli kullanıcılar için önemlidir.</p>
              </div>

              <div className="space-y-2">
                <label className="text-[11px] font-black text-gray-900 uppercase tracking-widest">Görsel Başlığı (Title)</label>
                <input 
                  name="title"
                  type="text" 
                  defaultValue={media.title || ""}
                  className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-sky-500/20 focus:border-sky-500 outline-none transition-all font-bold text-gray-900"
                  placeholder="Görsel Başlığı"
                />
              </div>
            </div>
          </div>

          {error && (
            <div className="p-4 bg-red-50 border-2 border-red-200 text-red-600 rounded-xl text-[10px] font-black uppercase">
              {error}
            </div>
          )}

          <div className="pt-4 border-t-2 border-gray-50 flex justify-end gap-4">
            <button 
              type="button"
              onClick={onClose}
              className="px-8 py-4 bg-white text-gray-900 border-2 border-gray-200 rounded-xl font-black tracking-widest hover:bg-gray-50 transition-all text-[10px] uppercase"
            >
              VAZGEÇ
            </button>
            <button 
              type="submit"
              disabled={loading}
              className="px-12 py-4 bg-gray-900 text-white rounded-xl font-black tracking-widest hover:bg-sky-700 transition-all flex items-center gap-3 shadow-xl disabled:opacity-50 text-[10px] uppercase"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              AYARLARI KAYDET
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
