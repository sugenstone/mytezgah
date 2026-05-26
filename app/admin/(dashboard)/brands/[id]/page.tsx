import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import BrandForm from "@/components/admin/BrandForm";
import { updateBrand } from "@/lib/actions/brand";

type Props = { params: Promise<{ id: string }> };

export default async function EditBrandPage({ params }: Props) {
  const { id } = await params;
  const brand = await prisma.brand.findUnique({ where: { id } });
  if (!brand) notFound();

  const action = updateBrand.bind(null, id);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Marka Düzenle</h1>
        <p className="text-sm text-gray-400 mt-1">{brand.name}</p>
      </div>
      <BrandForm brand={brand} action={action} />
    </div>
  );
}
