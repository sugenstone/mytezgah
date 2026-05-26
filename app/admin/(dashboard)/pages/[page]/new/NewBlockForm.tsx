"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { BlockType, BLOCK_LABELS, BLOCK_DEFAULTS, BlockData, PAGES } from "@/lib/blocks";
import { createPageBlock } from "@/lib/actions/blocks";

const BLOCK_TYPES: BlockType[] = ["hero", "page_intro", "content_image", "grid", "stats", "process", "contact", "about_us", "map", "cta", "brand_marquee"];

interface Props {
  page: string;
}

export default function NewBlockForm({ page }: Props) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [type, setType] = useState<BlockType>("page_intro");
  const [json, setJson] = useState(() => JSON.stringify(BLOCK_DEFAULTS["page_intro"], null, 2));
  const [error, setError] = useState("");
  const [selectedPages, setSelectedPages] = useState<string[]>([page]);

  function handleTypeChange(t: BlockType) {
    setType(t);
    setJson(JSON.stringify(BLOCK_DEFAULTS[t], null, 2));
    setError("");
  }

  function togglePage(key: string) {
    if (key === page) return; // current page always stays
    setSelectedPages((prev) =>
      prev.includes(key) ? prev.filter((p) => p !== key) : [...prev, key]
    );
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    let data: BlockData;
    try {
      data = JSON.parse(json) as BlockData;
    } catch {
      setError("Geçersiz JSON. Lütfen düzeltin.");
      return;
    }
    setError("");
    startTransition(async () => {
      await createPageBlock(selectedPages, type, data);
      router.push(`/admin/pages/${page}`);
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">Blok türü</label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {BLOCK_TYPES.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => handleTypeChange(t)}
              className={`text-sm px-3 py-2 rounded-lg border transition-colors text-left ${
                type === t
                  ? "border-indigo-500 bg-indigo-500/20 text-white"
                  : "border-white/10 text-gray-400 hover:border-white/30 hover:text-white"
              }`}
            >
              {BLOCK_LABELS[t]}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">Sayfalar</label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {PAGES.map((pg) => {
            const checked = selectedPages.includes(pg.key);
            const locked = pg.key === page;
            return (
              <label
                key={pg.key}
                className={`flex items-center gap-2.5 rounded-lg border px-3 py-2 transition-colors ${
                  locked ? "opacity-70 cursor-not-allowed" : "cursor-pointer"
                } ${checked ? "border-indigo-500 bg-indigo-500/15 text-white" : "border-white/10 text-gray-400 hover:border-white/25"}`}
              >
                <input
                  type="checkbox"
                  className="sr-only"
                  checked={checked}
                  disabled={locked}
                  onChange={() => togglePage(pg.key)}
                />
                <span className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${checked ? "bg-indigo-500 border-indigo-500" : "border-white/30"}`}>
                  {checked && <svg viewBox="0 0 12 12" className="w-2.5 h-2.5 fill-white"><path d="M1 6l4 4 6-7" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round"/></svg>}
                </span>
                <span className="text-sm">{pg.label}{locked && " (bu sayfa)"}</span>
              </label>
            );
          })}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">İçerik (JSON)</label>
        <textarea
          rows={20}
          value={json}
          onChange={(e) => { setJson(e.target.value); setError(""); }}
          className="w-full font-mono text-sm bg-black/30 border border-white/10 rounded-lg p-4 text-gray-100 focus:outline-none focus:border-indigo-500 resize-y"
          spellCheck={false}
        />
        {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
      </div>

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={pending}
          className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-sm font-medium px-5 py-2 rounded-lg transition-colors"
        >
          {pending ? "Kaydediliyor…" : "Bloğu ekle"}
        </button>
        <a
          href={`/admin/pages/${page}`}
          className="text-sm text-gray-400 hover:text-white px-4 py-2 rounded-lg border border-white/10 hover:border-white/30 transition-colors"
        >
          İptal
        </a>
      </div>
    </form>
  );
}
