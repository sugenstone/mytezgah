import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Plus } from "lucide-react";
import DeleteButton from "@/components/admin/DeleteButton";
import { deleteProject } from "@/lib/actions/project";

export default async function ProjectsPage() {
  const projects = await prisma.project.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Projeler</h1>
          <p className="text-sm text-gray-400 mt-1">{projects.length} proje</p>
        </div>
        <Link
          href="/admin/projects/new"
          className="flex items-center gap-2 bg-[var(--accent)] text-white text-sm px-4 py-2.5 rounded-lg hover:opacity-90 transition-opacity"
        >
          <Plus size={16} />
          Yeni Proje
        </Link>
      </div>

      <div className="bg-[#1a1d27] border border-white/5 rounded-xl overflow-hidden">
        {projects.length === 0 ? (
          <div className="p-8 text-center text-gray-500 text-sm">
            Henüz proje eklenmedi.{" "}
            <Link href="/admin/projects/new" className="text-[var(--accent)] hover:underline">
              İlk projeyi ekle →
            </Link>
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/5">
                <th className="text-left px-5 py-3 text-gray-400 font-medium">Proje</th>
                <th className="text-left px-5 py-3 text-gray-400 font-medium">Konum</th>
                <th className="text-left px-5 py-3 text-gray-400 font-medium">Yıl</th>
                <th className="text-left px-5 py-3 text-gray-400 font-medium">Durum</th>
                <th className="px-5 py-3" />
              </tr>
            </thead>
            <tbody>
              {projects.map((project) => (
                <tr
                  key={project.id}
                  className="border-b border-white/5 last:border-0 hover:bg-white/2 transition-colors"
                >
                  <td className="px-5 py-3">
                    <Link
                      href={`/admin/projects/${project.id}`}
                      className="text-white hover:text-[var(--accent)] transition-colors font-medium"
                    >
                      {project.title}
                    </Link>
                    {project.isFeatured && (
                      <span className="ml-2 text-[10px] bg-yellow-500/10 text-yellow-400 px-1.5 py-0.5 rounded">
                        Öne Çıkan
                      </span>
                    )}
                  </td>
                  <td className="px-5 py-3 text-gray-400">{project.location ?? "—"}</td>
                  <td className="px-5 py-3 text-gray-400">{project.year ?? "—"}</td>
                  <td className="px-5 py-3">
                    <span
                      className={`inline-block px-2 py-0.5 rounded-full text-xs ${
                        project.isActive
                          ? "bg-green-500/10 text-green-400"
                          : "bg-gray-500/10 text-gray-400"
                      }`}
                    >
                      {project.isActive ? "Aktif" : "Pasif"}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        href={`/admin/projects/${project.id}`}
                        className="text-xs text-gray-400 hover:text-white transition-colors"
                      >
                        Düzenle
                      </Link>
                      <Link
                        href={`/galeri/${project.slug}`}
                        target="_blank"
                        className="text-xs text-gray-400 hover:text-white transition-colors"
                      >
                        Görüntüle
                      </Link>
                      <DeleteButton
                        id={project.id}
                        action={deleteProject}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
