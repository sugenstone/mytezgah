import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Plus, Edit, Package } from "lucide-react";
import DeleteProductButton from "@/components/admin/DeleteProductButton";

export default async function AdminProductsPage() {
  const products = await prisma.product.findMany({
    include: { categories: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-black tracking-tighter text-gray-900 uppercase">Ürün <span className="italic text-sky-700">Yönetimi.</span></h1>
          <p className="text-gray-900 mt-2 font-bold text-lg uppercase tracking-tight">Koleksiyonunuzdaki porselen yüzeyleri buradan düzenleyebilirsiniz.</p>
        </div>
        <Link 
          href="/admin/products/new" 
          className="px-8 py-5 bg-gray-900 text-white rounded-xl font-black tracking-widest hover:bg-sky-700 transition-all flex items-center gap-3 shadow-2xl uppercase text-xs"
        >
           <Plus className="w-5 h-5" /> YENİ ÜRÜN EKLE
        </Link>
      </div>

      <div className="bg-white rounded-3xl border-2 border-gray-100 shadow-2xl overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-900 border-b border-gray-800 text-[11px] font-black text-sky-500 uppercase tracking-[0.2em]">
            <tr>
              <th className="px-8 py-6">Ürün Detayı</th>
              <th className="px-8 py-6">Kategori</th>
              <th className="px-8 py-6">Fiyat</th>
              <th className="px-8 py-6 text-right">İşlemler</th>
            </tr>
          </thead>
          <tbody className="divide-y-2 divide-gray-50">
            {products.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-8 py-20 text-center text-gray-900 font-bold uppercase tracking-widest">
                  <Package className="w-12 h-12 mx-auto mb-4 text-sky-500" />
                  <p>Henüz ürün eklenmemiş.</p>
                </td>
              </tr>
            ) : (
              products.map((product) => (
                <tr key={product.id} className="hover:bg-sky-50/30 transition-colors group">
                  <td className="px-8 py-8">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-gray-100 rounded-xl border-2 border-gray-200 overflow-hidden flex-shrink-0 shadow-inner">
                         {/* Product Image Placeholder */}
                      </div>
                      <div>
                        <p className="font-black text-gray-900 text-lg tracking-tight uppercase">{product.name}</p>
                        <p className="text-xs text-sky-700 font-bold tracking-widest uppercase mt-1">/{product.slug}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-8">
                    <div className="flex flex-col gap-2">
                      {product.categories.map(cat => (
                        <span key={cat.id} className="px-4 py-1.5 bg-gray-900 text-white text-[10px] font-black uppercase tracking-[0.2em] rounded-md text-center">
                          {cat.name}
                        </span>
                      ))}
                      {product.categories.length === 0 && (
                        <span className="px-4 py-1.5 bg-gray-200 text-gray-500 text-[10px] font-black uppercase tracking-[0.2em] rounded-md text-center">Kategori yok</span>
                      )}
                      {product.isNew && (
                        <span className="px-4 py-1.5 bg-blue-600 text-white text-[10px] font-black uppercase tracking-[0.2em] rounded-md text-center">
                          Yeni Çıkan
                        </span>
                      )}
                      {product.isFeatured && (
                        <span className="px-4 py-1.5 bg-sky-500 text-gray-900 text-[10px] font-black uppercase tracking-[0.2em] rounded-md text-center">
                          Öne Çıkan
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-8 py-8 text-lg font-black text-gray-900">
                    {product.price ? `${product.price} ₺` : "Fiyat Yok"}
                  </td>
                  <td className="px-8 py-8 text-right">
                    <div className="flex justify-end gap-3 opacity-0 group-hover:opacity-100 transition-all">
                      <Link 
                        href={`/admin/products/${product.id}`} 
                        className="p-3 bg-white border-2 border-gray-100 hover:border-blue-500 hover:text-blue-600 text-gray-900 rounded-xl transition-all shadow-sm"
                        title="Düzenle"
                      >
                        <Edit className="w-5 h-5" />
                      </Link>
                      <DeleteProductButton id={product.id} />
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
