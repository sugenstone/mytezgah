import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({ where: { slug, published: true } });
  if (!post) return {};
  return {
    title: post.metaTitle || `${post.title} | Lamar Journal`,
    description: post.metaDescription || post.excerpt || undefined,
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({ where: { slug, published: true } });
  if (!post) notFound();

  return (
    <main className="min-h-screen pt-40 pb-20 bg-white">
      {/* Back */}
      <div className="container mx-auto px-6 mb-12">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] uppercase text-gray-500 hover:text-sky-700 transition-colors"
        >
          <ArrowLeft className="w-3 h-3" /> Journal&apos;e Dön
        </Link>
      </div>

      {/* Hero */}
      <div className="container mx-auto px-6 max-w-4xl mb-16">
        <div className="flex items-center gap-4 mb-6">
          <span className="text-[10px] font-bold tracking-[0.2em] text-sky-700 uppercase">JOURNAL</span>
          <span className="w-8 h-px bg-gray-300" />
          <span className="text-[10px] font-bold tracking-[0.2em] text-gray-500 uppercase">
            {new Date(post.createdAt).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" })}
          </span>
        </div>
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-gray-900 leading-[0.9] mb-8">
          {post.title}
        </h1>
        {post.excerpt && (
          <p className="text-xl text-gray-600 font-light leading-relaxed border-l-4 border-sky-500 pl-6">
            {post.excerpt}
          </p>
        )}
      </div>

      {/* Featured image */}
      {post.featuredImage && (
        <div className="container mx-auto px-6 max-w-5xl mb-20">
          <div className="aspect-21/9 overflow-hidden bg-gray-100">
            <img
              src={post.featuredImage}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      )}

      {/* Content */}
      {post.content && (
        <div className="container mx-auto px-6 max-w-3xl">
          <div
            className="prose prose-lg max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-a:text-sky-700 prose-a:no-underline hover:prose-a:underline prose-blockquote:border-sky-500 prose-img:rounded-xl"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </div>
      )}

      {/* Back to journal */}
      <div className="container mx-auto px-6 max-w-3xl mt-20 pt-12 border-t border-gray-100">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[0.3em] border-b border-gray-900 pb-2 text-gray-900 hover:text-sky-700 hover:border-sky-700 transition-all uppercase"
        >
          <ArrowLeft className="w-3 h-3" /> Tüm Yazılar
        </Link>
      </div>
    </main>
  );
}
