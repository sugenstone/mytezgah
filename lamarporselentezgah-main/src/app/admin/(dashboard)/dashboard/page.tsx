import { prisma } from "@/lib/prisma";
import Link from "next/link";
import {
  Package,
  FileText,
  Image as ImageIcon,
  Folder,
  Plus,
  ArrowRight,
  TrendingUp,
  Eye,
  Settings,
  Layers,
} from "lucide-react";

export default async function DashboardPage() {
  const [productCount, blogCount, mediaCount, categoryCount, recentProducts, recentMedia] = await Promise.all([
    prisma.product.count(),
    prisma.blogPost.count(),
    prisma.media.count(),
    prisma.category.count(),
    prisma.product.findMany({ take: 5, orderBy: { createdAt: "desc" }, include: { categories: true } }),
    prisma.media.findMany({ take: 6, orderBy: { createdAt: "desc" }, where: { type: { startsWith: "image/" } } }),
  ]);

  const stats = [
    {
      name: "Toplam Ürün",
      value: productCount,
      icon: Package,
      color: "from-blue-500 to-blue-600",
      bg: "bg-blue-50",
      text: "text-blue-600",
      href: "/admin/products",
    },
    {
      name: "Blog Yazıları",
      value: blogCount,
      icon: FileText,
      color: "from-emerald-500 to-emerald-600",
      bg: "bg-emerald-50",
      text: "text-emerald-600",
      href: "/admin/blog",
    },
    {
      name: "Medya Dosyaları",
      value: mediaCount,
      icon: ImageIcon,
      color: "from-purple-500 to-purple-600",
      bg: "bg-purple-50",
      text: "text-purple-600",
      href: "/admin/media",
    },
    {
      name: "Kategoriler",
      value: categoryCount,
      icon: Folder,
      color: "from-sky-500 to-sky-700",
      bg: "bg-sky-50",
      text: "text-sky-700",
      href: "/admin/settings",
    },
  ];

  const quickActions = [
    { label: "Yeni Ürün Ekle", href: "/admin/products/new", icon: Package, color: "bg-blue-600" },
    { label: "Blog Yazısı Ekle", href: "/admin/blog", icon: FileText, color: "bg-emerald-600" },
    { label: "Medya Yükle", href: "/admin/media", icon: ImageIcon, color: "bg-purple-600" },
    { label: "Sayfa Ayarları", href: "/admin/settings", icon: Settings, color: "bg-sky-700" },
  ];

  return (
    <div className="space-y-10">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <p className="text-[10px] font-black text-sky-700 uppercase tracking-[0.3em] mb-2">HOŞ GELDİNİZ</p>
          <h1 className="text-4xl font-light tracking-tighter text-gray-900">
            Kontrol <span className="font-black">Merkezi.</span>
          </h1>
          <p className="text-slate-600 mt-2 font-medium">Web sitenizin tüm içeriklerini buradan yönetin.</p>
        </div>
        <Link
          href="/admin/products/new"
          className="inline-flex items-center gap-3 px-8 py-4 bg-gray-900 text-white rounded-xl font-bold text-sm hover:bg-sky-700 transition-all shadow-lg"
        >
          <Plus className="w-5 h-5" /> Yeni Ürün Ekle
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Link
            key={stat.name}
            href={stat.href}
            className="bg-white p-7 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-5 hover:shadow-md hover:border-gray-200 transition-all group"
          >
            <div className={`w-14 h-14 bg-linear-to-br ${stat.color} text-white rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
              <stat.icon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-600 uppercase tracking-widest mb-1">{stat.name}</p>
              <p className="text-3xl font-black text-gray-900">{stat.value}</p>
            </div>
          </Link>
        ))}
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-xs font-black text-slate-600 uppercase tracking-[0.3em] mb-4">Hızlı İşlemler</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {quickActions.map((action) => (
            <Link
              key={action.label}
              href={action.href}
              className={`${action.color} text-white p-6 rounded-2xl flex flex-col gap-4 hover:opacity-90 transition-all group shadow-lg`}
            >
              <action.icon className="w-6 h-6" />
              <span className="text-xs font-black uppercase tracking-widest leading-tight">{action.label}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Products */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-7 border-b border-gray-50 flex items-center justify-between">
            <div>
              <h3 className="font-black text-gray-900 uppercase tracking-tight text-sm">Son Eklenen Ürünler</h3>
              <p className="text-xs text-slate-600 mt-1">En son eklenen 5 ürün</p>
            </div>
            <Link href="/admin/products" className="flex items-center gap-1 text-xs font-bold text-sky-700 hover:underline">
              Tümü <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="divide-y divide-gray-50">
            {recentProducts.length === 0 ? (
              <div className="p-10 text-center text-slate-500 italic text-sm">Henüz ürün yok.</div>
            ) : (
              recentProducts.map((product) => (
                <div key={product.id} className="flex items-center gap-4 px-7 py-4 hover:bg-gray-50 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center shrink-0">
                    <Package className="w-5 h-5 text-slate-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-gray-900 truncate">{product.name}</p>
                    <p className="text-xs text-slate-600 font-medium">{product.categories.map(c => c.name).join(", ") || "Kategori yok"}</p>
                  </div>
                  <span className={`text-[9px] font-black px-2 py-1 rounded-full uppercase tracking-widest ${product.isFeatured ? "bg-sky-100 text-sky-700" : "bg-gray-100 text-slate-600"}`}>
                    {product.isFeatured ? "Öne Çıkan" : "Standart"}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Recent Media */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-7 border-b border-gray-50 flex items-center justify-between">
            <div>
              <h3 className="font-black text-gray-900 uppercase tracking-tight text-sm">Son Yüklenen Görseller</h3>
              <p className="text-xs text-slate-600 mt-1">Medya kütüphanesinden son 6 görsel</p>
            </div>
            <Link href="/admin/media" className="flex items-center gap-1 text-xs font-bold text-sky-700 hover:underline">
              Tümü <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="p-6">
            {recentMedia.length === 0 ? (
              <div className="py-10 text-center text-slate-500 italic text-sm">Henüz görsel yok.</div>
            ) : (
              <div className="grid grid-cols-3 gap-3">
                {recentMedia.map((m) => (
                  <div key={m.id} className="aspect-square rounded-xl overflow-hidden bg-gray-100 group relative">
                    <img src={m.url} alt={m.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Site Overview Banner */}
      <div className="bg-gray-900 rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-full bg-sky-500/10 skew-x-12 translate-x-16 pointer-events-none" />
        <div>
          <p className="text-[10px] font-black text-sky-500 uppercase tracking-[0.3em] mb-2">SİTEYİ İNCELE</p>
          <h3 className="text-2xl font-black tracking-tighter">Lamar Porselen Tezgah</h3>
          <p className="text-slate-600 text-sm mt-1">Canlı sitenizi yeni sekmede açın ve değişikliklerinizi görün.</p>
        </div>
        <Link
          href="/"
          target="_blank"
          className="shrink-0 flex items-center gap-3 px-8 py-4 bg-white text-gray-900 rounded-xl font-bold text-sm hover:bg-sky-500 hover:text-white transition-all"
        >
          <Eye className="w-5 h-5" /> Siteyi Görüntüle
        </Link>
      </div>
    </div>
  );
}
