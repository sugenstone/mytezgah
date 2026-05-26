import { notFound } from "next/navigation";
import Link from "next/link";
import { PAGES } from "@/lib/blocks";
import { getPageBlocks } from "@/lib/actions/blocks";
import { getProductsForPicker } from "@/lib/actions/product";
import EditBlockForm from "./EditBlockForm";

interface Props {
  params: Promise<{ page: string; blockId: string }>;
}

export default async function EditBlockPage({ params }: Props) {
  const { page, blockId } = await params;
  const pageMeta = PAGES.find((p) => p.key === page);
  if (!pageMeta) notFound();

  const [blocks, products] = await Promise.all([
    getPageBlocks(page),
    getProductsForPicker(),
  ]);

  const block = blocks.find((b) => b.id === blockId);
  if (!block) notFound();

  return (
    <div className="max-w-2xl">
      <div className="flex items-center gap-2 mb-4 text-sm text-gray-500">
        <Link href="/admin/pages" className="hover:text-white transition-colors">Sayfalar</Link>
        <span>/</span>
        <Link href={`/admin/pages/${page}`} className="hover:text-white transition-colors">{pageMeta.label}</Link>
        <span>/</span>
        <span className="text-white">Bloğu düzenle</span>
      </div>
      <h1 className="text-2xl font-semibold text-white mb-6">Bloğu düzenle</h1>
      <EditBlockForm block={block} page={page} products={products} />
    </div>
  );
}
