import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Plus } from "lucide-react";
import DeleteButton from "@/components/admin/DeleteButton";
import { deletePost } from "@/lib/actions/post";

export default async function BlogAdminPage() {
  const posts = await prisma.post.findMany({
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      title: true,
      slug: true,
      isPublished: true,
      publishedAt: true,
      readTime: true,
      createdAt: true,
    },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Blog Yazıları</h1>
          <p className="text-sm text-gray-400 mt-1">{posts.length} yazı</p>
        </div>
        <Link
          href="/admin/blog/new"
          className="flex items-center gap-2 bg-[var(--accent)] text-white text-sm px-4 py-2.5 rounded-lg hover:opacity-90 transition-opacity"
        >
          <Plus size={16} />
          Yeni Yazı
        </Link>
      </div>

      <div className="bg-[#1a1d27] border border-white/5 rounded-xl overflow-hidden">
        {posts.length === 0 ? (
          <div className="p-8 text-center text-gray-500 text-sm">
            Henüz yazı eklenmedi.{" "}
            <Link href="/admin/blog/new" className="text-[var(--accent)] hover:underline">
              İlk yazıyı ekle →
            </Link>
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/5">
                <th className="text-left px-5 py-3 text-gray-400 font-medium">Başlık</th>
                <th className="text-left px-5 py-3 text-gray-400 font-medium">Slug</th>
                <th className="text-left px-5 py-3 text-gray-400 font-medium">Durum</th>
                <th className="text-left px-5 py-3 text-gray-400 font-medium">Okuma</th>
                <th className="text-left px-5 py-3 text-gray-400 font-medium">Tarih</th>
                <th className="px-5 py-3" />
              </tr>
            </thead>
            <tbody>
              {posts.map((post) => (
                <tr
                  key={post.id}
                  className="border-b border-white/5 last:border-0 hover:bg-white/2 transition-colors"
                >
                  <td className="px-5 py-3">
                    <Link
                      href={`/admin/blog/${post.id}`}
                      className="text-white hover:text-[var(--accent)] transition-colors font-medium"
                    >
                      {post.title}
                    </Link>
                  </td>
                  <td className="px-5 py-3 text-gray-500 font-mono text-xs">{post.slug}</td>
                  <td className="px-5 py-3">
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                        post.isPublished
                          ? "bg-green-500/10 text-green-400"
                          : "bg-yellow-500/10 text-yellow-400"
                      }`}
                    >
                      {post.isPublished ? "Yayında" : "Taslak"}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-gray-400">
                    {post.readTime ? `${post.readTime} dk` : "—"}
                  </td>
                  <td className="px-5 py-3 text-gray-500">
                    {(post.publishedAt ?? post.createdAt).toLocaleDateString("tr-TR", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        href={`/admin/blog/${post.id}`}
                        className="text-xs text-gray-400 hover:text-white transition-colors px-2 py-1"
                      >
                        Düzenle
                      </Link>
                      <DeleteButton id={post.id} action={deletePost} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
