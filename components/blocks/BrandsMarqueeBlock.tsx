import type { BrandMarqueeData } from "@/lib/blocks";
import { prisma } from "@/lib/prisma";

async function getActiveLogoBrands() {
  return prisma.brand.findMany({
    where: { isActive: true, logo: { not: null } },
    select: { id: true, name: true, logo: true, slug: true },
    orderBy: { name: "asc" },
  });
}

export default async function BrandsMarqueeBlock({
  data,
}: {
  data: BrandMarqueeData;
}) {
  const brands = await getActiveLogoBrands();
  if (brands.length === 0) return null;

  // Kesintisiz döngü için listeyi 3x tekrarla
  const repeated = [...brands, ...brands, ...brands];
  const speed = data.speed ?? 30;
  const duration = `${speed}s`;

  return (
    <section className="py-14 md:py-20 border-y border-[var(--line)] bg-[var(--surface)]">
      <div className="shell">
        {data.eyebrow && <span className="eyebrow mb-8 block">{data.eyebrow}</span>}

        {/* Marquee rail — overflow clip ayrı div'de olmalı */}
        <div className="overflow-hidden" style={{ maskImage: "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)" }}>
          <div className="flex">
            <ul
              className="flex shrink-0 items-center gap-14 md:gap-20 animate-marquee"
              style={{ animationDuration: duration }}
              aria-hidden="false"
            >
              {repeated.map((brand, i) => (
                <li key={`${brand.id}-${i}`} className="shrink-0 flex items-center">
                  <img
                    src={brand.logo!}
                    alt={brand.name}
                    className="h-14 md:h-16 w-auto object-contain opacity-80 hover:opacity-100 transition-opacity duration-300"
                    loading="lazy"
                  />
                </li>
              ))}
            </ul>

            {/* Görünmez ikinci kopya — kesintisiz döngü */}
            <ul
              className="flex shrink-0 items-center gap-14 md:gap-20 animate-marquee"
              style={{ animationDuration: duration }}
              aria-hidden="true"
            >
              {repeated.map((brand, i) => (
                <li key={`dup-${brand.id}-${i}`} className="shrink-0 flex items-center">
                  <img
                    src={brand.logo!}
                    alt=""
                    className="h-14 md:h-16 w-auto object-contain opacity-80"
                    loading="lazy"
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
