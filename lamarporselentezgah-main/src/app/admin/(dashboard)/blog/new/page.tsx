import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import BlogPostForm from "@/components/admin/BlogPostForm";

export default async function NewBlogPostPage() {
  const allMedia = await prisma.media.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <div className="space-y-6 max-w-4xl">
      <Link
        href="/admin/blog"
        className="inline-flex items-center gap-2 text-sm text-slate-700 hover:text-gray-900 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Yazılara Dön
      </Link>
      <BlogPostForm allMedia={allMedia} />
    </div>
  );
}
