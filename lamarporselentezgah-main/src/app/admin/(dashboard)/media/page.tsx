import { prisma } from "@/lib/prisma";
import { FolderOpen } from "lucide-react";
import MediaUploadButton from "@/components/admin/MediaUploadButton";
import MediaList from "@/components/admin/MediaList";

export default async function MediaPage() {
  const media = await prisma.media.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-12">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-black tracking-tighter text-gray-900 uppercase">Medya <span className="italic text-sky-700">Kütüphanesi.</span></h1>
          <p className="text-gray-900 mt-2 font-bold text-lg uppercase tracking-tight">Yüklenen tüm görseller ve dosyalar burada listelenir.</p>
        </div>
        <MediaUploadButton />
      </div>

      {media.length === 0 ? (
        <div className="bg-white p-24 rounded-3xl border-4 border-dashed border-gray-100 text-center shadow-inner flex flex-col items-center">
          <FolderOpen className="w-20 h-20 text-gray-200 mx-auto mb-6" />
          <h3 className="text-2xl font-black text-gray-900 uppercase tracking-tighter">Kütüphane Boş</h3>
          <p className="text-slate-700 mt-2 font-bold uppercase text-xs tracking-widest mb-8">Henüz herhangi bir medya dosyası yüklemediniz.</p>
          <MediaUploadButton />
        </div>
      ) : (
        <MediaList media={media} />
      )}
    </div>
  );
}
