import "dotenv/config";
import path from "path";
import { createClient } from "@libsql/client";
import { PrismaClient } from "@prisma/client";
import { PrismaLibSql } from "@prisma/adapter-libsql";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dbPath = path.resolve(__dirname, "../dev.db");
const dbUrl = `file:///${dbPath.replace(/\\/g, "/")}`;

const adapter = new PrismaLibSql({ url: dbUrl });
const prisma = new PrismaClient({ adapter });

const aboutUsData = {
  eyebrow: "Atölye hikayesi",
  title: "Porselen tezgah üretiminde 12 yıllık disiplin.",
  description:
    "2012'den bu yana İstanbul'dan Türkiye'nin dört bir yanına hizmet veren bir üretim atölyesi olarak çalışıyoruz. Her projede teknik doğruluk ve estetik tutarlılığı bir arada sunuyoruz.",
  image:
    "https://images.unsplash.com/photo-1556911220-bff31c812dba?q=80&w=1400&auto=format&fit=crop",
  ctaLabel: "Projelerimizi İncele",
  ctaHref: "/galeri",
  services: [
    {
      icon: "Ruler",
      title: "Ölçülendirme",
      description:
        "Mekana özel keşif yapıp kullanım alışkanlığını, evye ve ocak yerleşimini en başta netleştiriyoruz.",
      position: "left",
    },
    {
      icon: "Layers",
      title: "Porselen İşçiliği",
      description:
        "CNC destekli kesim ve kontrollü parlatma teknikleriyle porselen yüzeyi sahaya sorunsuz taşıyoruz.",
      position: "left",
    },
    {
      icon: "Shield",
      title: "Kalite Kontrol",
      description:
        "Her panel atölyeden çıkmadan önce sıkı kalite denetiminden geçer.",
      position: "left",
    },
    {
      icon: "Sparkles",
      title: "Estetik Danışmanlık",
      description:
        "Renk, doku ve kenar formu seçiminde profesyonel rehberlik sunuyoruz.",
      position: "right",
    },
    {
      icon: "Wrench",
      title: "Montaj",
      description:
        "Sahada hızlı, temiz ve hassas montajla tezgahı kullanıma hazır teslim ediyoruz.",
      position: "right",
    },
    {
      icon: "Headphones",
      title: "Satış Sonrası Destek",
      description:
        "Teslimden sonra da bakım ve ilave uygulamalar için aynı ekiple hizmet veriyoruz.",
      position: "right",
    },
  ],
  stats: [
    { icon: "Award", value: 12, label: "Yıllık Deneyim", suffix: "+" },
    { icon: "Home", value: 850, label: "Teslim Edilen Proje", suffix: "+" },
    { icon: "Users", value: 98, label: "Memnuniyet Oranı", suffix: "%" },
    { icon: "TrendingUp", value: 14, label: "Gün Ort. Teslim", suffix: "" },
  ],
  ctaBannerTitle: "Projeniz için keşif planlamalım",
  ctaBannerDescription:
    "Ölçü, malzeme tercihi veya montaj detayı fark etmeksizin bize ulaşın.",
  ctaBannerLabel: "Keşif Talebi",
  ctaBannerHref: "/teklif",
};

async function main() {
  // Atolye sayfasındaki mevcut blokları temizle
  const existing = await prisma.pageBlockOnPage.findMany({
    where: { page: "atolye" },
  });

  if (existing.length > 0) {
    console.log(`Mevcut ${existing.length} blok siliniyor...`);
    for (const row of existing) {
      const others = await prisma.pageBlockOnPage.count({
        where: { blockId: row.blockId },
      });
      if (others === 1) {
        await prisma.pageBlock.delete({ where: { id: row.blockId } });
      } else {
        await prisma.pageBlockOnPage.delete({
          where: { blockId_page: { blockId: row.blockId, page: "atolye" } },
        });
      }
    }
  }

  // about_us bloğu oluştur
  await prisma.pageBlock.create({
    data: {
      type: "about_us",
      data: JSON.stringify(aboutUsData),
      visible: true,
      pages: {
        create: [{ page: "atolye", order: 0 }],
      },
    },
  });

  console.log("✅ Atölye sayfasına about_us bloğu eklendi.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
