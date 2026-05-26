import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Plus, Box } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function SurfacePresetsPage() {
  const presets = await prisma.surfacePreset.findMany({
    orderBy: { createdAt: "desc" },
    include: { _count: { select: { products: true } } },
  });

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black text-gray-900 tracking-tight">Yüzey Preset Yönetimi</h1>
          <p className="text-sm text-slate-700 mt-1">3D ürün görselleştirme için yüzey malzemesi ön ayarları.</p>
        </div>
        <Link
          href="/admin/surface-presets/new"
          className="flex items-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-xl font-bold text-sm hover:bg-sky-700 transition-all uppercase tracking-widest"
        >
          <Plus className="w-4 h-4" /> Yeni Preset
        </Link>
      </div>

      {presets.length === 0 ? (
        <div className="bg-white border border-dashed border-gray-200 rounded-2xl p-16 text-center">
          <Box className="w-12 h-12 mx-auto text-slate-500 mb-4" />
          <p className="text-slate-700 mb-4">Henüz bir yüzey preset'i oluşturulmamış.</p>
          <Link
            href="/admin/surface-presets/new"
            className="inline-flex items-center gap-2 px-6 py-3 bg-sky-500 text-white rounded-xl font-bold text-sm uppercase tracking-widest"
          >
            <Plus className="w-4 h-4" /> İlk Preset'i Oluştur
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {presets.map((p) => (
            <Link
              key={p.id}
              href={`/admin/surface-presets/${p.id}`}
              className="bg-white border border-gray-100 rounded-2xl p-6 hover:border-sky-500 hover:shadow-lg transition-all group"
            >
              <div className="flex items-start justify-between mb-4">
                <div
                  className="w-14 h-14 rounded-2xl shadow-inner border border-gray-200"
                  style={{ backgroundColor: p.baseColor }}
                />
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-600">
                  {p._count.products} ürün
                </span>
              </div>
              <h3 className="font-bold text-gray-900 group-hover:text-sky-700 transition-colors">{p.name}</h3>
              {p.description && <p className="text-xs text-slate-700 mt-1 line-clamp-2">{p.description}</p>}
              <div className="mt-4 pt-4 border-t border-gray-100 grid grid-cols-3 gap-2 text-[10px] text-slate-700">
                <div><span className="font-bold text-gray-700">{p.roughness.toFixed(2)}</span><br />Roughness</div>
                <div><span className="font-bold text-gray-700">{p.metalness.toFixed(2)}</span><br />Metal</div>
                <div><span className="font-bold text-gray-700">{p.clearcoat.toFixed(2)}</span><br />Cila</div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
