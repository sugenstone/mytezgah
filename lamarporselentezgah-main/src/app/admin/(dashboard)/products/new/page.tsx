import { prisma } from "@/lib/prisma";
import ProductForm from "@/components/admin/ProductForm";

export const dynamic = "force-dynamic";

export default async function NewProductPage() {
  const [categories, allMedia, surfacePresets] = await Promise.all([
    prisma.category.findMany(),
    prisma.media.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.surfacePreset.findMany({ orderBy: { name: "asc" } }),
  ]);

  return (
    <div className="container mx-auto">
      <ProductForm categories={categories} allMedia={allMedia} surfacePresets={surfacePresets} />
    </div>
  );
}
