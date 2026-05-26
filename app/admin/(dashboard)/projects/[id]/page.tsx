import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import ProjectForm from "@/components/admin/ProjectForm";
import { updateProject } from "@/lib/actions/project";

type Props = { params: Promise<{ id: string }> };

export default async function EditProjectPage({ params }: Props) {
  const { id } = await params;
  const [project, brands, products] = await Promise.all([
    prisma.project.findUnique({ where: { id } }),
    prisma.brand.findMany({ where: { isActive: true }, orderBy: { name: "asc" }, select: { id: true, name: true, logo: true } }),
    prisma.product.findMany({ where: { isActive: true }, orderBy: { name: "asc" }, select: { id: true, name: true, mainImage: true, brandId: true } }),
  ]);
  if (!project) notFound();

  async function update(formData: FormData) {
    "use server";
    return updateProject(id, formData);
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Projeyi Düzenle</h1>
        <p className="text-sm text-gray-400 mt-1">{project.title}</p>
      </div>
      <ProjectForm project={project} action={update} brands={brands} products={products} />
    </div>
  );
}
