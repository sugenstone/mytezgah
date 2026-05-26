import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = await prisma.project.findUnique({ where: { slug } });
  if (!project) return { title: "Proje Bulunamadı" };
  return {
    title: `${project.metaTitle ?? project.title} | MyTezgah`,
    description: project.metaDescription ?? project.description ?? undefined,
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;

  const project = await prisma.project.findUnique({
    where: { slug, isActive: true },
  });

  if (!project) notFound();

  let extraImages: string[] = [];
  if (project.images) {
    try { extraImages = JSON.parse(project.images) as string[]; } catch { /* ignore */ }
  }

  const allImages = [
    ...(project.mainImage ? [project.mainImage] : []),
    ...extraImages,
  ];

  return (
    <div className="shell py-12">
      {/* Breadcrumb */}
      <nav className="text-xs text-[var(--muted)] mb-10 flex gap-2 items-center">
        <Link href="/" className="hover:text-[var(--foreground)]">Ana Sayfa</Link>
        <span>/</span>
        <Link href="/galeri" className="hover:text-[var(--foreground)]">Projeler</Link>
        <span>/</span>
        <span className="text-[var(--foreground)]">{project.title}</span>
      </nav>

      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
        {/* Gallery */}
        <div className="space-y-4">
          {project.mainImage ? (
            <div className="aspect-[4/3] overflow-hidden bg-[var(--surface-strong)]">
              <img
                src={project.mainImage}
                alt={project.title}
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <div className="aspect-[4/3] bg-[var(--surface-strong)] border border-[var(--line)] flex items-center justify-center text-[var(--muted)] text-sm">
              Görsel yok
            </div>
          )}
          {extraImages.length > 0 && (
            <div className="grid grid-cols-3 gap-3">
              {extraImages.map((img, i) => (
                <div key={i} className="aspect-square overflow-hidden bg-[var(--surface-strong)]">
                  <img src={img} alt={`${project.title} ${i + 2}`} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="space-y-8">
          <div>
            {project.location && (
              <p className="text-xs uppercase tracking-widest text-[var(--accent)] font-semibold">
                {project.location}
              </p>
            )}
            <h1 className="mt-2 text-3xl font-light text-[var(--foreground)]">{project.title}</h1>
            <div className="flex gap-2 mt-3">
              {project.year && (
                <span className="text-xs border border-[var(--line)] px-3 py-1 text-[var(--muted)] rounded-full">
                  {project.year}
                </span>
              )}
              {project.isFeatured && (
                <span className="text-xs bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full">
                  Öne Çıkan
                </span>
              )}
            </div>
          </div>

          {project.description && (
            <p className="text-[var(--muted)] leading-relaxed text-base">{project.description}</p>
          )}

          {project.content && (
            <div className="border-t border-[var(--line)] pt-6">
              <p className="text-[var(--muted)] leading-8 whitespace-pre-wrap text-sm">{project.content}</p>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <Link href="/teklif" className="btn-primary text-center">
              Teklif Al
            </Link>
            <Link href="/galeri" className="btn-secondary text-center">
              ← Tüm Projeler
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
