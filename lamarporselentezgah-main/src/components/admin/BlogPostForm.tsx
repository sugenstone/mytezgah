"use client";

import { useState, useTransition, useRef } from "react";
import { useRouter } from "next/navigation";
import { Save, Loader2, Check, Eye, EyeOff, Trash2, X, Plus } from "lucide-react";
import { Media } from "@prisma/client";
import dynamic from "next/dynamic";
import { createBlogPost, updateBlogPost, deleteBlogPost } from "@/lib/actions/blog";

const BlogEditor = dynamic(() => import("./BlogEditor"), { ssr: false });

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string | null;
  featuredImage: string | null;
  published: boolean;
  metaTitle: string | null;
  metaDescription: string | null;
}

interface BlogPostFormProps {
  post?: BlogPost;
  allMedia: Media[];
}

export default function BlogPostForm({ post, allMedia }: BlogPostFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [saved, setSaved] = useState(false);
  const [published, setPublished] = useState(post?.published ?? true);
  const [featuredImage, setFeaturedImage] = useState(post?.featuredImage ?? "");
  const [mediaModalOpen, setMediaModalOpen] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const contentRef = useRef<string>(post?.content ?? "");

  const isEditing = !!post;
  const imageMedia = allMedia.filter((m) => m.type.startsWith("image/"));

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    formData.set("content", contentRef.current);
    formData.set("published", String(published));
    formData.set("featuredImage", featuredImage);

    startTransition(async () => {
      if (isEditing) {
        await updateBlogPost(post.id, formData);
        router.refresh();
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
      } else {
        const result = await createBlogPost(formData);
        router.push(`/admin/blog/${result.id}`);
      }
    });
  }

  async function handleDelete() {
    startTransition(async () => {
      await deleteBlogPost(post!.id);
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Top bar */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <h1 className="text-2xl font-bold text-gray-900">
          {isEditing ? "Yazıyı Düzenle" : "Yeni Yazı"}
        </h1>
        <div className="flex items-center gap-3">
          {/* Published toggle */}
          <button
            type="button"
            onClick={() => setPublished((v) => !v)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold border-2 transition-all ${
              published
                ? "border-green-500 bg-green-50 text-green-700"
                : "border-gray-200 bg-white text-slate-700"
            }`}
          >
            {published ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
            {published ? "Yayında" : "Taslak"}
          </button>

          {/* Delete */}
          {isEditing && !confirmDelete && (
            <button
              type="button"
              onClick={() => setConfirmDelete(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold border-2 border-red-200 text-red-500 hover:bg-red-50 transition-all"
            >
              <Trash2 className="w-4 h-4" /> Sil
            </button>
          )}
          {isEditing && confirmDelete && (
            <div className="flex items-center gap-2">
              <span className="text-xs text-red-600 font-bold">Emin misiniz?</span>
              <button
                type="button"
                onClick={handleDelete}
                className="px-3 py-2 rounded-xl text-xs font-bold bg-red-600 text-white hover:bg-red-700 transition-all"
              >
                Evet, Sil
              </button>
              <button
                type="button"
                onClick={() => setConfirmDelete(false)}
                className="px-3 py-2 rounded-xl text-xs font-bold bg-gray-100 text-gray-700 hover:bg-gray-200 transition-all"
              >
                İptal
              </button>
            </div>
          )}

          {/* Save */}
          <button
            type="submit"
            disabled={isPending}
            className="flex items-center gap-2 px-6 py-2 bg-gray-900 text-white rounded-xl font-bold text-sm hover:bg-sky-700 transition-all disabled:opacity-50 uppercase tracking-widest"
          >
            {isPending ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : saved ? (
              <Check className="w-4 h-4" />
            ) : (
              <Save className="w-4 h-4" />
            )}
            {saved ? "Kaydedildi!" : isEditing ? "Kaydet" : "Yayınla"}
          </button>
        </div>
      </div>

      {/* Title */}
      <input
        name="title"
        type="text"
        required
        defaultValue={post?.title ?? ""}
        placeholder="Yazı başlığı..."
        className="w-full text-3xl font-bold text-gray-900 border-0 border-b-2 border-gray-100 focus:border-sky-500 outline-none py-3 bg-transparent transition-colors placeholder:text-slate-500 placeholder:font-light"
      />

      {/* Excerpt */}
      <textarea
        name="excerpt"
        defaultValue={post?.excerpt ?? ""}
        placeholder="Kısa özet (liste sayfasında görünür)..."
        rows={2}
        className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl text-gray-700 text-sm focus:ring-2 focus:ring-sky-500 outline-none resize-none placeholder:text-slate-600"
      />

      {/* Featured Image */}
      <div className="space-y-2">
        <label className="text-[10px] font-bold text-slate-700 uppercase tracking-widest">Kapak Görseli</label>
        {featuredImage ? (
          <div className="relative w-full h-48 rounded-2xl overflow-hidden border border-gray-100 group">
            <img src={featuredImage} alt="Kapak" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setMediaModalOpen(true)}
                className="px-4 py-2 bg-white text-gray-900 rounded-xl text-xs font-bold"
              >
                Değiştir
              </button>
              <button
                type="button"
                onClick={() => setFeaturedImage("")}
                className="p-2 bg-red-500 text-white rounded-xl"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setMediaModalOpen(true)}
            className="w-full h-32 rounded-2xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center gap-2 text-slate-600 hover:border-sky-500 hover:text-sky-500 transition-all"
          >
            <Plus className="w-6 h-6" />
            <span className="text-[10px] font-bold uppercase tracking-widest">Kapak Görseli Seç</span>
          </button>
        )}
      </div>

      {/* Editor */}
      <div className="space-y-2">
        <label className="text-[10px] font-bold text-slate-700 uppercase tracking-widest">İçerik</label>
        <BlogEditor
          initialContent={post?.content ?? ""}
          onChange={(html) => { contentRef.current = html; }}
        />
      </div>

      {/* SEO */}
      <div className="bg-gray-50 rounded-2xl p-6 space-y-4 border border-gray-100">
        <p className="text-[10px] font-bold text-slate-700 uppercase tracking-widest">SEO Ayarları</p>
        <input
          name="metaTitle"
          type="text"
          defaultValue={post?.metaTitle ?? ""}
          placeholder="Meta başlık (boş bırakılırsa yazı başlığı kullanılır)"
          className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-gray-900 text-sm focus:ring-2 focus:ring-sky-500 outline-none"
        />
        <textarea
          name="metaDescription"
          defaultValue={post?.metaDescription ?? ""}
          placeholder="Meta açıklama"
          rows={2}
          className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-gray-700 text-sm focus:ring-2 focus:ring-sky-500 outline-none resize-none"
        />
      </div>

      {/* Media Modal */}
      {mediaModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm">
          <div className="bg-white w-full max-w-4xl max-h-[80vh] rounded-3xl overflow-hidden flex flex-col shadow-2xl">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
              <h3 className="font-bold text-gray-900 uppercase tracking-widest text-sm">Kapak Görseli Seç</h3>
              <button type="button" onClick={() => setMediaModalOpen(false)} className="p-2 hover:bg-gray-100 rounded-xl transition-all">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-6">
              {imageMedia.length === 0 ? (
                <p className="text-center py-12 text-slate-600 italic">Medya kütüphanesi boş.</p>
              ) : (
                <div className="grid grid-cols-3 md:grid-cols-5 gap-3">
                  {imageMedia.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => { setFeaturedImage(item.url); setMediaModalOpen(false); }}
                      className={`relative aspect-square rounded-xl overflow-hidden border-2 transition-all ${
                        featuredImage === item.url ? "border-sky-500 ring-2 ring-sky-500" : "border-gray-100 hover:border-sky-300"
                      }`}
                    >
                      <img src={item.url} alt={item.name} className="w-full h-full object-cover" />
                      {featuredImage === item.url && (
                        <div className="absolute inset-0 bg-sky-500/20 flex items-center justify-center">
                          <Check className="w-6 h-6 text-sky-700" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </form>
  );
}
