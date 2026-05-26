import { prisma } from "@/lib/prisma";
import SurfacePresetForm from "@/components/admin/SurfacePresetForm";

export const dynamic = "force-dynamic";

export default async function NewSurfacePresetPage() {
  const allMedia = await prisma.media.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Yeni Yüzey Preset</h1>
        <p className="text-sm text-gray-400 mt-1">3D görünüm için PBR malzeme parametreleri</p>
      </div>
      <SurfacePresetForm allMedia={allMedia} />
    </div>
  );
}
