import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Plus } from "lucide-react";
import DeleteButton from "@/components/admin/DeleteButton";
import { deleteProduct } from "@/lib/actions/product";

export default async function ProductsPage() {
  const products = await prisma.product.findMany({
    orderBy: { createdAt: "desc" },
    include: { brand: { select: { name: true } }, surfacePreset: { select: { name: true } } },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Ürünler</h1>
          <p className="text-sm text-gray-400 mt-1">{products.length} ürün</p>
        </div>
        <Link
          href="/admin/products/new"
          className="flex items-center gap-2 bg-[var(--accent)] text-white text-sm px-4 py-2.5 rounded-lg hover:opacity-90 transition-opacity"
        >
          <Plus size={16} />
          Yeni Ürün
        </Link>
      </div>

      <div className="bg-[#1a1d27] border border-white/5 rounded-xl overflow-hidden">
        {products.length === 0 ? (
          <div className="p-8 text-center text-gray-500 text-sm">
            Henüz ürün eklenmedi.{" "}
            <Link href="/admin/products/new" className="text-[var(--accent)] hover:underline">
              İlk ürünü ekle →
            </Link>
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/5">
                <th className="text-left px-5 py-3 text-gray-400 font-medium">Ürün</th>
                <th className="text-left px-5 py-3 text-gray-400 font-medium">Marka</th>
                <th className="text-left px-5 py-3 text-gray-400 font-medium">Preset</th>
                <th className="text-left px-5 py-3 text-gray-400 font-medium">Durum</th>
                <th className="px-5 py-3" />
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr
                  key={product.id}
                  className="border-b border-white/5 last:border-0 hover:bg-white/2 transition-colors"
                >
                  <td className="px-5 py-3">
                    <Link
                      href={`/admin/products/${product.id}`}
                      className="text-white hover:text-[var(--accent)] transition-colors font-medium"
                    >
                      {product.name}
                    </Link>
                    {product.isFeatured && (
                      <span className="ml-2 text-xs bg-yellow-500/10 text-yellow-400 px-1.5 py-0.5 rounded">★</span>
                    )}
                  </td>
                  <td className="px-5 py-3 text-gray-400">{product.brand?.name ?? "—"}</td>
                  <td className="px-5 py-3 text-gray-400">{product.surfacePreset?.name ?? "—"}</td>
                  <td className="px-5 py-3">
                    <span
                      className={`inline-block px-2 py-0.5 rounded-full text-xs ${
                        product.isActive
                          ? "bg-green-500/10 text-green-400"
                          : "bg-gray-500/10 text-gray-400"
                      }`}
                    >
                      {product.isActive ? "Aktif" : "Pasif"}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        href={`/admin/products/${product.id}`}
                        className="text-xs text-gray-400 hover:text-white transition-colors"
                      >
                        Düzenle
                      </Link>
                      <DeleteButton id={product.id} action={deleteProduct} label="Sil" />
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
