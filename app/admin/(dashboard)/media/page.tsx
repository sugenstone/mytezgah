import { prisma } from "@/lib/prisma";
import MediaManager from "@/components/admin/MediaManager";

export default async function MediaPage() {
  const items = await prisma.media.findMany({
    orderBy: { createdAt: "desc" },
    select: { id: true, url: true, name: true, type: true, size: true },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Medya Kütüphanesi</h1>
        <p className="text-sm text-gray-400 mt-1">{items.length} dosya</p>
      </div>
      <MediaManager initialItems={items} />
    </div>
  );
}
