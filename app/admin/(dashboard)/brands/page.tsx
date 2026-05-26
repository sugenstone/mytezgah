import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Plus } from "lucide-react";
import DeleteButton from "@/components/admin/DeleteButton";
import { deleteBrand } from "@/lib/actions/brand";

export default async function BrandsPage() {
  const brands = await prisma.brand.findMany({
    orderBy: { createdAt: "desc" },
    include: { _count: { select: { products: true } } },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Markalar</h1>
          <p className="text-sm text-gray-400 mt-1">{brands.length} marka</p>
        </div>
        <Link
          href="/admin/brands/new"
          className="flex items-center gap-2 bg-[var(--accent)] text-white text-sm px-4 py-2.5 rounded-lg hover:opacity-90 transition-opacity"
        >
          <Plus size={16} />
          Yeni Marka
        </Link>
      </div>

      <div className="bg-[#1a1d27] border border-white/5 rounded-xl overflow-hidden">
        {brands.length === 0 ? (
          <div className="p-8 text-center text-gray-500 text-sm">
            Henüz marka eklenmedi.{" "}
            <Link href="/admin/brands/new" className="text-[var(--accent)] hover:underline">
              İlk markayı ekle →
            </Link>
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/5">
                <th className="text-left px-5 py-3 text-gray-400 font-medium">Marka</th>
                <th className="text-left px-5 py-3 text-gray-400 font-medium">Slug</th>
                <th className="text-left px-5 py-3 text-gray-400 font-medium">Ürünler</th>
                <th className="text-left px-5 py-3 text-gray-400 font-medium">Durum</th>
                <th className="px-5 py-3" />
              </tr>
            </thead>
            <tbody>
              {brands.map((brand) => (
                <tr
                  key={brand.id}
                  className="border-b border-white/5 last:border-0 hover:bg-white/2 transition-colors"
                >
                  <td className="px-5 py-3">
                    <Link
                      href={`/admin/brands/${brand.id}`}
                      className="text-white hover:text-[var(--accent)] transition-colors font-medium"
                    >
                      {brand.name}
                    </Link>
                  </td>
                  <td className="px-5 py-3 text-gray-400 font-mono text-xs">{brand.slug}</td>
                  <td className="px-5 py-3 text-gray-400">{brand._count.products}</td>
                  <td className="px-5 py-3">
                    <span
                      className={`inline-block px-2 py-0.5 rounded-full text-xs ${
                        brand.isActive
                          ? "bg-green-500/10 text-green-400"
                          : "bg-gray-500/10 text-gray-400"
                      }`}
                    >
                      {brand.isActive ? "Aktif" : "Pasif"}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        href={`/admin/brands/${brand.id}`}
                        className="text-xs text-gray-400 hover:text-white transition-colors"
                      >
                        Düzenle
                      </Link>
                      <DeleteButton id={brand.id} action={deleteBrand} label="Sil" />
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
