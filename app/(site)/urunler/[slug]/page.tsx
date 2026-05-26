import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";
import ProductGallery from "@/components/site/ProductGallery";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;

  const product = await prisma.product.findUnique({
    where: { slug, isActive: true },
    include: {
      brand: { select: { name: true, slug: true, commonFeatures: true, commonTechnicalDetails: true } },
      surfacePreset: true,
      images: { select: { url: true, alt: true } },
    },
  });

  if (!product) notFound();

  // Additional images from media library
  const galleryImages = product.images.map((img) => ({ url: img.url, alt: img.alt ?? undefined }));

  function parseJsonList<T>(val: string | null | undefined, fallback: T): T {
    if (!val) return fallback;
    try { return JSON.parse(val) as T; } catch { return fallback; }
  }

  // Product-level features/specs
  const productFeatures = parseJsonList<string[]>(product.features, []);
  const productTechDetails = parseJsonList<{ key: string; value: string }[]>(product.technicalDetails, []);

  // Brand-level features/specs (common for all brand products)
  const brandFeatures = parseJsonList<string[]>(product.brand?.commonFeatures, []);
  const brandTechDetails = parseJsonList<{ key: string; value: string }[]>(product.brand?.commonTechnicalDetails, []);

  // Merge: brand first, then product-specific; product overrides brand tech details by key
  const features = [...brandFeatures, ...productFeatures];
  const productTechKeys = new Set(productTechDetails.map((d) => d.key));
  const technicalDetails = [
    ...brandTechDetails.filter((d) => !productTechKeys.has(d.key)),
    ...productTechDetails,
  ];

  return (
    <div className="shell py-12">
      {/* Breadcrumb */}
      <nav className="text-xs text-[var(--muted)] mb-8 flex gap-2 items-center">
        <Link href="/" className="hover:text-[var(--foreground)]">Ana Sayfa</Link>
        <span>/</span>
        {product.brand && (
          <>
            <Link href={`/markalar/${product.brand.slug}`} className="hover:text-[var(--foreground)]">
              {product.brand.name}
            </Link>
            <span>/</span>
          </>
        )}
        <span className="text-[var(--foreground)]">{product.name}</span>
      </nav>

      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
        {/* Gallery & 3D */}
        <ProductGallery
          images={galleryImages}
          mainImage={product.mainImage}
          productName={product.name}
          isNew={product.isNew}
          preset={product.surfacePreset
            ? {
                roughness: product.surfacePreset.roughness,
                metalness: product.surfacePreset.metalness,
                clearcoat: product.surfacePreset.clearcoat,
                clearcoatRoughness: product.surfacePreset.clearcoatRoughness,
                reflectivity: product.surfacePreset.reflectivity,
                envMapIntensity: product.surfacePreset.envMapIntensity,
                normalScale: product.surfacePreset.normalScale,
                displacementScale: product.surfacePreset.displacementScale,
                textureRepeat: product.surfacePreset.textureRepeat,
                baseColor: product.surfacePreset.baseColor,
                environment: product.surfacePreset.environment,
              }
            : null}
        />

        {/* Info */}
        <div className="space-y-8">
          <div>
            {product.brand && (
              <Link
                href={`/markalar/${product.brand.slug}`}
                className="text-xs uppercase tracking-widest text-[var(--accent)] font-semibold hover:underline"
              >
                {product.brand.name}
              </Link>
            )}
            <h1 className="mt-2 text-3xl font-light text-[var(--foreground)]">{product.name}</h1>
            <div className="flex gap-2 mt-3">
              {product.isFeatured && (
                <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-full">Öne Çıkan</span>
              )}
              {product.isNew && (
                <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">Yeni</span>
              )}
            </div>
          </div>

          {product.description && (
            <p className="text-[var(--muted)] leading-relaxed">{product.description}</p>
          )}

          {features.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold text-[var(--foreground)] mb-3">Özellikler</h3>
              <ul className="space-y-2">
                {features.map((f, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-[var(--muted)]">
                    <span className="mt-1 w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {technicalDetails.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold text-[var(--foreground)] mb-3">Teknik Detaylar</h3>
              <dl className="divide-y divide-[var(--line)]">
                {technicalDetails.map((d, i) => (
                  <div key={i} className="flex justify-between py-2.5 text-sm">
                    <dt className="text-[var(--muted)]">{d.key}</dt>
                    <dd className="text-[var(--foreground)] font-medium">{d.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <Link href="/teklif" className="btn-primary text-center">
              Teklif Al
            </Link>
            <Link href="/iletisim" className="btn-secondary text-center">
              İletişime Geç
            </Link>
          </div>
        </div>
      </div>

      {product.content && (
        <div className="mt-16 max-w-3xl">
          <h2 className="text-xl font-light text-[var(--foreground)] mb-6">Ürün Hakkında</h2>
          <p className="text-[var(--muted)] leading-relaxed whitespace-pre-wrap">{product.content}</p>
        </div>
      )}
    </div>
  );
}
