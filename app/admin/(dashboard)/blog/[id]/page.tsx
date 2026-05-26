import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { updatePost } from "@/lib/actions/post";
import PostForm from "@/components/admin/PostForm";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

type Props = { params: Promise<{ id: string }> };

export default async function EditPostPage({ params }: Props) {
  const { id } = await params;
  const post = await prisma.post.findUnique({ where: { id } });
  if (!post) notFound();

  const boundAction = updatePost.bind(null, id);

  return (
    <div className="max-w-4xl space-y-6">
      <div className="flex items-center gap-3">
        <Link
          href="/admin/blog"
          className="text-gray-400 hover:text-white transition-colors"
        >
          <ChevronLeft size={20} />
        </Link>
        <h1 className="text-2xl font-bold text-white">Yazıyı Düzenle</h1>
      </div>
      <PostForm post={post} action={boundAction} />
    </div>
  );
}
