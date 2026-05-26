"use client";

import { useState } from "react";
import Image from "next/image";
import { ImageIcon, X } from "lucide-react";
import MediaPickerModal from "@/components/admin/MediaPickerModal";

type Props = {
  name: string;
  label: string;
  value?: string | null;
  hint?: string;
};

export default function ImageField({ name, label, value: initialValue, hint }: Props) {
  const [value, setValue] = useState(initialValue ?? "");
  const [open, setOpen] = useState(false);

  return (
    <>
      <div>
        <label className="block text-xs font-medium text-gray-400 mb-1.5">{label}</label>

        <div className="flex gap-3 items-start">
          {/* Preview */}
          {value ? (
            <div className="relative w-20 h-20 rounded-lg overflow-hidden shrink-0 bg-white/5 border border-white/10">
              <Image src={value} alt={label} fill className="object-cover" sizes="80px" />
            </div>
          ) : (
            <div className="flex items-center justify-center w-20 h-20 rounded-lg bg-white/5 border border-white/10 shrink-0 text-gray-600">
              <ImageIcon size={24} />
            </div>
          )}

          <div className="flex-1 space-y-2">
            {/* Hidden input for form submission */}
            <input type="hidden" name={name} value={value} />

            {/* URL text input (editable) */}
            <input
              type="text"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="Medyadan seçin veya URL girin…"
              className="w-full bg-[#0f1117] border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-[var(--accent)] transition-colors"
            />

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs bg-white/5 border border-white/10 rounded-lg text-gray-300 hover:bg-white/10 hover:text-white transition-colors"
              >
                <ImageIcon size={12} />
                Medyadan Seç
              </button>
              {value && (
                <button
                  type="button"
                  onClick={() => setValue("")}
                  className="flex items-center gap-1 px-2 py-1.5 text-xs text-gray-500 hover:text-red-400 transition-colors"
                >
                  <X size={12} />
                  Temizle
                </button>
              )}
            </div>
          </div>
        </div>

        {hint && <p className="text-xs text-gray-600 mt-1.5">{hint}</p>}
      </div>

      <MediaPickerModal
        open={open}
        onClose={() => setOpen(false)}
        onSelect={(url) => setValue(url)}
      />
    </>
  );
}
