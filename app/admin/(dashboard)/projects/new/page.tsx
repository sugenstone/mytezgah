import { prisma } from "@/lib/prisma";
import ProjectForm from "@/components/admin/ProjectForm";
import { createProject } from "@/lib/actions/project";

export default async function NewProjectPage() {
  const [brands, products] = await Promise.all([
    prisma.brand.findMany({ where: { isActive: true }, orderBy: { name: "asc" }, select: { id: true, name: true, logo: true } }),
    prisma.product.findMany({ where: { isActive: true }, orderBy: { name: "asc" }, select: { id: true, name: true, mainImage: true, brandId: true } }),
  ]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Yeni Proje</h1>
        <p className="text-sm text-gray-400 mt-1">Galeri için yeni proje ekle</p>
      </div>
      <ProjectForm action={createProject} brands={brands} products={products} />
    </div>
  );
}
