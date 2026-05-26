"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { Plus, Loader2, Upload } from "lucide-react";

export default function MediaUploadButton() {
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);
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
        router.refresh();
      }
    } catch {
      alert("Yükleme sırasında bir hata oluştu.");
    }

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    setLoading(false);
  };

  return (
    <div>
      <input 
        type="file" 
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden" 
        accept="image/*"
      />
      <button 
        onClick={() => fileInputRef.current?.click()}
        disabled={loading}
        className="px-8 py-4 bg-gray-900 text-white rounded-xl font-black tracking-widest hover:bg-sky-700 transition-all flex items-center gap-3 shadow-2xl disabled:opacity-50 text-xs uppercase"
      >
        {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Upload className="w-5 h-5" />}
        DOSYA YÜKLE
      </button>
    </div>
  );
}
