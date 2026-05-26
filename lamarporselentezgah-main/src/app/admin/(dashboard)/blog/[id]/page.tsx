import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import BlogPostForm from "@/components/admin/BlogPostForm";
import { notFound } from "next/navigation";

export default async function EditBlogPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const [post, allMedia] = await Promise.all([
    prisma.blogPost.findUnique({ where: { id } }),
    prisma.media.findMany({ orderBy: { createdAt: "desc" } }),
  ]);

  if (!post) notFound();

  return (
    <div className="space-y-6 max-w-4xl">
      <Link
        href="/admin/blog"
        className="inline-flex items-center gap-2 text-sm text-slate-700 hover:text-gray-900 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Yazılara Dön
      </Link>
      <BlogPostForm post={post} allMedia={allMedia} />
    </div>
  );
}
