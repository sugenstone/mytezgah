import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import SurfacePresetForm from "@/components/admin/SurfacePresetForm";

export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function EditSurfacePresetPage({ params }: Props) {
  const { id } = await params;
  const [preset, allMedia] = await Promise.all([
    prisma.surfacePreset.findUnique({ where: { id } }),
    prisma.media.findMany({ orderBy: { createdAt: "desc" } }),
  ]);

  if (!preset) notFound();

  return <SurfacePresetForm preset={preset} allMedia={allMedia} />;
}
