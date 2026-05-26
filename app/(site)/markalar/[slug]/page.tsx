import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

function parseJsonList<T>(val: string | null | undefined, fallback: T): T {
  if (!val) return fallback;
  try { return JSON.parse(val) as T; } catch { return fallback; }
}

export default async function BrandDetailPage({ params }: Props) {
  const { slug } = await params;

  const brand = await prisma.brand.findUnique({
    where: { slug, isActive: true },
    include: {
      products: {
        where: { isActive: true },
        orderBy: { createdAt: "desc" },
        include: { surfacePreset: { select: { name: true } } },
      },
    },
  });

  if (!brand) notFound();

  const features = parseJsonList<string[]>(brand.commonFeatures, []);
  const techDetails = parseJsonList<{ key: string; value: string }[]>(brand.commonTechnicalDetails, []);

  return (
    <>
      {/* Brand header */}
      <section className="shell py-16 border-b border-[var(--line)]">
        <div className="flex flex-col md:flex-row md:items-center gap-6">
          {brand.logo && (
            <div className="relative w-32 h-16 shrink-0">
              <Image src={brand.logo} alt={brand.name} fill className="object-contain object-left" sizes="128px" />
            </div>
          )}
          <div>
            <h1 className="text-3xl font-light text-[var(--foreground)]">{brand.name}</h1>
            {brand.description && (
              <p className="mt-2 text-[var(--muted)] max-w-2xl">{brand.description}</p>
            )}
            {brand.website && (
              <a
                href={brand.website}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block text-xs text-[var(--accent)] hover:underline"
              >
                {brand.website} →
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Features & Technical specs */}
      {(features.length > 0 || techDetails.length > 0) && (
        <section className="shell py-12 border-b border-[var(--line)]">
          <div className="grid md:grid-cols-2 gap-10">
            {features.length > 0 && (
              <div>
                <h2 className="text-sm font-semibold uppercase tracking-widest text-[var(--muted)] mb-5">
                  Ortak Özellikler
                </h2>
                <ul className="space-y-2.5">
                  {features.map((f, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-[var(--foreground)]">
                      <CheckCircle2 className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {techDetails.length > 0 && (
              <div>
                <h2 className="text-sm font-semibold uppercase tracking-widest text-[var(--muted)] mb-5">
                  Teknik Özellikler
                </h2>
                <dl className="divide-y divide-[var(--line)]">
                  {techDetails.map((d, i) => (
                    <div key={i} className="flex justify-between py-2.5 text-sm">
                      <dt className="text-[var(--muted)]">{d.key}</dt>
                      <dd className="font-medium text-[var(--foreground)]">{d.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Products */}
      <section className="shell py-16">
        <h2 className="text-lg font-medium text-[var(--foreground)] mb-8">
          {brand.products.length} ürün
        </h2>
        {brand.products.length === 0 ? (
          <p className="text-[var(--muted)]">Bu markada henüz ürün bulunmuyor.</p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {brand.products.map((product) => (
              <Link
                key={product.id}
                href={`/urunler/${product.slug}`}
                className="group bg-[var(--surface)] border border-[var(--line)] rounded-xl overflow-hidden hover:border-[var(--accent)]/50 transition-colors"
              >
                {product.mainImage ? (
                  <div className="relative aspect-[4/3] bg-neutral-100">
                    <Image
                      src={product.mainImage}
                      alt={product.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                ) : (
                  <div className="aspect-[4/3] bg-neutral-100 flex items-center justify-center">
                    <span className="text-4xl text-neutral-300">◻</span>
                  </div>
                )}
                <div className="p-5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-medium text-[var(--foreground)]">{product.name}</h3>
                    <div className="flex gap-1 shrink-0">
                      {product.isFeatured && (
                        <span className="text-xs bg-yellow-100 text-yellow-700 px-1.5 py-0.5 rounded">Öne Çıkan</span>
                      )}
                      {product.isNew && (
                        <span className="text-xs bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded">Yeni</span>
                      )}
                    </div>
                  </div>
                  {product.description && (
                    <p className="mt-2 text-sm text-[var(--muted)] line-clamp-2">{product.description}</p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
