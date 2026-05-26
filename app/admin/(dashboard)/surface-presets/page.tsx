import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Plus } from "lucide-react";
import DeleteButton from "@/components/admin/DeleteButton";
import { deleteSurfacePreset } from "@/lib/actions/surfacePreset";

export default async function SurfacePresetsPage() {
  const presets = await prisma.surfacePreset.findMany({
    orderBy: { createdAt: "desc" },
    include: { _count: { select: { products: true } } },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Yüzey Presetler</h1>
          <p className="text-sm text-gray-400 mt-1">{presets.length} preset</p>
        </div>
        <Link
          href="/admin/surface-presets/new"
          className="flex items-center gap-2 bg-[var(--accent)] text-white text-sm px-4 py-2.5 rounded-lg hover:opacity-90 transition-opacity"
        >
          <Plus size={16} />
          Yeni Preset
        </Link>
      </div>

      <div className="bg-[#1a1d27] border border-white/5 rounded-xl overflow-hidden">
        {presets.length === 0 ? (
          <div className="p-8 text-center text-gray-500 text-sm">
            Henüz preset eklenmedi.{" "}
            <Link href="/admin/surface-presets/new" className="text-[var(--accent)] hover:underline">
              İlk preseti oluştur →
            </Link>
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/5">
                <th className="text-left px-5 py-3 text-gray-400 font-medium">Ad</th>
                <th className="text-left px-5 py-3 text-gray-400 font-medium">Pürüzlülük</th>
                <th className="text-left px-5 py-3 text-gray-400 font-medium">Metalik</th>
                <th className="text-left px-5 py-3 text-gray-400 font-medium">Vernik</th>
                <th className="text-left px-5 py-3 text-gray-400 font-medium">Ürünler</th>
                <th className="px-5 py-3" />
              </tr>
            </thead>
            <tbody>
              {presets.map((p) => (
                <tr key={p.id} className="border-b border-white/5 last:border-0 hover:bg-white/2 transition-colors">
                  <td className="px-5 py-3">
                    <Link
                      href={`/admin/surface-presets/${p.id}`}
                      className="text-white hover:text-[var(--accent)] transition-colors font-medium"
                    >
                      {p.name}
                    </Link>
                  </td>
                  <td className="px-5 py-3 text-gray-400 font-mono text-xs">{p.roughness.toFixed(2)}</td>
                  <td className="px-5 py-3 text-gray-400 font-mono text-xs">{p.metalness.toFixed(2)}</td>
                  <td className="px-5 py-3 text-gray-400 font-mono text-xs">{p.clearcoat.toFixed(2)}</td>
                  <td className="px-5 py-3 text-gray-400">{p._count.products}</td>
                  <td className="px-5 py-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        href={`/admin/surface-presets/${p.id}`}
                        className="text-xs text-gray-400 hover:text-white transition-colors"
                      >
                        Düzenle
                      </Link>
                      <DeleteButton id={p.id} action={deleteSurfacePreset} label="Sil" />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
