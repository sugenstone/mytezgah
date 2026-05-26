import { prisma } from "@/lib/prisma";
import { Home, MapPin, Layers, LayoutGrid } from "lucide-react";
import HeroSettingsForm from "@/components/admin/HeroSettingsForm";
import ContactSettingsForm from "@/components/admin/ContactSettingsForm";
import PhilosophySettingsForm from "@/components/admin/PhilosophySettingsForm";
import GallerySettingsForm from "@/components/admin/GallerySettingsForm";

export default async function SettingsPage() {
  const [settingsArr, allMedia] = await Promise.all([
    prisma.setting.findMany(),
    prisma.media.findMany({ orderBy: { createdAt: "desc" } }),
  ]);

  const settings: Record<string, string> = Object.fromEntries(
    settingsArr.map((s) => [s.key, s.value])
  );

  return (
    <div className="space-y-12 max-w-5xl">
      <div>
        <h1 className="text-4xl font-light tracking-tighter text-gray-900">
          Sayfa <span className="font-bold">Ayarları.</span>
        </h1>
        <p className="text-slate-700 mt-2 font-medium">
          Sitedeki tüm metin ve içerikleri buradan anlık olarak güncelleyebilirsiniz.
        </p>
      </div>

      {/* Hero Section */}
      <div>
        <div className="flex items-center gap-3 mb-6">
          <Home className="w-5 h-5 text-sky-700" />
          <h2 className="text-sm font-bold text-gray-900 uppercase tracking-widest">
            Ana Sayfa Hero Bölümü
          </h2>
        </div>
        <HeroSettingsForm allMedia={allMedia} settings={settings} />
      </div>

      {/* Contact Section */}
      <div>
        <div className="flex items-center gap-3 mb-6">
          <MapPin className="w-5 h-5 text-sky-700" />
          <h2 className="text-sm font-bold text-gray-900 uppercase tracking-widest">
            İletişim Bilgileri
          </h2>
        </div>
        <ContactSettingsForm settings={settings} />
      </div>

      {/* Philosophy Section */}
      <div>
        <div className="flex items-center gap-3 mb-6">
          <Layers className="w-5 h-5 text-sky-700" />
          <h2 className="text-sm font-bold text-gray-900 uppercase tracking-widest">
            Felsefemiz Bölümü (Ana Sayfa)
          </h2>
        </div>
        <PhilosophySettingsForm settings={settings} allMedia={allMedia} />
      </div>

      {/* Gallery Section */}
      <div>
        <div className="flex items-center gap-3 mb-6">
          <LayoutGrid className="w-5 h-5 text-sky-700" />
          <h2 className="text-sm font-bold text-gray-900 uppercase tracking-widest">
            Galeri Bölümü (Ana Sayfa)
          </h2>
        </div>
        <GallerySettingsForm settings={settings} allMedia={allMedia} />
      </div>
    </div>
  );
}
