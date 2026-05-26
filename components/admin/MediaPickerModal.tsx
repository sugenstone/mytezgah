"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Upload, X, Check, Search } from "lucide-react";

type MediaItem = {
  id: string;
  url: string;
  name: string;
  type: string;
  size: number;
};

type Props = {
  open: boolean;
  onClose: () => void;
  onSelect: (url: string) => void;
};

function formatSize(bytes: number) {
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function MediaPickerModal({ open, onClose, onSelect }: Props) {
  const [items, setItems] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [selected, setSelected] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);
  const fetched = useRef(false);

  useEffect(() => {
    if (!open) return;
    if (fetched.current) return;
    fetched.current = true;
    setLoading(true);
    fetch("/api/media")
      .then((r) => r.json())
      .then((data) => setItems(data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [open]);

  async function handleUpload(files: FileList | null) {
    if (!files || files.length === 0) return;
    setUploading(true);
    setUploadError("");
    try {
      for (const file of Array.from(files)) {
        const fd = new FormData();
        fd.append("file", file);
        const res = await fetch("/api/upload", { method: "POST", body: fd });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error ?? "Yükleme başarısız");
        setItems((prev) => [data, ...prev]);
      }
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : "Hata oluştu");
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  function handleConfirm() {
    if (!selected) return;
    onSelect(selected);
    onClose();
    setSelected(null);
  }

  function handleClose() {
    setSelected(null);
    onClose();
  }

  const filtered = search
    ? items.filter((i) => i.name.toLowerCase().includes(search.toLowerCase()))
    : items;

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={handleClose} />

      {/* Modal */}
      <div className="relative w-full max-w-4xl max-h-[90vh] flex flex-col bg-[#0f1117] border border-white/10 rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/5 shrink-0">
          <div>
            <h2 className="text-white font-semibold text-base">Medya Kütüphanesi</h2>
            <p className="text-gray-500 text-xs mt-0.5">{items.length} dosya</p>
          </div>
          <div className="flex items-center gap-3">
            {selected && (
              <button
                type="button"
                onClick={handleConfirm}
                className="flex items-center gap-1.5 px-4 py-2 bg-[var(--accent)] text-white text-sm rounded-lg hover:opacity-90 transition-opacity"
              >
                <Check size={14} />
                Seç
              </button>
            )}
            <button type="button" onClick={handleClose} className="p-2 text-gray-400 hover:text-white transition-colors">
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Toolbar */}
        <div className="flex items-center gap-3 px-6 py-3 border-b border-white/5 shrink-0">
          {/* Search */}
          <div className="relative flex-1 max-w-xs">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Ara…"
              className="w-full bg-white/5 border border-white/10 rounded-lg pl-8 pr-3 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[var(--accent)] transition-colors"
            />
          </div>

          {/* Upload */}
          <input
            ref={fileRef}
            type="file"
            multiple
            accept="image/*"
            className="hidden"
            onChange={(e) => handleUpload(e.target.files)}
          />
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            disabled={uploading}
            className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-gray-300 hover:bg-white/10 hover:text-white transition-colors disabled:opacity-50"
          >
            <Upload size={14} />
            {uploading ? "Yükleniyor…" : "Yükle"}
          </button>
        </div>

        {uploadError && (
          <p className="px-6 py-2 text-xs text-red-400 bg-red-500/10 border-b border-red-500/20">{uploadError}</p>
        )}

        {/* Grid */}
        <div className="flex-1 overflow-y-auto p-6">
          {loading ? (
            <div className="flex items-center justify-center h-48 text-gray-500 text-sm">
              Yükleniyor…
            </div>
          ) : filtered.length === 0 ? (
            <div
              className="flex flex-col items-center justify-center h-48 border-2 border-dashed border-white/10 rounded-xl cursor-pointer hover:border-[var(--accent)]/50 transition-colors"
              onClick={() => fileRef.current?.click()}
            >
              <Upload size={28} className="text-gray-600 mb-3" />
              <p className="text-gray-500 text-sm">{search ? "Sonuç bulunamadı" : "Henüz görsel yok. Yüklemek için tıkla."}</p>
            </div>
          ) : (
            <div
              className="grid gap-3"
              style={{ gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))" }}
            >
              {filtered.map((item) => {
                const isSelected = selected === item.url;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelected(isSelected ? null : item.url)}
                    className={`group relative overflow-hidden rounded-xl border-2 transition-all text-left ${
                      isSelected
                        ? "border-[var(--accent)] ring-2 ring-[var(--accent)]/30"
                        : "border-white/5 hover:border-white/20"
                    }`}
                  >
                    <div className="aspect-square relative bg-white/5">
                      <Image
                        src={item.url}
                        alt={item.name}
                        fill
                        className="object-cover"
                        sizes="160px"
                      />
                      {isSelected && (
                        <div className="absolute inset-0 bg-[var(--accent)]/20 flex items-center justify-center">
                          <div className="bg-[var(--accent)] rounded-full p-1">
                            <Check size={12} className="text-white" />
                          </div>
                        </div>
                      )}
                    </div>
                    <div className="px-2 py-1.5 bg-[#1a1d27]">
                      <p className="text-xs text-gray-400 truncate">{item.name}</p>
                      <p className="text-[10px] text-gray-600">{formatSize(item.size)}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        {selected && (
          <div className="px-6 py-3 border-t border-white/5 bg-[#1a1d27] shrink-0 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <div className="relative w-10 h-10 rounded-lg overflow-hidden shrink-0 bg-white/5">
                <Image src={selected} alt="Seçili" fill className="object-cover" sizes="40px" />
              </div>
              <p className="text-xs text-gray-400 truncate">{selected}</p>
            </div>
            <button
              type="button"
              onClick={handleConfirm}
              className="shrink-0 flex items-center gap-1.5 px-4 py-2 bg-[var(--accent)] text-white text-sm rounded-lg hover:opacity-90 transition-opacity"
            >
              <Check size={14} />
              Seç
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
