import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowUpRight,
  Box,
  ChevronRight,
  Droplets,
  Flame,
  Layers3,
  ShieldCheck,
  Sparkles,
  Sun,
} from "lucide-react";
import { Metadata } from "next";
import ProductGallery from "@/components/site/ProductGallery";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

interface TechnicalDetail {
  key: string;
  value: string;
}

function parseFeatureList(value: string | null | undefined): string[] {
  if (!value) return [];

  try {
    const parsed = JSON.parse(value);
    if (Array.isArray(parsed)) {
      return parsed.filter((item): item is string => typeof item === "string" && item.trim().length > 0);
    }
  } catch {}

  return value
    .split(/\r?\n|,/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function parseTechnicalDetails(value: string | null | undefined): TechnicalDetail[] {
  if (!value) return [];

  try {
    const parsed = JSON.parse(value);

    if (Array.isArray(parsed)) {
      return parsed
        .map((item) => {
          if (!item || typeof item !== "object") return null;

          const record = item as Record<string, unknown>;
          const key = typeof record.key === "string" ? record.key.trim() : "";
          const detailValue = typeof record.value === "string" ? record.value.trim() : "";

          if (!key || !detailValue) return null;
          return { key, value: detailValue };
        })
        .filter((item): item is TechnicalDetail => Boolean(item));
    }
  } catch {}

  return value
    .split(/\r?\n/)
    .map((line) => line.split(":"))
    .map(([key, ...rest]) => ({ key: key?.trim() ?? "", value: rest.join(":").trim() }))
    .filter((item) => item.key && item.value);
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await prisma.product.findUnique({ where: { slug } });

  if (!product) return { title: "Ürün Bulunamadı" };

  return {
    title: `${product.metaTitle || product.name} | Lamar Porselen`,
    description: product.metaDescription || product.description,
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;

  const product = await prisma.product.findUnique({
    where: { slug },
    include: {
      categories: true,
      images: true,
      surfacePreset: true,
    },
  });

  if (!product) {
    notFound();
  }

  const categoryIds = product.categories.map(c => c.id);
  const relatedProducts = await prisma.product.findMany({
    where: {
      categories: categoryIds.length > 0 ? { some: { id: { in: categoryIds } } } : undefined,
      id: { not: product.id },
    },
    include: {
      images: {
        take: 1,
        orderBy: { createdAt: "asc" },
      },
      categories: true,
    },
    orderBy: [
      { isFeatured: "desc" },
      { createdAt: "desc" },
    ],
    take: 3,
  });

  // Merge category-level and product-level features (all categories, then product-specific)
  const categoryFeatures = product.categories.flatMap(c => parseFeatureList((c as any).commonFeatures));
  const productFeatures = parseFeatureList(product.features);
  const featureList = [...categoryFeatures, ...productFeatures];

  // Merge category-level and product-level technical details (product overrides category if same key)
  const categoryTechDetails = product.categories.flatMap(c => parseTechnicalDetails((c as any).commonTechnicalDetails));
  const productTechDetails = parseTechnicalDetails(product.technicalDetails);
  const mergedTechKeys = new Set(productTechDetails.map(d => d.key));
  const technicalDetails = [
    ...categoryTechDetails.filter(d => !mergedTechKeys.has(d.key)),
    ...productTechDetails,
  ];
  const specItems = technicalDetails.length
    ? technicalDetails
    : [
        { key: "Kalınlık", value: "12 mm / 20 mm" },
        { key: "Plaka Boyutu", value: "3200 x 1600 mm" },
        { key: "Malzeme", value: "%100 doğal porselen" },
        { key: "Su Emme", value: "< %0.02" },
      ];
  const contentParagraphs = product.content?.split(/\n\s*\n/).filter((item) => item.trim()) ?? [];

  return (
    <main className="min-h-screen bg-linear-to-b from-stone-50 via-white to-stone-100/70 pt-28 pb-20 sm:pt-32 sm:pb-24">
      <div className="mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-10">
        <nav className="mb-8 flex flex-wrap items-center gap-2 text-[10px] font-black uppercase tracking-[0.24em] text-stone-500 sm:mb-10">
          <Link href="/" className="transition-colors hover:text-sky-800">Ana Sayfa</Link>
          <ChevronRight className="h-3 w-3" />
          <Link href="/urunler" className="transition-colors hover:text-sky-800">Koleksiyon</Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-stone-900">{product.name}</span>
        </nav>

        <section className="flex flex-col gap-10">
          <div className="w-full">
            <ProductGallery
              images={product.images}
              productName={product.name}
              isNew={product.isNew}
              mainImage={product.mainImage}
              preset={product.surfacePreset}
            />
          </div>

          <div className="w-full">
            <div className="space-y-6">
              <div className="border border-stone-200 bg-white px-5 py-6 shadow-sm sm:px-8 sm:py-7">
                <div className="mb-5 flex flex-wrap items-center gap-2 text-[10px] font-black uppercase tracking-[0.22em]">
                  {product.categories.map(cat => (
                    <span key={cat.id} className="bg-sky-100 px-3 py-2 text-sky-800">{cat.name}</span>
                  ))}
                  {product.isNew && <span className="bg-sky-100 px-3 py-2 text-sky-700">Yeni Seri</span>}
                  {product.surfacePreset && <span className="bg-stone-100 px-3 py-2 text-stone-600">3D Hazır</span>}
                </div>

                <h1 className="max-w-3xl text-3xl font-black uppercase tracking-tight text-stone-950 sm:text-5xl xl:text-6xl">
                  {product.name}
                </h1>

                {product.description && (
                  <p className="mt-5 max-w-2xl text-base leading-7 text-stone-600 sm:text-xl sm:leading-8">
                    {product.description}
                  </p>
                )}

                <div className="mt-6 flex flex-col gap-3 sm:mt-8">
                  <div className="border border-stone-200 bg-stone-50 px-4 py-4">
                    <p className="text-[10px] font-black uppercase tracking-[0.22em] text-stone-400">Sunum</p>
                    <p className="mt-2 text-sm font-bold text-stone-900">{product.surfacePreset ? "3D ve fotoğraf" : "Fotoğraf"}</p>
                  </div>
                  <div className="border border-stone-200 bg-stone-50 px-4 py-4">
                    <p className="text-[10px] font-black uppercase tracking-[0.22em] text-stone-400">Kategori</p>
                    <p className="mt-2 text-sm font-bold text-stone-900">{product.categories.map(c => c.name).join(", ") || "—"}</p>
                  </div>
                  <div className="border border-stone-200 bg-stone-50 px-4 py-4">
                    <p className="text-[10px] font-black uppercase tracking-[0.22em] text-stone-400">Teklif</p>
                    <p className="mt-2 text-sm font-bold text-stone-900">Projeye özel fiyatlandırma</p>
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:mt-8">
                  <Link
                    href="/teklif-al"
                    className="inline-flex w-full items-center justify-center gap-2 bg-stone-950 px-6 py-4 text-[10px] font-black uppercase tracking-[0.24em] text-white transition-all hover:bg-sky-800"
                  >
                    Bu Ürün İçin Teklif Al
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/urunler"
                    className="inline-flex w-full items-center justify-center border border-stone-200 bg-white px-6 py-4 text-[10px] font-black uppercase tracking-[0.24em] text-stone-700 transition-all hover:border-stone-950 hover:text-stone-950"
                  >
                    Koleksiyona Dön
                  </Link>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                {[
                  { icon: ShieldCheck, title: "Çizilmeye karşı güçlü", text: "Günlük kullanımda dayanıklı." },
                  { icon: Flame, title: "Isı ile uyumlu", text: "Direnci yüksek yüzey." },
                  { icon: Droplets, title: "Leke kontrolü", text: "Kolay temizlenebilir yüzey." },
                  { icon: Sun, title: "Renk stabilitesi", text: "UV'ye karşı kalıcı görünüm." },
                ].map((item) => (
                  <div key={item.title} className="border border-stone-200 bg-white px-4 py-4 shadow-sm sm:px-5 sm:py-5">
                    <item.icon className="h-5 w-5 text-sky-800" />
                    <h2 className="mt-4 text-sm font-black uppercase tracking-[0.14em] text-stone-900">{item.title}</h2>
                    <p className="mt-2 text-sm leading-6 text-stone-600">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mt-12 w-full flex flex-col gap-6 xl:mt-16 xl:gap-8">
          <div className="space-y-6">
            <div className="border border-stone-200 bg-white px-5 py-6 shadow-sm sm:px-8 sm:py-7">
              <div className="mb-6 flex items-center gap-3">
                <Sparkles className="h-5 w-5 text-sky-800" />
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.24em] text-stone-400">Tasarım Notu</p>
                  <h2 className="mt-1 text-2xl font-black tracking-tight text-stone-950">Malzemenin yüzey karakteri</h2>
                </div>
              </div>

              {contentParagraphs.length > 0 ? (
                <div className="space-y-4 text-[15px] leading-7 text-stone-600 sm:space-y-5 sm:leading-8">
                  {contentParagraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              ) : (
                <p className="text-[15px] leading-8 text-stone-600">
                  {product.name}, çağdaş iç mekanlarda güçlü bir yüzey ifadesi oluşturmak için seçildi. Dingin ton geçişleri,
                  yoğun kullanım alanlarına uygun porselen yapısı ve büyük ebatlı sunum dili ile mutfak, ada ve özel proje yüzeylerinde
                  dengeli bir sonuç verir.
                </p>
              )}
            </div>

            {featureList.length > 0 && (
              <div className="border border-stone-200 bg-linear-to-br from-stone-950 to-stone-900 px-5 py-6 text-white shadow-sm sm:px-8 sm:py-7">
                <div className="mb-6 flex items-center gap-3">
                  <Box className="h-5 w-5 text-sky-500" />
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-[0.24em] text-stone-400">Öne Çıkanlar</p>
                    <h2 className="mt-1 text-2xl font-black tracking-tight text-white">Bu seriyi öne çıkaran detaylar</h2>
                  </div>
                </div>
                <div className="flex flex-col gap-3">
                  {featureList.map((feature) => (
                    <div key={feature} className="border border-white/10 bg-white/5 px-4 py-4 backdrop-blur-sm">
                      <p className="text-sm font-semibold leading-6 text-stone-100">{feature}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div>
            <div className="border border-stone-200 bg-white px-5 py-6 shadow-sm sm:px-8 sm:py-7">
              <p className="text-[10px] font-black uppercase tracking-[0.24em] text-stone-400">Teknik Bilgiler</p>
              <h2 className="mt-2 text-2xl font-black tracking-tight text-stone-950">Proje kararını hızlandıran veriler</h2>

              <div className="mt-8 space-y-3">
                {specItems.map((spec) => (
                  <div key={`${spec.key}-${spec.value}`} className="flex items-center justify-between gap-4 border border-stone-200 bg-stone-50 px-4 py-4">
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-stone-500">{spec.key}</span>
                    <span className="text-right text-sm font-bold uppercase tracking-[0.05em] text-stone-900">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {relatedProducts.length > 0 && (
          <section className="mt-12 w-full sm:mt-16">
            <div className="mb-6 flex flex-col gap-3 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="flex items-center gap-2 text-sky-800">
                  <Layers3 className="h-4 w-4" />
                  <p className="text-[10px] font-black uppercase tracking-[0.24em]">Benzer Ürünler</p>
                </div>
                <h2 className="mt-2 text-2xl font-black tracking-tight text-stone-950 sm:text-3xl">Yakın alternatifler</h2>
              </div>
              <Link
                href="/urunler"
                className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.22em] text-stone-600 transition-colors hover:text-sky-800"
              >
                Tüm Koleksiyon
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="flex flex-col gap-4">
              {relatedProducts.map((item) => {
                const cover = item.mainImage || item.images[0]?.url || "/uploads/placeholder.jpg";

                return (
                  <Link
                    key={item.id}
                    href={`/urunler/${item.slug}`}
                    className="group overflow-hidden border border-stone-200 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
                  >
                    <div className="h-48 w-full relative overflow-hidden bg-stone-100 sm:h-64">
                      <img src={cover} alt={item.name} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                      <div className="absolute inset-0 bg-linear-to-t from-stone-950/45 via-transparent to-transparent" />
                      <div className="absolute left-4 top-4 bg-white/90 px-3 py-2 text-[10px] font-black uppercase tracking-[0.2em] text-stone-700">
                        {item.categories.map(c => c.name).join(" / ")}
                      </div>
                    </div>
                    <div className="space-y-3 px-5 py-5">
                      <h3 className="text-xl font-black uppercase tracking-tight text-stone-950">{item.name}</h3>
                      <p className="line-clamp-2 text-sm leading-6 text-stone-600">
                        {item.description || "Yüzey karakterini farklı bir ton ve doku dengesiyle keşfedin."}
                      </p>
                      <div className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.22em] text-sky-800">
                        Ürünü İncele
                        <ArrowUpRight className="h-4 w-4" />
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
