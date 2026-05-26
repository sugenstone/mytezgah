import BrandForm from "@/components/admin/BrandForm";
import { createBrand } from "@/lib/actions/brand";

export default function NewBrandPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Yeni Marka</h1>
        <p className="text-sm text-gray-400 mt-1">Markalar kataloğuna ekle</p>
      </div>
      <BrandForm action={createBrand} />
    </div>
  );
}
