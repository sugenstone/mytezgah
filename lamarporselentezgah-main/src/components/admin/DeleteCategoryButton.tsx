"use client";

import { useState } from "react";
import { Trash2, Loader2 } from "lucide-react";
import { deleteCategory } from "@/lib/actions/category";

export default function DeleteCategoryButton({ id }: { id: string }) {
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    if (!confirm("Bu kategoriyi silmek istediğinizden emin misiniz?")) return;

    setLoading(true);
    const result = await deleteCategory(id);

    if (result?.error) {
      alert(result.error);
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleDelete}
      disabled={loading}
      className="p-3 bg-white border-2 border-gray-100 hover:border-red-500 hover:text-red-600 text-gray-900 rounded-xl transition-all shadow-sm disabled:opacity-50"
      title="Sil"
    >
      {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Trash2 className="w-5 h-5" />}
    </button>
  );
}
