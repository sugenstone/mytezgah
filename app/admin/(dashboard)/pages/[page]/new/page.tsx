import { notFound } from "next/navigation";
import Link from "next/link";
import { PAGES } from "@/lib/blocks";
import NewBlockForm from "./NewBlockForm";

interface Props {
  params: Promise<{ page: string }>;
}

export default async function NewBlockPage({ params }: Props) {
  const { page } = await params;
  const pageMeta = PAGES.find((p) => p.key === page);
  if (!pageMeta) notFound();

  return (
    <div className="max-w-2xl">
      <div className="flex items-center gap-2 mb-4 text-sm text-gray-500">
        <Link href="/admin/pages" className="hover:text-white transition-colors">Sayfalar</Link>
        <span>/</span>
        <Link href={`/admin/pages/${page}`} className="hover:text-white transition-colors">{pageMeta.label}</Link>
        <span>/</span>
        <span className="text-white">Yeni blok</span>
      </div>
      <h1 className="text-2xl font-semibold text-white mb-6">Blok ekle — {pageMeta.label}</h1>
      <NewBlockForm page={page} />
    </div>
  );
}
