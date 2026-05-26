import { prisma } from "@/lib/prisma";
import Link from "next/link";
import Image from "next/image";
import PageIntro from "@/components/PageIntro";
import { Calendar, Clock } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog | MyTezgah",
  description: "Porselen ve kuvars tezgah dünyasından ilham veren yazılar, tasarım rehberleri ve sektör haberleri.",
};

export const dynamic = "force-dynamic";

export default async function BlogPage() {
  const posts = await prisma.post.findMany({
    where: { isPublished: true },
    orderBy: { publishedAt: "desc" },
    select: {
      id: true,
      slug: true,
      title: true,
      excerpt: true,
      mainImage: true,
      tags: true,
      authorName: true,
      publishedAt: true,
      readTime: true,
    },
  });

  return (
    <>
      <PageIntro
        eyebrow="Blog"
        title="Tezgah, malzeme ve tasarım dünyasından."
        description="Porselen ve kuvars tezgah seçiminden bakım rehberlerine, proje hikayelerinden sektör trendlerine kadar faydalı içerikler."
      />

      <section className="px-4 py-16 md:px-8">
        <div className="shell">
          {posts.length === 0 ? (
            <p className="text-center text-[var(--muted)] py-16">Henüz yayınlanmış yazı bulunmuyor.</p>
          ) : (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => {
                let tags: string[] = [];
                try {
                  tags = JSON.parse(post.tags ?? "[]") as string[];
                } catch {
                  /* empty */
                }
                return (
                  <Link
                    key={post.id}
                    href={`/blog/${post.slug}`}
                    className="group flex flex-col overflow-hidden bg-[var(--surface-strong)] border border-[var(--line)] hover:shadow-xl transition-all duration-300"
                  >
                    {/* Cover image */}
                    {post.mainImage ? (
                      <div className="relative h-52 overflow-hidden">
                        <Image
                          src={post.mainImage}
                          alt={post.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                          sizes="(max-width: 768px) 100vw, 33vw"
                        />
                      </div>
                    ) : (
                      <div className="h-52 bg-[var(--surface)] flex items-center justify-center">
                        <span className="text-4xl opacity-20">✍</span>
                      </div>
                    )}

                    {/* Content */}
                    <div className="flex flex-col flex-1 p-5 gap-3">
                      {/* Tags */}
                      {tags.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {tags.slice(0, 3).map((tag) => (
                            <span
                              key={tag}
                              className="text-[10px] uppercase tracking-wider text-[var(--accent)] bg-[var(--accent)]/10 px-2 py-0.5 rounded-full"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Title */}
                      <h2 className="text-base font-semibold text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors leading-snug line-clamp-2">
                        {post.title}
                      </h2>

                      {/* Excerpt */}
                      {post.excerpt && (
                        <p className="text-sm text-[var(--muted)] leading-relaxed line-clamp-3 flex-1">
                          {post.excerpt}
                        </p>
                      )}

                      {/* Meta */}
                      <div className="flex items-center gap-4 text-xs text-[var(--muted)] mt-auto pt-3 border-t border-[var(--line)]">
                        {post.publishedAt && (
                          <span className="flex items-center gap-1">
                            <Calendar size={12} />
                            {post.publishedAt.toLocaleDateString("tr-TR", {
                              day: "numeric",
                              month: "long",
                              year: "numeric",
                            })}
                          </span>
                        )}
                        {post.readTime && (
                          <span className="flex items-center gap-1">
                            <Clock size={12} />
                            {post.readTime} dk okuma
                          </span>
                        )}
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
