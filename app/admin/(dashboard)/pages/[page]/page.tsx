import { notFound } from "next/navigation";
import Link from "next/link";
import { PAGES, BLOCK_LABELS } from "@/lib/blocks";
import { getPageBlocks } from "@/lib/actions/blocks";
import BlockRow from "./BlockRow";

interface Props {
  params: Promise<{ page: string }>;
}

export default async function PageBlocksPage({ params }: Props) {
  const { page } = await params;
  const pageMeta = PAGES.find((p) => p.key === page);
  if (!pageMeta) notFound();

  const blocks = await getPageBlocks(page);
  const allIds = blocks.map((b) => b.id);

  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-2 mb-1">
        <Link href="/admin/pages" className="text-sm text-gray-500 hover:text-white transition-colors">
          Sayfalar
        </Link>
        <span className="text-gray-600">/</span>
        <span className="text-sm text-white">{pageMeta.label}</span>
      </div>

      <div className="flex items-end justify-between gap-4 mb-6 mt-4">
        <div>
          <h1 className="text-2xl font-semibold text-white">{pageMeta.label}</h1>
          <p className="text-sm text-gray-400 mt-0.5">Sıra, görünürlük ve içerikleri yönetin.</p>
        </div>
        <Link
          href={`/admin/pages/${page}/new`}
          className="shrink-0 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
        >
          + Blok ekle
        </Link>
      </div>

      {blocks.length === 0 ? (
        <div className="text-center py-20 border border-dashed border-white/10 rounded-lg">
          <p className="text-gray-500 text-sm">Henüz blok yok.</p>
          <Link href={`/admin/pages/${page}/new`} className="mt-3 inline-block text-indigo-400 text-sm hover:underline">
            İlk bloğu ekle →
          </Link>
        </div>
      ) : (
        <div className="space-y-2">
          {blocks.map((block, i) => (
            <BlockRow
              key={block.id}
              block={{ ...block, typelabel: BLOCK_LABELS[block.type] ?? block.type }}
              allIds={allIds}
              isFirst={i === 0}
              isLast={i === blocks.length - 1}
              page={page}
            />
          ))}
        </div>
      )}
    </div>
  );
}
