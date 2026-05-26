"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import TiptapEditor from "./TiptapEditor";
import ImageField from "./ImageField";

type Post = {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  content: string | null;
  mainImage: string | null;
  tags: string | null;
  authorName: string | null;
  isPublished: boolean;
  readTime: number | null;
  metaTitle: string | null;
  metaDescription: string | null;
};

type Props = {
  post?: Post;
  action: (formData: FormData) => Promise<{ error?: string; success?: boolean }>;
};

function toSlug(str: string) {
  return str
    .toLowerCase()
    .replace(/ğ/g, "g")
    .replace(/ü/g, "u")
    .replace(/ş/g, "s")
    .replace(/ı/g, "i")
    .replace(/ö/g, "o")
    .replace(/ç/g, "c")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

const inputCls =
  "w-full bg-[#13151f] border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder:text-gray-600 focus:outline-none focus:border-[var(--accent)]/50";
const labelCls = "block text-xs font-medium text-gray-400 mb-1.5";

export default function PostForm({ post, action }: Props) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const [title, setTitle] = useState(post?.title ?? "");
  const [slug, setSlug] = useState(post?.slug ?? "");
  const [isPublished, setIsPublished] = useState(post?.isPublished ?? false);

  function handleTitleChange(val: string) {
    setTitle(val);
    if (!post) setSlug(toSlug(val));
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    // isPublished checkbox value
    fd.set("isPublished", isPublished ? "true" : "false");
    startTransition(async () => {
      const result = await action(fd);
      if (result.error) {
        setError(result.error);
      } else {
        router.push("/admin/blog");
      }
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {error && (
        <div className="bg-red-500/10 border border-red-500/30 rounded-lg px-4 py-3 text-sm text-red-400">
          {error}
        </div>
      )}

      {/* --- Temel Bilgiler --- */}
      <section className="space-y-5">
        <h2 className="text-sm font-semibold text-[var(--accent)] uppercase tracking-wider">Temel Bilgiler</h2>

        <div>
          <label className={labelCls}>Başlık *</label>
          <input
            name="title"
            value={title}
            onChange={(e) => handleTitleChange(e.target.value)}
            className={inputCls}
            placeholder="Yazı başlığı"
            required
          />
        </div>

        <div>
          <label className={labelCls}>Slug *</label>
          <input
            name="slug"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            className={inputCls}
            placeholder="url-dostu-yazi-adi"
            required
          />
          <p className="mt-1 text-xs text-gray-600">Yalnızca küçük harf, rakam ve tire kullanın.</p>
        </div>

        <div>
          <label className={labelCls}>Özet</label>
          <textarea
            name="excerpt"
            defaultValue={post?.excerpt ?? ""}
            rows={3}
            className={inputCls}
            placeholder="Kısa bir özet (liste kartlarında gösterilir)"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={labelCls}>Yazar Adı</label>
            <input
              name="authorName"
              defaultValue={post?.authorName ?? "MyTezgah"}
              className={inputCls}
              placeholder="MyTezgah"
            />
          </div>
          <div>
            <label className={labelCls}>Okuma Süresi (dakika)</label>
            <input
              name="readTime"
              type="number"
              min={1}
              defaultValue={post?.readTime ?? ""}
              className={inputCls}
              placeholder="5"
            />
          </div>
        </div>

        <div>
          <label className={labelCls}>Etiketler</label>
          <input
            name="tags"
            defaultValue={
              post?.tags
                ? (() => {
                    try {
                      return (JSON.parse(post.tags) as string[]).join(", ");
                    } catch {
                      return post.tags;
                    }
                  })()
                : ""
            }
            className={inputCls}
            placeholder="porselen, mutfak, tasarım (virgülle ayırın)"
          />
          <p className="mt-1 text-xs text-gray-600">Virgülle ayrılmış etiketler JSON dizisine dönüştürülür.</p>
        </div>

        <div>
          <ImageField
            name="mainImage"
            label="Kapak Görseli"
            value={post?.mainImage ?? undefined}
          />
        </div>

        <label className="flex items-center gap-3 cursor-pointer">
          <div
            onClick={() => setIsPublished(!isPublished)}
            className={`relative w-11 h-6 rounded-full transition-colors ${
              isPublished ? "bg-[var(--accent)]" : "bg-white/10"
            }`}
          >
            <span
              className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${
                isPublished ? "translate-x-5" : ""
              }`}
            />
          </div>
          <span className="text-sm text-white">Yayınla</span>
          <input
            type="hidden"
            name="isPublished"
            value={isPublished ? "true" : "false"}
          />
        </label>
      </section>

      {/* --- İçerik --- */}
      <section className="space-y-3">
        <h2 className="text-sm font-semibold text-[var(--accent)] uppercase tracking-wider">İçerik</h2>
        <TiptapEditor name="content" initialValue={post?.content ?? ""} />
      </section>

      {/* --- SEO --- */}
      <section className="space-y-5">
        <h2 className="text-sm font-semibold text-[var(--accent)] uppercase tracking-wider">SEO</h2>
        <div>
          <label className={labelCls}>Meta Başlık</label>
          <input
            name="metaTitle"
            defaultValue={post?.metaTitle ?? ""}
            className={inputCls}
            placeholder="Boş bırakılırsa başlık kullanılır"
          />
        </div>
        <div>
          <label className={labelCls}>Meta Açıklama</label>
          <textarea
            name="metaDescription"
            defaultValue={post?.metaDescription ?? ""}
            rows={3}
            className={inputCls}
            placeholder="Arama motorlarında görünecek açıklama (max 160 karakter)"
            maxLength={160}
          />
        </div>
      </section>

      {/* --- Submit --- */}
      <div className="flex items-center gap-4 pb-10">
        <button
          type="submit"
          disabled={pending}
          className="bg-[var(--accent)] hover:bg-[var(--accent)]/80 disabled:opacity-50 text-white text-sm font-medium rounded-lg px-6 py-2.5 transition-colors"
        >
          {pending ? "Kaydediliyor…" : post ? "Güncelle" : "Yayınla"}
        </button>
        <button
          type="button"
          onClick={() => router.push("/admin/blog")}
          className="text-sm text-gray-400 hover:text-white transition-colors"
        >
          İptal
        </button>
      </div>
    </form>
  );
}
