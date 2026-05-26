import Link from "next/link";
import { PAGES } from "@/lib/blocks";
import { getPageBlocks } from "@/lib/actions/blocks";

export default async function PagesIndexPage() {
  const pageCounts = await Promise.all(
    PAGES.map(async ({ key }) => {
      const blocks = await getPageBlocks(key);
      return { key, count: blocks.length };
    }),
  );
  const countMap = Object.fromEntries(pageCounts.map(({ key, count }) => [key, count]));

  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-semibold text-white mb-1">Sayfa İçerikleri</h1>
      <p className="text-sm text-gray-400 mb-8">Her sayfa için içerik bloklarını yönetin.</p>

      <div className="space-y-2">
        {PAGES.map(({ key, label }) => (
          <Link
            key={key}
            href={`/admin/pages/${key}`}
            className="flex items-center justify-between bg-white/5 border border-white/10 rounded-lg px-5 py-4 hover:bg-white/10 transition-colors group"
          >
            <div>
              <p className="text-white font-medium group-hover:text-white">{label}</p>
              <p className="text-xs text-gray-500 mt-0.5">/{key === "home" ? "" : key}</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs text-gray-400">{countMap[key] ?? 0} blok</span>
              <span className="text-gray-500 group-hover:text-white transition-colors">→</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
