import { prisma } from "@/lib/prisma";
import SettingsForm from "@/components/admin/SettingsForm";

export default async function SettingsPage() {
  const settings = await prisma.setting.findMany({
    orderBy: { key: "asc" },
    select: { key: true, value: true },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Sayfa Ayarları</h1>
        <p className="text-sm text-gray-400 mt-1">Site içeriğini buradan düzenleyin</p>
      </div>
      <SettingsForm settings={settings} />
    </div>
  );
}
