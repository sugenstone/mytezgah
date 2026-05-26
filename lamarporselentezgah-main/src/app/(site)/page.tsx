import HeroSection from "@/components/site/HeroSection";
import { prisma } from "@/lib/prisma";
import HomeAnimatedSections from "@/components/site/HomeAnimatedSections";

export const dynamic = "force-dynamic";

const DEFAULT_HERO_IMAGE =
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop";

export default async function Home() {
  const [settingsArr, featuredPosts] = await Promise.all([
    prisma.setting.findMany(),
    prisma.blogPost.findMany({
      where: { published: true },
      orderBy: { createdAt: "desc" },
      take: 3,
      select: { id: true, slug: true, title: true, excerpt: true, featuredImage: true, createdAt: true },
    }),
  ]);
  const settings: Record<string, string> = Object.fromEntries(
    settingsArr.map((s) => [s.key, s.value])
  );

  const heroSmallTitle = settings["hero_small_title"] || "LAMAR PORSELEN YÜZEYLER";
  const heroMainTitle = settings["hero_main_title"] || "ZAMANSIZ";
  const heroBoldTitle = settings["hero_bold_title"] || "MÜKEMMELİYET.";
  const heroButtonText = settings["hero_button_text"] || "KOLEKSİYONU KEŞFET";
  const heroButtonUrl = settings["hero_button_url"] || "/urunler";
  const heroImage = settings["hero_image"] || DEFAULT_HERO_IMAGE;

  const philosophyLabel = settings["philosophy_label"] || "FELSEFEMİZ";
  const philosophyTitle = settings["philosophy_title"] || "Doğanın Gücü,";
  const philosophyBoldTitle = settings["philosophy_bold_title"] || "Teknolojinin Zekası.";
  const philosophyDesc = settings["philosophy_desc"] || "Lamar porselen yüzeyler, dünyanın en saf minerallerinin yüksek basınç ve sıcaklık altında yeniden form bulmasıyla oluşur. Ne bıçak izi bırakır, ne de sıcak bir tencerenin ateşinden korkar.";
  const philosophyStat1Value = settings["philosophy_stat1_value"] || "1200°C";
  const philosophyStat1Label = settings["philosophy_stat1_label"] || "Isı Direnci";
  const philosophyStat2Value = settings["philosophy_stat2_value"] || "%0.02";
  const philosophyStat2Label = settings["philosophy_stat2_label"] || "Su Emme Oranı";
  const philosophyImage = settings["philosophy_image"] || "";

  const galleryLabel = settings["gallery_label"] || "İLHAMIN MERKEZİ";
  const galleryTitle = settings["gallery_title"] || "Mekanların";
  const galleryBoldTitle = settings["gallery_bold_title"] || "Yeni Ruhu.";
  const galleryImage1 = settings["gallery_image1"] || "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=2070&auto=format&fit=crop";
  const galleryImage2 = settings["gallery_image2"] || "https://images.unsplash.com/photo-1620626011761-9963d7521476?q=80&w=2070&auto=format&fit=crop";
  const galleryImage3 = settings["gallery_image3"] || "https://images.unsplash.com/photo-1600607687940-467f4b6357bd?q=80&w=2070&auto=format&fit=crop";

  return (
    <main className="flex min-h-screen flex-col items-center justify-between bg-white overflow-hidden">
      {/* Cinematic Hero Section */}
      <HeroSection
        smallTitle={heroSmallTitle}
        mainTitle={heroMainTitle}
        boldTitle={heroBoldTitle}
        buttonText={heroButtonText}
        buttonUrl={heroButtonUrl}
        backgroundImage={heroImage}
      />

      <HomeAnimatedSections
        philosophyLabel={philosophyLabel}
        philosophyTitle={philosophyTitle}
        philosophyBoldTitle={philosophyBoldTitle}
        philosophyDesc={philosophyDesc}
        philosophyStat1Value={philosophyStat1Value}
        philosophyStat1Label={philosophyStat1Label}
        philosophyStat2Value={philosophyStat2Value}
        philosophyStat2Label={philosophyStat2Label}
        philosophyImage={philosophyImage}
        galleryLabel={galleryLabel}
        galleryTitle={galleryTitle}
        galleryBoldTitle={galleryBoldTitle}
        galleryImage1={galleryImage1}
        galleryImage2={galleryImage2}
        galleryImage3={galleryImage3}
        featuredPosts={featuredPosts}
      />
    </main>
  );
}
