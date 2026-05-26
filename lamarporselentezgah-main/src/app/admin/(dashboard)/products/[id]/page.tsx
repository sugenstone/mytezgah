import { prisma } from "@/lib/prisma";
import ProductForm from "@/components/admin/ProductForm";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const [product, categories, allMedia, surfacePresets] = await Promise.all([
    prisma.product.findUnique({
      where: { id },
      include: { images: true, categories: true },
    }),
    prisma.category.findMany({ orderBy: { name: "asc" } }),
    prisma.media.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.surfacePreset.findMany({ orderBy: { name: "asc" } }),
  ]);

  if (!product) notFound();

  return (
    <div className="container mx-auto">
      <ProductForm initialData={product} categories={categories} allMedia={allMedia} surfacePresets={surfacePresets} />
    </div>
  );
}
