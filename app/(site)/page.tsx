import { prisma } from "@/lib/prisma";
import Link from "next/link";
import AnimateIn from "@/components/AnimateIn";
import PageBlockRenderer from "@/components/blocks/PageBlockRenderer";
import {
  featuredProjects as staticFeaturedProjects,
  highlights as staticHighlights,
  materials as staticMaterials,
  processSteps as staticProcessSteps,
  stats as staticStats,
} from "@/lib/site-content";
import { getSettings } from "@/lib/actions/settings";

export const dynamic = "force-dynamic";

function tryParse<T>(json: string | undefined, fallback: T): T {
  if (!json) return fallback;
  try { return JSON.parse(json) as T; } catch { return fallback; }
}

async function getFeaturedProducts() {
  try {
    return await prisma.product.findMany({
      where: { isFeatured: true, isActive: true },
      include: { brand: { select: { name: true } } },
      orderBy: { createdAt: "desc" },
      take: 3,
    });
  } catch {
    return [];
  }
}

export default async function Home() {
  const [featuredProducts, settings] = await Promise.all([
    getFeaturedProducts(),
    getSettings([
      "hero_title", "hero_subtitle", "hero_cta1", "hero_cta2", "hero_bg_image",
      "cms_stats", "cms_highlights", "cms_materials", "cms_featured_projects", "cms_process_steps",
    ]),
  ]);

  const heroTitle = settings["hero_title"] || "Mutfakta mimari etki yaratan porselen tezgahlar üretiyoruz.";
  const heroSubtitle = settings["hero_subtitle"] || "Özel ölçülendirme, rafine detay çözümü ve sahada temiz montaj disipliniyle porselen ve kuvars mutfak tezgahlarını anahtar teslim üretiyoruz.";
  const heroCta1 = settings["hero_cta1"] || "Keşif planla";
  const heroCta2 = settings["hero_cta2"] || "Uygulamaları incele";
  const heroBg = settings["hero_bg_image"] || "https://images.unsplash.com/photo-1556911220-bff31c812dba?q=80&w=1400&auto=format&fit=crop";

  const stats = tryParse(settings["cms_stats"], staticStats);
  const highlights = tryParse(settings["cms_highlights"], staticHighlights);
  const materials = tryParse(settings["cms_materials"], staticMaterials);
  const featuredProjects = tryParse(settings["cms_featured_projects"], staticFeaturedProjects);
  const processSteps = tryParse(settings["cms_process_steps"], staticProcessSteps);

  const staticFallback = (
    <>
      {/* ── HERO ────────────────────────────────────────────────── */}
      <section className="grid-lines relative overflow-hidden px-4 pb-20 pt-16 md:px-8 md:pb-28 md:pt-24">
        <div className="shell grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <AnimateIn>
            <span className="eyebrow">İstanbul merkezli porselen tezgah imalatı</span>
            <h1 className="section-title mt-7 max-w-[680px]">
              {heroTitle}
            </h1>
            <p className="section-copy mt-6 max-w-xl">
              {heroSubtitle}
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/teklif" className="btn-primary">
                {heroCta1}
              </Link>
              <Link href="/galeri" className="btn-secondary">
                {heroCta2}
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-6">
              {stats.map((item, i) => (
                <div
                  key={item.label ?? i}
                  className="rounded-md border border-[var(--line)] bg-transparent px-4 py-5 hover:bg-white/40 transition-colors"
                >
                  <p className="text-2xl font-light text-[var(--accent-deep)] md:text-3xl">{item.value}</p>
                  <p className="mt-2 text-[10px] uppercase font-semibold tracking-widest text-[#737373]">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </AnimateIn>

          <AnimateIn delay={0.1} scale className="relative z-10 hidden lg:block">
            <div className="relative overflow-hidden bg-white/20 p-4">
              <div
                className="h-[580px] bg-cover bg-center filter grayscale-[20%] contrast-125"
                style={{
                  backgroundImage: `linear-gradient(180deg, rgba(28,28,28,0.02), rgba(28,28,28,0.2)), url(${heroBg})`,
                }}
              />
              <div className="absolute left-10 top-10 max-w-[220px] bg-white/95 p-6 shadow-2xl">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--accent)]">Butik detay</p>
                <p className="mt-3 text-base font-medium leading-relaxed text-[var(--accent-deep)]">
                  Kenar formu, eviye entegrasyonu ve siperlik çözümü birlikte tasarlanır.
                </p>
              </div>
              <div className="absolute bottom-10 right-10 max-w-[220px] bg-[var(--accent-deep)] p-6 text-white shadow-2xl">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/50">Malzeme seçimi</p>
                <p className="mt-3 text-base font-medium leading-relaxed">Porselen ve kuvars yüzeylerde malzeme danışmanlığı.</p>
              </div>
            </div>
          </AnimateIn>
        </div>
      </section>

      {/* ── NEDEN BIZI SEÇMELİSİNİZ ────────────────────────────── */}
      <section className="px-4 py-20 md:px-8 md:py-28">
        <div className="shell">
          <div className="mb-12 grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end">
            <div>
              <span className="eyebrow">Üretim disiplini</span>
              <h2 className="section-title mt-5">
                Sadece güzel değil, sahada sorunsuz işleyen uygulamalar.
              </h2>
            </div>
            <p className="section-copy lg:pb-2">
              Teknik kararlar ve estetik kararlar aynı masada verildiğinde mutfak daha temiz
              görünür, daha rahat kullanılır ve daha uzun ömürlü olur.
            </p>
          </div>
          <div className="grid gap-4 lg:grid-cols-3">
            {highlights.map((item, i) => (
              <article
                key={item.title ?? i}
                className="flex flex-col rounded bg-transparent p-7 border border-[var(--line)] hover:bg-white/40 transition-colors"
              >
                <div className="mb-6 flex h-11 w-11 items-center justify-center border border-[var(--line)] bg-[var(--surface)] text-sm font-semibold text-[var(--accent)]">
                  0{i + 1}
                </div>
                <h3 className="text-lg font-medium text-[var(--accent-deep)]">{item.title}</h3>
                <p className="mt-3 text-base leading-7 text-[var(--muted)]">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── MALZEMELER ──────────────────────────────────────────── */}
      <section className="px-4 py-20 md:px-8 md:py-28">
        <div className="shell">
          <div className="mb-12">
            <span className="eyebrow">Yüzey seçenekleri</span>
            <h2 className="section-title mt-5">
              İki temel malzeme, sonsuz özelleştirme.
            </h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            {materials.map((item, index) => (
              <article
                key={item.name ?? index}
                className="overflow-hidden bg-[var(--surface-strong)] border border-[var(--line)] shadow-sm hover:shadow-xl transition-shadow"
              >
                <div
                  className="h-64 bg-cover bg-center filter grayscale-[10%]"
                  style={{
                    backgroundImage: `linear-gradient(180deg, rgba(28,28,28,0.02), rgba(28,28,28,0.15)), url(${item.image})`,
                  }}
                />
                <div className="p-7">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-3xl font-light text-[var(--accent-deep)]">{item.name}</h3>
                    <span className="mt-1 shrink-0 border border-[var(--line)] bg-transparent px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                      {index === 0 ? "Esnek tasarım" : "Maksimum dayanım"}
                    </span>
                  </div>
                  <p className="mt-4 text-base leading-7 text-[var(--muted)]">{item.summary}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.features.map((f) => (
                      <span
                        key={f}
                        className="border border-[var(--line)] px-3 py-1 text-sm font-medium text-[var(--muted)]"
                      >
                        {f}
                      </span>
                    ))}
                  </div>
                  <Link
                    href="/malzemeler"
                    className="mt-6 inline-flex items-center gap-1.5 text-base font-semibold uppercase tracking-wider text-[var(--accent)] hover:opacity-80 transition-opacity"
                  >
                    Tüm detayları gör →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── ÖNE ÇIKAN ÜRÜNLER (DB) ──────────────────────────────── */}
      {featuredProducts.length > 0 && (
        <section className="px-4 py-20 md:px-8 md:py-28 bg-[var(--surface)]">
          <div className="shell">
            <div className="mb-12 flex items-end justify-between gap-4">
              <div>
                <span className="eyebrow">Öne çıkan ürünler</span>
                <h2 className="section-title mt-5 max-w-2xl">
                  Koleksiyondan seçkiler.
                </h2>
              </div>
              <Link href="/markalar" className="shrink-0 text-base font-semibold text-[var(--accent)]">
                Tüm markalar →
              </Link>
            </div>
            <div className="grid gap-6 lg:grid-cols-3">
              {featuredProducts.map((product) => (
                <Link
                  key={product.id}
                  href={`/urunler/${product.slug}`}
                  className="group overflow-hidden bg-white border border-[var(--line)] shadow-sm hover:shadow-xl transition-shadow"
                >
                  {product.mainImage && (
                    <div className="h-60 overflow-hidden">
                      <div
                        className="h-full w-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                        style={{ backgroundImage: `url(${product.mainImage})` }}
                      />
                    </div>
                  )}
                  <div className="p-6">
                    {product.brand && (
                      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                        {product.brand.name}
                      </p>
                    )}
                    <h3 className="mt-2 text-xl font-medium text-[var(--accent-deep)]">{product.name}</h3>
                    {product.description && (
                      <p className="mt-2 text-sm leading-6 text-[var(--muted)] line-clamp-2">{product.description}</p>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── SÜREÇ ───────────────────────────────────────────────── */}
      <section className="px-4 py-20 md:px-8 md:py-28">
        <div className="shell">
          <div className="mb-12 grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end">
            <div>
              <span className="eyebrow">Proje akışımız</span>
              <h2 className="section-title mt-5">
                İlk ölçüden son silikona kadar kontrollü bir süreç.
              </h2>
            </div>
            <p className="section-copy lg:pb-2">
              Kullanıcı deneyimi yalnızca bitmiş fotoğraflarda değil, uygulamanın planlı
              ilerlemesinde de başlar.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, i) => (
              <article
                key={step.index ?? i}
                className="relative bg-transparent p-6 border border-[var(--line)] hover:bg-white/40 transition-colors"
              >
                <p className="text-xs font-medium tracking-[0.25em] text-[var(--accent)]">{step.index}</p>
                <h3 className="mt-5 text-xl font-medium text-[var(--accent-deep)]">{step.title}</h3>
                <p className="mt-3 text-base leading-7 text-[var(--muted)]">{step.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROJELERMİZ ─────────────────────────────────────────── */}
      <section className="px-4 py-20 md:px-8 md:py-28">
        <div className="shell">
          <div className="mb-12 flex items-end justify-between gap-4">
            <div>
              <span className="eyebrow">Seçili uygulamalar</span>
              <h2 className="section-title mt-5 max-w-2xl">
                Yüzey seçimini mekan karakteriyle eşleştiriyoruz.
              </h2>
            </div>
            <Link href="/galeri" className="shrink-0 text-base font-semibold text-[var(--accent)]">
              Tüm projeler →
            </Link>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {featuredProjects.map((project, i) => (
              <article
                key={project.title ?? i}
                className="group overflow-hidden bg-[var(--surface-strong)] border border-[var(--line)] shadow-sm hover:shadow-xl transition-shadow"
              >
                <div className="h-72 overflow-hidden">
                  <div
                    className="h-full w-full bg-cover bg-center filter grayscale-[10%] transition-transform duration-700 group-hover:scale-105"
                    style={{
                      backgroundImage: `linear-gradient(180deg, rgba(28,28,28,0.02), rgba(28,28,28,0.15)), url(${project.image})`,
                    }}
                  />
                </div>
                <div className="p-7 relative bg-[var(--surface-strong)]">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                    {project.location}
                  </p>
                  <h3 className="mt-3 text-2xl font-light text-[var(--accent-deep)]">{project.title}</h3>
                  <p className="mt-2.5 text-base leading-7 text-[var(--muted)]">{project.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────────────────────── */}
      <section className="px-4 pb-20 md:px-8 md:pb-28">
        <div className="shell overflow-hidden bg-[var(--accent-deep)] border border-[var(--line)] px-8 py-16 text-white md:px-16 md:py-20 relative">
          <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)", backgroundSize: "4rem 4rem" }}></div>
          <div className="grid gap-12 lg:grid-cols-[1fr_auto] lg:items-center relative z-10">
            <div>
              <div className="flex items-center gap-3 text-[var(--accent)] font-semibold text-[11px] tracking-[0.25em] uppercase">
                <div className="w-6 h-[1px] bg-[var(--accent)]"></div>
                Bir sonraki adım
              </div>
              <h2 className="mt-6 max-w-3xl text-3xl md:text-5xl font-light leading-snug text-white">
                Mutfağınıza uygun yüzeyi birlikte <strong className="font-semibold">belirleyelim.</strong>
              </h2>
              <p className="mt-6 max-w-xl text-base leading-8 text-[#a3a3a3]">
                Ölçülendirme, malzeme seçimi ve uygulama detayları için projenizi bize gönderin.
                Üretim takvimini ve fiyat aralığını net bir dille paylaşalım.
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row lg:flex-col lg:min-w-[280px]">
              <Link href="/teklif" className="btn-primary bg-white text-[var(--accent-deep)] border-white hover:bg-[#f0f0f0] whitespace-nowrap w-full">
                Teklif formu doldur
              </Link>
              <Link href="/iletisim" className="btn-ghost border-white/20 hover:border-white/50 hover:bg-white/5 whitespace-nowrap w-full">
                Atölye ile görüş
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );

  return (
    <PageBlockRenderer page="home" fallback={staticFallback} />
  );
}
