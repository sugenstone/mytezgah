import { prisma } from "@/lib/prisma";
import Image from "next/image";
import Link from "next/link";
import PageIntro from "@/components/PageIntro";
import PageBlockRenderer from "@/components/blocks/PageBlockRenderer";

export const dynamic = "force-dynamic";

export default async function MarkalarsPage() {
  const brands = await prisma.brand.findMany({
    where: { isActive: true },
    orderBy: { name: "asc" },
    include: { _count: { select: { products: true } } },
  });

  const staticIntro = (
    <PageIntro
      eyebrow="Koleksiyonlar"
      title="Markalar"
      description="Dünyaca tanınan seramik ve taş ürün markalarının Türkiye distribütörüyüz."
    />
  );

  return (
    <>
      <PageBlockRenderer page="markalar" fallback={staticIntro} />

      <section className="shell py-16">
        {brands.length === 0 ? (
          <p className="text-center text-[var(--muted)]">Yakında eklenecek…</p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {brands.map((brand) => (
              <Link
                key={brand.id}
                href={`/markalar/${brand.slug}`}
                className="group bg-[var(--surface)] border border-[var(--line)] rounded-xl p-6 hover:border-[var(--accent)]/50 transition-colors"
              >
                {brand.logo ? (
                  <div className="relative h-16 mb-5">
                    <Image
                      src={brand.logo}
                      alt={brand.name}
                      fill
                      className="object-contain object-left"
                      sizes="220px"
                    />
                  </div>
                ) : (
                  <div className="h-16 mb-5 flex items-center">
                    <span className="text-xl font-bold text-[var(--accent-deep)]">{brand.name}</span>
                  </div>
                )}
                {brand.description && (
                  <p className="text-sm text-[var(--muted)] line-clamp-2">{brand.description}</p>
                )}
                <p className="text-xs text-[var(--muted)] mt-3">
                  {brand._count.products} ürün
                </p>
              </Link>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
