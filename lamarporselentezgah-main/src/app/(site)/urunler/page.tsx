import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Gem } from "lucide-react";

export const metadata = {
  title: "Koleksiyon | Lamar Porselen Tezgah",
  description: "Lamar marka porselen tezgah koleksiyonumuz. Modern ve şık porselen modelleri.",
};

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ kategori?: string }>;
}) {
  const { kategori } = await searchParams;

  const categories = await prisma.category.findMany({ orderBy: { name: "asc" } });

  const activeCategory = kategori
    ? categories.find((c) => c.slug === kategori)
    : null;

  const products = await prisma.product.findMany({
    where: activeCategory ? { categories: { some: { id: activeCategory.id } } } : undefined,
    include: { categories: true, images: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <main className="min-h-screen bg-stone-950 pt-32 pb-20">
      <div className="container mx-auto px-6 xl:px-12">
        <div className="max-w-4xl mb-24">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 backdrop-blur-md">
            <Gem className="h-4 w-4 text-sky-500" />
            <span className="text-[10px] font-black uppercase tracking-[0.35em] text-stone-100">
              LAMAR PORSELEN
            </span>
          </div>
          <h1 className="text-6xl md:text-8xl font-extralight tracking-tighter text-white mb-8 leading-[0.9] uppercase">
            KOLEKSİYON <br />
            <span className="font-black italic text-sky-300">2026.</span>
          </h1>
          <p className="text-xl text-stone-300 font-light max-w-2xl leading-relaxed">
            Doğanın en asil desenlerini, porselenin sarsılmaz gücüyle birleştirdik. 
            Mekanlarınıza değer katan Lamar yüzeylerini keşfedin.
          </p>
        </div>
        
        <div className="flex flex-wrap gap-8 md:gap-12 mb-16 border-b border-white/10 pb-8">
          <Link
            href="/urunler"
            className={`text-[11px] font-black tracking-[0.2em] relative pb-2 transition-colors uppercase ${
              !kategori ? "text-sky-500" : "text-stone-500 hover:text-stone-300"
            }`}
          >
            TÜMÜ
            {!kategori && (
              <span className="absolute -bottom-[9px] left-0 w-full h-[2px] bg-sky-500 block" />
            )}
          </Link>
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/urunler?kategori=${cat.slug}`}
              className={`text-[11px] font-black tracking-[0.2em] relative pb-2 transition-colors uppercase ${
                kategori === cat.slug ? "text-sky-500" : "text-stone-500 hover:text-stone-300"
              }`}
            >
              {cat.name}
              {kategori === cat.slug && (
                <span className="absolute -bottom-[9px] left-0 w-full h-[2px] bg-sky-500 block" />
              )}
            </Link>
          ))}
        </div>

        {products.length === 0 ? (
          <div className="py-40 text-center rounded-3xl border border-white/5 bg-white/5">
            <p className="text-stone-400 italic text-lg font-light tracking-[0.2em] uppercase">
              {activeCategory ? `${activeCategory.name} kategorisinde ürün bulunamadı.` : "Koleksiyon Hazırlanıyor..."}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
            {products.map((product) => (
              <Link href={`/urunler/${product.slug}`} key={product.id} className="group flex flex-col">
                <div className="relative aspect-4/5 overflow-hidden rounded-3xl bg-stone-900 border border-white/10 mb-6">
                   {product.images?.[0] ? (
                      <img 
                        src={product.images[0].url} 
                        alt={product.name} 
                        className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-105"
                      />
                   ) : (
                      <div className="w-full h-full bg-stone-900 flex items-center justify-center">
                         <Gem className="w-10 h-10 text-stone-700" />
                      </div>
                   )}
                   <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-700 flex items-center justify-center backdrop-blur-[2px]">
                      <span className="px-8 py-4 rounded-full bg-white/10 border border-white/20 text-white text-[10px] font-black tracking-[0.25em] uppercase backdrop-blur-md">MAĞAZADA İNCELE</span>
                   </div>
                </div>
                <div className="flex flex-col">
                  <h3 className="text-2xl font-light text-white group-hover:text-sky-500 transition-colors tracking-tight">{product.name}</h3>
                  <p className="text-[10px] font-black text-stone-500 tracking-[0.25em] mt-2 uppercase">{product.categories.map(c => c.name).join(" / ")}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>

  );
}
