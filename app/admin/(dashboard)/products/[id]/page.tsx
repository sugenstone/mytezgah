import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import ProductForm from "@/components/admin/ProductForm";
import { updateProduct } from "@/lib/actions/product";

type Props = { params: Promise<{ id: string }> };

export default async function EditProductPage({ params }: Props) {
  const { id } = await params;

  const [product, brands, presets] = await Promise.all([
    prisma.product.findUnique({ where: { id } }),
    prisma.brand.findMany({ where: { isActive: true }, select: { id: true, name: true } }),
    prisma.surfacePreset.findMany({ select: { id: true, name: true } }),
  ]);

  if (!product) notFound();

  const action = updateProduct.bind(null, id);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Ürün Düzenle</h1>
        <p className="text-sm text-gray-400 mt-1">{product.name}</p>
      </div>
      <ProductForm product={product} brands={brands} presets={presets} action={action} />
    </div>
  );
}
