import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import SurfacePresetForm from "@/components/admin/SurfacePresetForm";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ id: string }> };

export default async function EditSurfacePresetPage({ params }: Props) {
  const { id } = await params;
  const [preset, allMedia] = await Promise.all([
    prisma.surfacePreset.findUnique({ where: { id } }),
    prisma.media.findMany({ orderBy: { createdAt: "desc" } }),
  ]);
  if (!preset) notFound();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Preset Düzenle</h1>
        <p className="text-sm text-gray-400 mt-1">{preset.name}</p>
      </div>
      <SurfacePresetForm preset={preset} allMedia={allMedia} />
    </div>
  );
}
