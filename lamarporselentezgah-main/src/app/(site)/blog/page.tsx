import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Newspaper } from "lucide-react";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Journal | Lamar Porselen Tezgah",
  description: "Porselen tezgahlar, dekorasyon trendleri ve bakım önerileri hakkında blog yazılarımız.",
};

export default async function BlogPage() {
  const posts = await prisma.blogPost.findMany({
    where: { published: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <main className="min-h-screen bg-stone-950 pt-32 pb-20">
      <div className="container mx-auto px-6 xl:px-12">
        <div className="max-w-4xl mb-24">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 backdrop-blur-md">
            <span className="text-[10px] font-black uppercase tracking-[0.35em] text-sky-500">
              DESIGN & LIFESTYLE
            </span>
          </div>
          <h1 className="text-6xl md:text-8xl font-extralight tracking-tighter text-white mb-8 leading-[0.9] uppercase">
            JOURNAL <br />
            <span className="font-black italic text-sky-300">HİKAYELER.</span>
          </h1>
          <p className="text-xl text-stone-300 font-light max-w-2xl leading-relaxed">
            Mimariden sanata, mutfak kültüründen tasarım trendlerine kadar Lamar dünyasından en son haberler.
          </p>
        </div>

        {posts.length === 0 ? (
          <div className="py-40 text-center rounded-3xl border border-white/5 bg-white/5">
            <p className="text-stone-400 italic text-lg font-light tracking-[0.2em] uppercase">
              Yeni Hikayeler Yakında...
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-y-24 gap-x-12">
            {posts.map((post, index) => (
              <article key={post.id} className={index === 0 ? "md:col-span-12 group" : "md:col-span-6 group"}>
                <Link href={`/blog/${post.slug}`}>
                  <div className={index === 0 ? "relative aspect-[21/9] overflow-hidden rounded-[2.5rem] bg-stone-900 border border-white/10 mb-10" : "relative aspect-[16/10] overflow-hidden rounded-3xl bg-stone-900 border border-white/10 mb-8"}>
                    {post.featuredImage ? (
                      <img 
                        src={post.featuredImage} 
                        alt={post.title} 
                        className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full bg-stone-900 flex items-center justify-center">
                         <Newspaper className="w-10 h-10 text-stone-700" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-700 flex items-center justify-center backdrop-blur-[2px]">
                      <span className="px-8 py-4 rounded-full bg-white/10 border border-white/20 text-white text-[10px] font-black tracking-[0.25em] uppercase backdrop-blur-md">MAKALEYİ OKU</span>
                    </div>
                  </div>
                  <div className={index === 0 ? "max-w-3xl" : ""}>
                    <div className="flex items-center gap-4 mb-4">
                      <span className="text-[10px] font-black tracking-[0.2em] text-sky-500 uppercase">TASARIM</span>
                      <span className="w-8 h-px bg-white/20"></span>
                      <span className="text-[10px] font-bold tracking-[0.2em] text-stone-500 uppercase">
                        {new Date(post.createdAt).toLocaleDateString('tr-TR', { month: 'long', year: 'numeric' })}
                      </span>
                    </div>
                    <h2 className={index === 0 ? "text-4xl md:text-5xl font-light mb-6 group-hover:text-sky-500 transition-colors tracking-tighter leading-tight text-white line-clamp-2" : "text-2xl font-light mb-4 group-hover:text-sky-500 transition-colors tracking-tight text-white line-clamp-2"}>
                      {post.title}
                    </h2>
                    <p className="text-stone-400 font-light leading-relaxed line-clamp-2 mb-8">{post.excerpt}</p>
                    <span className="text-[10px] font-black tracking-[0.3em] border-b border-sky-500/30 text-sky-500 pb-2 transition-colors group-hover:border-sky-500">DEVAMINI OKU</span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
