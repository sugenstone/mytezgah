"use client";

import { useState, useRef } from "react";
import { Media } from "@prisma/client";
import { X, Check, Image as ImageIcon, Upload, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";

interface MediaSelectorProps {
  allMedia: Media[];
  selectedIds: string[];
  onSelect: (ids: string[]) => void;
}

export default function MediaSelector({ allMedia, selectedIds, onSelect }: MediaSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [mediaItems, setMediaItems] = useState<Media[]>(allMedia);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const toggleSelect = (id: string) => {
    if (selectedIds.includes(id)) {
      onSelect(selectedIds.filter(i => i !== id));
    } else {
      onSelect([...selectedIds, id]);
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const result = await res.json();

      if (!res.ok || result.error) {
        alert(result.error || "Yükleme sırasında bir hata oluştu.");
      } else {
        if (result.media?.id) {
          setMediaItems(prev => [result.media, ...prev]);
          onSelect([...selectedIds, result.media.id]);
        }
        router.refresh();
      }
    } catch {
      alert("Yükleme sırasında bir hata oluştu.");
    } finally {
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
      setIsUploading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center border-b-2 border-gray-50 pb-4">
        <h3 className="text-[11px] font-black text-gray-900 uppercase tracking-[0.2em]">Ürün Görselleri</h3>
        <button 
          type="button"
          onClick={() => setIsOpen(true)}
          className="px-4 py-2 bg-gray-900 text-white rounded-lg text-[10px] font-black tracking-widest hover:bg-sky-700 transition-all uppercase flex items-center gap-2"
        >
          <ImageIcon className="w-3 h-3" /> GÖRSEL SEÇ
        </button>
      </div>

      {selectedIds.length === 0 ? (
        <div className="py-12 border-2 border-dashed border-gray-100 rounded-2xl flex flex-col items-center justify-center text-slate-500">
          <ImageIcon className="w-10 h-10 mb-2 opacity-20" />
          <p className="text-[10px] font-black uppercase tracking-widest">Görsel Seçilmedi</p>
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-4">
          {mediaItems.filter(m => selectedIds.includes(m.id)).map((item) => (
            <div key={item.id} className="relative aspect-square rounded-xl overflow-hidden border-2 border-gray-100 group">
              <img src={item.url} alt={item.name} className="w-full h-full object-cover" />
              <button 
                type="button"
                onClick={() => toggleSelect(item.id)}
                className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm">
          <div className="bg-white w-full max-w-4xl max-h-[80vh] rounded-3xl overflow-hidden flex flex-col shadow-2xl">
            <div className="p-8 border-b-2 border-gray-50 flex justify-between items-center bg-gray-50/50">
              <div>
                <h3 className="text-xl font-black text-gray-900 uppercase tracking-tighter">Medya Kütüphanesi</h3>
                <p className="text-[10px] font-bold text-slate-600 uppercase tracking-widest mt-1">Ürün için görselleri seçin veya yeni yükleyin</p>
              </div>
              <div className="flex items-center gap-4">
                <div>
                  <input 
                    type="file" 
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    className="hidden" 
                    accept="image/*"
                  />
                  <button 
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isUploading}
                    className="px-4 py-2 bg-gray-900 text-white rounded-lg text-[10px] font-black tracking-widest hover:bg-sky-700 transition-all uppercase flex items-center gap-2 disabled:opacity-50"
                  >
                    {isUploading ? <Loader2 className="w-3 h-3 animate-spin" /> : <Upload className="w-3 h-3" />} 
                    YENİ YÜKLE
                  </button>
                </div>
                <button 
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="p-3 hover:bg-gray-100 rounded-full transition-all"
                >
                  <X className="w-6 h-6 text-gray-900" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-8">
              {mediaItems.length === 0 ? (
                <div className="text-center py-20 text-slate-500 italic">Kütüphane boş. Önce medya kütüphanesinden dosya yükleyin.</div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-4">
                  {mediaItems.map((item) => {
                    const isSelected = selectedIds.includes(item.id);
                    return (
                      <div 
                        key={item.id} 
                        onClick={() => toggleSelect(item.id)}
                        className={`relative aspect-square rounded-xl overflow-hidden border-4 cursor-pointer transition-all ${isSelected ? 'border-sky-500 scale-95 shadow-inner' : 'border-gray-100 hover:border-gray-200'}`}
                      >
                        <img src={item.url} alt={item.alt || item.name} className="w-full h-full object-cover" />
                        <div className="absolute top-2 left-2 bg-black/60 px-2 py-0.5 rounded text-[8px] font-black text-white uppercase tracking-widest">
                          {item.alt ? "SEO OK" : "SEO YOK"}
                        </div>
                        {isSelected && (
                          <div className="absolute inset-0 bg-sky-500/20 flex items-center justify-center">
                            <div className="bg-sky-500 text-white p-1 rounded-full shadow-lg">
                              <Check className="w-4 h-4" />
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="p-8 border-t-2 border-gray-50 bg-gray-50/50 flex justify-end">
              <button 
                type="button"
                onClick={() => setIsOpen(false)}
                className="px-12 py-4 bg-gray-900 text-white rounded-xl font-black tracking-widest hover:bg-sky-700 transition-all text-xs uppercase shadow-xl"
              >
                SEÇİMİ TAMAMLA ({selectedIds.length})
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
