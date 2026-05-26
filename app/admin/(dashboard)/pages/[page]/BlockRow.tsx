"use client";

import { useTransition } from "react";
import { togglePageBlockVisibility, deletePageBlock, reorderPageBlocks, removeBlockFromPage } from "@/lib/actions/blocks";
import { PageBlock, PAGES } from "@/lib/blocks";

interface Props {
  block: PageBlock & { typelabel: string };
  allIds: string[];
  isFirst: boolean;
  isLast: boolean;
  page: string;
}

export default function BlockRow({ block, allIds, isFirst, isLast, page }: Props) {
  const [pending, startTransition] = useTransition();

  function move(dir: "up" | "down") {
    const idx = allIds.indexOf(block.id);
    const newIds = [...allIds];
    const swap = dir === "up" ? idx - 1 : idx + 1;
    [newIds[idx], newIds[swap]] = [newIds[swap], newIds[idx]];
    startTransition(() => { void reorderPageBlocks(page, newIds); });
  }

  const otherPages = block.pages.filter((p) => p !== page);

  return (
    <div className={`flex items-center gap-3 bg-white/5 border border-white/10 rounded-lg px-4 py-3 ${pending ? "opacity-50" : ""}`}>
      {/* Sıra butonları */}
      <div className="flex flex-col gap-0.5">
        <button
          disabled={isFirst || pending}
          onClick={() => move("up")}
          className="text-gray-400 hover:text-white disabled:opacity-20 transition-colors text-xs leading-none px-1"
          title="Yukarı taşı"
        >
          ▲
        </button>
        <button
          disabled={isLast || pending}
          onClick={() => move("down")}
          className="text-gray-400 hover:text-white disabled:opacity-20 transition-colors text-xs leading-none px-1"
          title="Aşağı taşı"
        >
          ▼
        </button>
      </div>

      {/* Bilgi */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-white">{block.typelabel}</p>
        <div className="flex items-center gap-1.5 mt-0.5 flex-wrap">
          {otherPages.length > 0 && (
            <>
              <span className="text-xs text-gray-600">ayrıca:</span>
              {otherPages.map((p) => (
                <span key={p} className="text-xs bg-indigo-500/15 text-indigo-400 border border-indigo-500/25 rounded px-1.5 py-0.5">
                  {PAGES.find((pg) => pg.key === p)?.label ?? p}
                </span>
              ))}
            </>
          )}
        </div>
      </div>

      {/* Görünürlük */}
      <button
        disabled={pending}
        onClick={() => startTransition(() => { void togglePageBlockVisibility(block.id); })}
        className={`text-xs px-2 py-1 rounded border transition-colors ${
          block.visible
            ? "border-green-500/40 text-green-400 hover:bg-green-500/10"
            : "border-white/10 text-gray-500 hover:bg-white/5"
        }`}
        title={block.visible ? "Gizle" : "Göster"}
      >
        {block.visible ? "Görünür" : "Gizli"}
      </button>

      {/* Düzenle */}
      <a
        href={`/admin/pages/${page}/${block.id}`}
        className="text-xs px-3 py-1.5 rounded border border-white/10 text-gray-300 hover:bg-white/10 transition-colors"
      >
        Düzenle
      </a>

      {/* Sil / Kaldır */}
      {block.pages.length > 1 ? (
        <button
          disabled={pending}
          onClick={() => {
            if (!confirm(`"${block.typelabel}" bloğunu yalnızca bu sayfadan kaldırmak istediğinizden emin misiniz? Diğer sayfalarda kalmaya devam edecek.`)) return;
            startTransition(() => { void removeBlockFromPage(block.id, page); });
          }}
          className="text-xs px-2 py-1.5 rounded border border-orange-500/30 text-orange-400 hover:bg-orange-500/10 transition-colors"
          title="Yalnızca bu sayfadan kaldır"
        >
          Kaldır
        </button>
      ) : (
        <button
          disabled={pending}
          onClick={() => {
            if (!confirm("Bu bloğu tamamen silmek istediğinizden emin misiniz?")) return;
            startTransition(() => { void deletePageBlock(block.id); });
          }}
          className="text-xs px-2 py-1.5 rounded border border-red-500/30 text-red-400 hover:bg-red-500/10 transition-colors"
        >
          Sil
        </button>
      )}
    </div>
  );
}
