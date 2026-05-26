import { prisma } from "@/lib/prisma";
import ProductForm from "@/components/admin/ProductForm";
import { createProduct } from "@/lib/actions/product";

export default async function NewProductPage() {
  const [brands, presets] = await Promise.all([
    prisma.brand.findMany({ where: { isActive: true }, select: { id: true, name: true } }),
    prisma.surfacePreset.findMany({ select: { id: true, name: true } }),
  ]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Yeni Ürün</h1>
        <p className="text-sm text-gray-400 mt-1">Ürün kataloğuna ekle</p>
      </div>
      <ProductForm brands={brands} presets={presets} action={createProduct} />
    </div>
  );
}
