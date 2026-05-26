import { getSettings } from "@/lib/actions/settings";
import ContentEditor, { ContentData } from "@/components/admin/ContentEditor";
import {
  stats as staticStats,
  highlights as staticHighlights,
  materials as staticMaterials,
  featuredProjects as staticProjects,
  processSteps as staticProcessSteps,
} from "@/lib/site-content";

function tryParse<T>(json: string | undefined, fallback: T): T {
  if (!json) return fallback;
  try {
    return JSON.parse(json) as T;
  } catch {
    return fallback;
  }
}

export default async function IcerikPage() {
  const settings = await getSettings([
    "hero_title",
    "hero_subtitle",
    "hero_cta1",
    "hero_cta2",
    "hero_bg_image",
    "cms_stats",
    "cms_highlights",
    "cms_materials",
    "cms_featured_projects",
    "cms_process_steps",
  ]);

  const initial: ContentData = {
    hero: {
      title: settings["hero_title"] || "Mutfakta mimari etki yaratan porselen tezgahlar üretiyoruz.",
      subtitle: settings["hero_subtitle"] || "Özel ölçülendirme, rafine detay çözümü ve sahada temiz montaj disipliniyle porselen ve kuvars mutfak tezgahlarını anahtar teslim üretiyoruz.",
      cta1: settings["hero_cta1"] || "Keşif planla",
      cta2: settings["hero_cta2"] || "Uygulamaları incele",
      bgImage: settings["hero_bg_image"] || "https://images.unsplash.com/photo-1556911220-bff31c812dba?q=80&w=1400&auto=format&fit=crop",
    },
    stats: tryParse(settings["cms_stats"], staticStats),
    highlights: tryParse(settings["cms_highlights"], staticHighlights),
    materials: tryParse(settings["cms_materials"], staticMaterials),
    featuredProjects: tryParse(settings["cms_featured_projects"], staticProjects),
    processSteps: tryParse(settings["cms_process_steps"], staticProcessSteps),
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-bold text-white">İçerik Yönetimi</h1>
        <p className="text-sm text-gray-400 mt-1">
          Anasayfa içeriklerini buradan düzenleyin. Her bölüm ayrı kayıt edilir.
        </p>
      </div>
      <ContentEditor initial={initial} />
    </div>
  );
}
