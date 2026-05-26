import PageIntro from "@/components/PageIntro";
import PageBlockRenderer from "@/components/blocks/PageBlockRenderer";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { galleryItems } from "@/lib/site-content";

export const dynamic = "force-dynamic";

export default async function Galeri() {
  const projects = await prisma.project.findMany({
    where: { isActive: true },
    orderBy: [{ isFeatured: "desc" }, { createdAt: "desc" }],
  });

  const hasDbProjects = projects.length > 0;

  const pageIntroFallback = (
    <PageIntro
      eyebrow="Uygulama galerisi"
      title="Yüzey, mekânın ışığı ve dolap diliyle birlikte okunur."
      description="Seçili porselen ve kuvars uygulamalarımızdan oluşan bu galeri, farklı mutfak tiplerinde malzeme ve detay kararlarının nasıl sonuç verdiğini gösterir."
    />
  );

  return (
    <>
      <PageBlockRenderer page="galeri" fallback={pageIntroFallback} />

      {hasDbProjects ? (
        <section className="px-4 py-16 md:px-8">
          <div className="shell">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <Link
                  key={project.id}
                  href={`/galeri/${project.slug}`}
                  className="group overflow-hidden bg-[var(--surface-strong)] border border-[var(--line)] hover:shadow-xl transition-all duration-300"
                >
                  {project.mainImage && (
                    <div className="h-[22rem] overflow-hidden">
                      <div
                        className="h-full w-full bg-cover bg-center grayscale-[10%] transition-transform duration-700 group-hover:scale-105"
                        style={{
                          backgroundImage: `linear-gradient(180deg, rgba(28,28,28,0.02), rgba(28,28,28,0.15)), url(${project.mainImage})`,
                        }}
                      />
                    </div>
                  )}
                  <div className="p-7">
                    {project.location && (
                      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                        {project.location}
                      </p>
                    )}
                    <h3 className="mt-3 text-xl font-medium text-[var(--accent-deep)] group-hover:text-[var(--accent)] transition-colors">
                      {project.title}
                    </h3>
                    {project.description && (
                      <p className="mt-2.5 text-base leading-7 text-[var(--muted)] line-clamp-2">
                        {project.description}
                      </p>
                    )}
                    <p className="mt-4 text-xs font-semibold text-[var(--accent)] group-hover:underline">
                      İncele →
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : (
        <section className="px-4 py-16 md:px-8">
          <div className="shell">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {galleryItems.map((item) => (
                <article
                  key={item.title}
                  className="group overflow-hidden bg-[var(--surface-strong)] border border-[var(--line)] hover:shadow-lg transition-all duration-300"
                >
                  <div className="h-[22rem] overflow-hidden">
                    <div
                      className="h-full w-full bg-cover bg-center grayscale-[10%] transition-transform duration-700 group-hover:scale-105"
                      style={{ backgroundImage: `url(${item.image})` }}
                    />
                  </div>
                  <div className="p-7">
                    {item.tag && (
                      <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent)]">{item.tag}</p>
                    )}
                    <h3 className="mt-3 text-xl font-medium text-[var(--accent-deep)]">{item.title}</h3>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

