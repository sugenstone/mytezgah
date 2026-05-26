import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Package, Tag, Image, MessageSquare } from "lucide-react";

export default async function AdminDashboardPage() {
  const [brandCount, productCount, mediaCount, unreadCount] = await Promise.all([
    prisma.brand.count(),
    prisma.product.count(),
    prisma.media.count(),
    prisma.message.count({ where: { isRead: false } }),
  ]);

  const recentProducts = await prisma.product.findMany({
    take: 5,
    orderBy: { createdAt: "desc" },
    include: { brand: { select: { name: true } } },
  });

  const cards = [
    { label: "Markalar", count: brandCount, icon: Tag, href: "/admin/brands", color: "text-blue-400" },
    { label: "Ürünler", count: productCount, icon: Package, href: "/admin/products", color: "text-green-400" },
    { label: "Medya", count: mediaCount, icon: Image, href: "/admin/media", color: "text-purple-400" },
    { label: "Okunmamış Mesajlar", count: unreadCount, icon: MessageSquare, href: "/admin/messages", color: "text-orange-400" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">Dashboard</h1>
        <p className="text-sm text-gray-400 mt-1">Hoş geldiniz — içeriğinizi buradan yönetin</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map(({ label, count, icon: Icon, href, color }) => (
          <Link
            key={href}
            href={href}
            className="bg-[#1a1d27] border border-white/5 rounded-xl p-5 hover:border-white/10 transition-colors"
          >
            <div className={`mb-3 ${color}`}>
              <Icon size={20} />
            </div>
            <div className="text-3xl font-bold text-white">{count}</div>
            <div className="text-xs text-gray-400 mt-1">{label}</div>
          </Link>
        ))}
      </div>

      {/* Recent products */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold text-white">Son Eklenen Ürünler</h2>
          <Link href="/admin/products" className="text-xs text-[var(--accent)] hover:underline">
            Tümünü gör →
          </Link>
        </div>
        <div className="bg-[#1a1d27] border border-white/5 rounded-xl overflow-hidden">
          {recentProducts.length === 0 ? (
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
                  <th className="text-left px-5 py-3 text-gray-400 font-medium">Durum</th>
                </tr>
              </thead>
              <tbody>
                {recentProducts.map((product) => (
                  <tr key={product.id} className="border-b border-white/5 last:border-0 hover:bg-white/2 transition-colors">
                    <td className="px-5 py-3">
                      <Link
                        href={`/admin/products/${product.id}`}
                        className="text-white hover:text-[var(--accent)] transition-colors"
                      >
                        {product.name}
                      </Link>
                    </td>
                    <td className="px-5 py-3 text-gray-400">{product.brand?.name ?? "—"}</td>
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
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
