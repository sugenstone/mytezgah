import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import Image from "next/image";
import Link from "next/link";
import { Calendar, Clock, ArrowLeft, User } from "lucide-react";
import type { Metadata } from "next";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await prisma.post.findUnique({
    where: { slug, isPublished: true },
    select: { title: true, metaTitle: true, metaDescription: true, excerpt: true, mainImage: true },
  });
  if (!post) return { title: "Yazı bulunamadı" };

  return {
    title: post.metaTitle ?? post.title,
    description: post.metaDescription ?? post.excerpt ?? undefined,
    openGraph: {
      title: post.metaTitle ?? post.title,
      description: post.metaDescription ?? post.excerpt ?? undefined,
      images: post.mainImage ? [{ url: post.mainImage }] : [],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await prisma.post.findUnique({
    where: { slug, isPublished: true },
  });
  if (!post) notFound();

  let tags: string[] = [];
  try {
    tags = JSON.parse(post.tags ?? "[]") as string[];
  } catch {
    /* empty */
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt ?? post.metaDescription ?? "",
    image: post.mainImage ?? "",
    author: { "@type": "Person", name: post.authorName ?? "MyTezgah" },
    datePublished: post.publishedAt?.toISOString() ?? post.createdAt.toISOString(),
    dateModified: post.updatedAt.toISOString(),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="px-4 py-16 md:px-8">
        <div className="shell max-w-3xl mx-auto">
          {/* Back link */}
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm text-[var(--muted)] hover:text-[var(--accent)] transition-colors mb-10"
          >
            <ArrowLeft size={16} />
            Blog&apos;a dön
          </Link>

          {/* Tags */}
          {tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-5">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[11px] uppercase tracking-wider text-[var(--accent)] bg-[var(--accent)]/10 px-2.5 py-1 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* Title */}
          <h1 className="text-3xl md:text-4xl font-bold text-[var(--foreground)] leading-tight mb-6">
            {post.title}
          </h1>

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-5 text-sm text-[var(--muted)] mb-10 pb-8 border-b border-[var(--line)]">
            {post.authorName && (
              <span className="flex items-center gap-1.5">
                <User size={14} />
                {post.authorName}
              </span>
            )}
            {post.publishedAt && (
              <span className="flex items-center gap-1.5">
                <Calendar size={14} />
                {post.publishedAt.toLocaleDateString("tr-TR", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </span>
            )}
            {post.readTime && (
              <span className="flex items-center gap-1.5">
                <Clock size={14} />
                {post.readTime} dakika okuma
              </span>
            )}
          </div>

          {/* Cover image */}
          {post.mainImage && (
            <div className="relative w-full h-72 md:h-96 mb-12 overflow-hidden rounded-lg">
              <Image
                src={post.mainImage}
                alt={post.title}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, 800px"
              />
            </div>
          )}

          {/* Excerpt */}
          {post.excerpt && (
            <p className="text-lg text-[var(--muted)] leading-relaxed mb-10 italic border-l-4 border-[var(--accent)] pl-5">
              {post.excerpt}
            </p>
          )}

          {/* Body */}
          {post.content && (
            <div
              className="prose"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          )}
        </div>
      </article>
    </>
  );
}
