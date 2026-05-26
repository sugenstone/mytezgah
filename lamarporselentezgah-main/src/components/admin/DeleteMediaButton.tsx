"use client";

import { useState } from "react";
import { deleteMedia } from "@/lib/actions/media";
import { Trash2, Loader2 } from "lucide-react";

export default function DeleteMediaButton({ id }: { id: string }) {
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    if (!confirm("Bu dosyayı kalıcı olarak silmek istediğinizden emin misiniz?")) return;

    setLoading(true);
    const result = await deleteMedia(id);
    if (result.error) {
      alert(result.error);
    }
    setLoading(false);
  };

  return (
    <button 
      onClick={handleDelete}
      disabled={loading}
      className="text-red-400 text-[10px] mt-1 hover:text-red-300 flex items-center gap-1 font-bold uppercase tracking-tighter disabled:opacity-50"
    >
      {loading ? <Loader2 className="w-3 h-3 animate-spin" /> : <Trash2 className="w-3 h-3" />} Sil
    </button>
  );
}
