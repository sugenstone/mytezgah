import { prisma } from "@/lib/prisma";
import SurfacePresetForm from "@/components/admin/SurfacePresetForm";

export const dynamic = "force-dynamic";

export default async function NewSurfacePresetPage() {
  const allMedia = await prisma.media.findMany({ orderBy: { createdAt: "desc" } });
  return <SurfacePresetForm allMedia={allMedia} />;
}
