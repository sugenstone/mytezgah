"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { Upload, Copy, Trash2 } from "lucide-react";
import { deleteMedia } from "@/lib/actions/media";

type MediaItem = {
  id: string;
  url: string;
  name: string;
  type: string;
  size: number;
};

type Props = { initialItems: MediaItem[] };

function formatSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function MediaManager({ initialItems }: Props) {
  const [items, setItems] = useState<MediaItem[]>(initialItems);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [copied, setCopied] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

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
      setUploadError(err instanceof Error ? err.message : "Hata");
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Bu medyayı silmek istediğinizden emin misiniz?")) return;
    await deleteMedia(id);
    setItems((prev) => prev.filter((i) => i.id !== id));
  }

  async function handleCopy(url: string) {
    await navigator.clipboard.writeText(url);
    setCopied(url);
    setTimeout(() => setCopied(null), 2000);
  }

  return (
    <div className="space-y-6">
      {/* Upload zone */}
      <div
        className="border-2 border-dashed border-white/10 rounded-xl p-8 text-center hover:border-[var(--accent)]/50 transition-colors cursor-pointer"
        onClick={() => fileRef.current?.click()}
        onDrop={(e) => { e.preventDefault(); handleUpload(e.dataTransfer.files); }}
        onDragOver={(e) => e.preventDefault()}
      >
        <input
          ref={fileRef}
          type="file"
          multiple
          accept="image/*"
          className="hidden"
          onChange={(e) => handleUpload(e.target.files)}
        />
        <Upload size={32} className="mx-auto mb-3 text-gray-500" />
        <p className="text-gray-400 text-sm">Görselleri sürükle veya tıkla</p>
        <p className="text-gray-600 text-xs mt-1">PNG, JPG, WebP — maks. 10 MB</p>
        {uploading && <p className="text-[var(--accent)] text-sm mt-3">Yükleniyor…</p>}
        {uploadError && <p className="text-red-400 text-sm mt-3">{uploadError}</p>}
      </div>

      {/* Grid */}
      {items.length === 0 ? (
        <p className="text-center text-gray-500 text-sm py-8">Henüz medya yüklenmedi.</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {items.map((item) => (
            <div key={item.id} className="group relative bg-[#1a1d27] border border-white/5 rounded-xl overflow-hidden">
              <div className="aspect-square relative">
                <Image src={item.url} alt={item.name} fill className="object-cover" sizes="200px" />
              </div>
              <div className="p-2">
                <p className="text-xs text-gray-400 truncate">{item.name}</p>
                <p className="text-xs text-gray-600">{formatSize(item.size)}</p>
              </div>
              {/* Hover actions */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                <button
                  onClick={() => handleCopy(item.url)}
                  className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors"
                  title="URL kopyala"
                >
                  <Copy size={14} className={copied === item.url ? "text-green-400" : "text-white"} />
                </button>
                <button
                  onClick={() => handleDelete(item.id)}
                  className="p-2 bg-red-500/20 rounded-lg hover:bg-red-500/40 transition-colors"
                  title="Sil"
                >
                  <Trash2 size={14} className="text-red-400" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
