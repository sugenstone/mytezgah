"use client";

import { useState } from "react";
import { Trash2 } from "lucide-react";

type Props = {
  id: string;
  action: (id: string) => Promise<{ success?: boolean; error?: string }>;
  label?: string;
};

export default function DeleteButton({ id, action, label = "Sil" }: Props) {
  const [confirming, setConfirming] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleDelete() {
    setLoading(true);
    await action(id);
    setLoading(false);
    setConfirming(false);
  }

  if (confirming) {
    return (
      <div className="flex items-center gap-1.5">
        <span className="text-xs text-gray-400">Emin misin?</span>
        <button
          onClick={handleDelete}
          disabled={loading}
          className="text-xs text-red-400 hover:text-red-300 disabled:opacity-50"
        >
          {loading ? "…" : "Evet"}
        </button>
        <button
          onClick={() => setConfirming(false)}
          className="text-xs text-gray-500 hover:text-gray-300"
        >
          İptal
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={() => setConfirming(true)}
      className="flex items-center gap-1 text-xs text-gray-500 hover:text-red-400 transition-colors"
    >
      <Trash2 size={12} />
      {label}
    </button>
  );
}
