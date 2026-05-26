import PostForm from "@/components/admin/PostForm";
import { createPost } from "@/lib/actions/post";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

export default function NewPostPage() {
  return (
    <div className="max-w-4xl space-y-6">
      <div className="flex items-center gap-3">
        <Link
          href="/admin/blog"
          className="text-gray-400 hover:text-white transition-colors"
        >
          <ChevronLeft size={20} />
        </Link>
        <h1 className="text-2xl font-bold text-white">Yeni Blog Yazısı</h1>
      </div>
      <PostForm action={createPost} />
    </div>
  );
}
