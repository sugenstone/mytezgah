import "dotenv/config";
import path from "path";
import { PrismaClient } from "@prisma/client";
import { PrismaLibSql } from "@prisma/adapter-libsql";
import { hash } from "bcryptjs";

const dbPath = path.resolve(process.cwd(), "dev.db");
const dbUrl = `file:///${dbPath.replace(/\\/g, "/")}`;

const adapter = new PrismaLibSql({ url: dbUrl });
const prisma = new PrismaClient({ adapter });

async function main() {
  // Admin user
  const hashedPassword = await hash("Admin@2025", 12);
  await prisma.user.upsert({
    where: { email: "admin@mytezgah.com" },
    update: {},
    create: {
      email: "admin@mytezgah.com",
      name: "Admin",
      password: hashedPassword,
    },
  });
  console.log("✅ Admin kullanıcı oluşturuldu: admin@mytezgah.com / Admin@2025");

  // Site Settings
  const settings: { key: string; value: string }[] = [
    // Hero
    {
      key: "hero_title",
      value: "İstanbul merkezli porselen tezgah imalatı",
    },
    {
      key: "hero_subtitle",
      value:
        "Mutfakta mimari etki yaratan porselen tezgahlar üretiyoruz.",
    },
    {
      key: "hero_cta_primary",
      value: "Teklif Al",
    },
    {
      key: "hero_cta_secondary",
      value: "Koleksiyonu Keşfet",
    },
    {
      key: "hero_bg_image",
      value: "",
    },
    // About
    {
      key: "about_title",
      value: "Marka Hikayemiz",
    },
    {
      key: "about_description",
      value:
        "2012'den bu yana İstanbul'da porselen ve kuvars tezgah imalatında uzmanlaşıyoruz. Her projeyi mimarın vizyonunu yansıtan bir yüzey olarak ele alıyoruz.",
    },
    // Contact
    {
      key: "contact_address",
      value: "Bağcılar, İstanbul",
    },
    {
      key: "contact_phone",
      value: "+90 (212) 000 00 00",
    },
    {
      key: "contact_email",
      value: "info@mytezgah.com",
    },
    {
      key: "contact_hours",
      value: "Pzt–Cmt 09:00–18:00",
    },
    // Malzemeler page
    {
      key: "malzemeler_title",
      value: "Malzeme Rehberi",
    },
    {
      key: "malzemeler_description",
      value:
        "Projeleriniz için en uygun yüzey malzemesini seçmenize yardımcı oluyoruz. Porselen ve kuvarsın her detayını sizin için inceledik.",
    },
    // Modeller page
    {
      key: "modeller_title",
      value: "Model Kataloğu",
    },
    {
      key: "modeller_description",
      value:
        "Standart ve özel sipariş modellerimizle mutfak ve banyo projelerinize özgün çözümler sunuyoruz.",
    },
    // Hakkimizda page
    {
      key: "hakkimizda_title",
      value: "Hakkımızda",
    },
    {
      key: "hakkimizda_description",
      value:
        "Porselen tezgah üretiminde 10 yılı aşkın deneyimimizle İstanbul'dan Türkiye'nin dört bir yanına hizmet veriyoruz.",
    },
    // Galeri page
    {
      key: "galeri_title",
      value: "Proje Galerisi",
    },
    {
      key: "galeri_description",
      value:
        "Tamamladığımız projelerin bir bölümüne göz atın. Her yüzey, müşterilerimizin vizyonunu yansıtıyor.",
    },
    // WhatsApp
    {
      key: "whatsapp_number",
      value: "",
    },
    {
      key: "whatsapp_message",
      value: "Merhaba, bilgi almak istiyorum.",
    },
  ];

  for (const s of settings) {
    await prisma.setting.upsert({
      where: { key: s.key },
      update: { value: s.value },
      create: s,
    });
  }
  console.log(`✅ ${settings.length} ayar oluşturuldu.`);

  // Demo brand
  const brand = await prisma.brand.upsert({
    where: { slug: "lamar" },
    update: {},
    create: {
      name: "Lamar",
      slug: "lamar",
      description:
        "Porselen tezgah koleksiyonumuzun öncü markası. İtalyan tasarım anlayışıyla üretilen sürfeyler.",
      isActive: true,
    },
  });
  console.log("✅ Demo marka: Lamar");

  // Demo surface preset
  const preset = await prisma.surfacePreset.upsert({
    where: { id: "preset-default" },
    update: {},
    create: {
      id: "preset-default",
      name: "Parlak Porselen",
      description: "Yüksek parlaklık, düşük pürüzlülük — klasik porselen görünümü",
      roughness: 0.05,
      metalness: 0.0,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      reflectivity: 0.9,
      envMapIntensity: 1.5,
      normalScale: 0.2,
      displacementScale: 0.0,
      textureRepeat: 4.0,
      baseColor: "#f5f5f5",
      environment: "studio",
    },
  });

  // Demo product
  await prisma.product.upsert({
    where: { slug: "carrara-beyaz-porselen" },
    update: {},
    create: {
      name: "Carrara Beyaz Porselen",
      slug: "carrara-beyaz-porselen",
      description:
        "İtalyan Carrara mermerinin dokusunu taşıyan, dayanıklı porselen tezgah yüzeyi. Mutfak ve banyo projelerinde şıklık ve hijyen bir arada.",
      price: null,
      isFeatured: true,
      isNew: true,
      isActive: true,
      features: JSON.stringify([
        "Su ve leke dirençli yüzey",
        "UV dayanımlı",
        "Isıya karşı dayanıklı",
        "Antibakteriyal",
        "15 mm kalınlık",
      ]),
      technicalDetails: JSON.stringify([
        { key: "Kalınlık", value: "15 mm" },
        { key: "Boyut", value: "120×60 cm standart (özel kesim mevcut)" },
        { key: "Renk", value: "Beyaz / Gri damarlar" },
        { key: "Yüzey", value: "Mat / Parlak seçenekleri" },
        { key: "Menşei", value: "İtalya" },
      ]),
      brandId: brand.id,
      surfacePresetId: preset.id,
    },
  });
  console.log("✅ Demo ürün: Carrara Beyaz Porselen");

  // ── Page Blocks ──────────────────────────────────────────────────────────────
  // Önce tüm mevcut blokları temizle (idempotent yeniden çalışma için)
  await prisma.pageBlock.deleteMany({});

  const heroImage =
    "https://images.unsplash.com/photo-1556911220-bff31c812dba?q=80&w=1400&auto=format&fit=crop";

  const pageBlocks: {
    page: string;
    type: string;
    order: number;
    data: object;
  }[] = [
    // ── Ana Sayfa ──────────────────────────────────────────────────────────────
    {
      page: "home",
      type: "hero",
      order: 0,
      data: {
        title: "Mutfakta mimari etki yaratan porselen tezgahlar üretiyoruz.",
        subtitle:
          "Özel ölçülendirme, rafine detay çözümü ve sahada temiz montaj disipliniyle porselen ve kuvars mutfak tezgahlarını anahtar teslim üretiyoruz.",
        cta1Label: "Keşif planla",
        cta1Href: "/teklif",
        cta2Label: "Uygulamaları incele",
        cta2Href: "/galeri",
        bgImage: heroImage,
      },
    },
    {
      page: "home",
      type: "stats",
      order: 1,
      data: {
        variant: "strip",
        items: [
          { value: "12+", label: "yıllık imalat tecrübesi" },
          { value: "850+", label: "teslim edilen tezgah projesi" },
          { value: "14", label: "günde ortalama teslim planlaması" },
        ],
      },
    },
    {
      page: "home",
      type: "grid",
      order: 2,
      data: {
        title: "Sadece güzel değil, sahada sorunsuz işleyen uygulamalar.",
        subtitle:
          "Teknik kararlar ve estetik kararlar aynı masada verildiğinde mutfak daha temiz görünür, daha rahat kullanılır ve daha uzun ömürlü olur.",
        variant: "highlight",
        columns: 3,
        items: [
          {
            title: "Ölçülendirme ve keşif",
            description:
              "Mekana özel keşif yapıp kullanım alışkanlığını, evye ve ocak yerleşimini en başta netleştiriyoruz.",
          },
          {
            title: "Porselen panel işçiliği",
            description:
              "CNC destekli kesim, kontrollü parlatma ve kuru birleştirme teknikleriyle porselen yüzeyi sahaya sorunsuz taşıyoruz.",
          },
          {
            title: "Montaj sonrası destek",
            description:
              "Teslimden sonra da bakım, onarım ve ilave uygulamalar için aynı ekiple hizmet vermeye devam ediyoruz.",
          },
        ],
      },
    },
    {
      page: "home",
      type: "content_image",
      order: 3,
      data: {
        items: [
          {
            name: "Porselen",
            summary:
              "Ultra ince panel yapısı, sıfır emicilik ve geniş format seçenekleriyle ağırlıklı olarak çalıştığımız birincil malzememiz. UV'ye dayanıklı yapısıyla hem iç hem açık mutfaklarda uzun ömürlü sonuç verir.",
            features: ["UV dayanımlı", "Sıfır emicilik", "3–6 mm panel"],
            image:
              "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1400&auto=format&fit=crop",
            imagePosition: "right",
          },
          {
            name: "Kuvars",
            summary:
              "Homojen doku, yüksek çizilme direnci ve zengin renk skalasıyla belirli projelerde tercih ettiğimiz malzeme grubu. Yoğun kullanım ve net desen isteyen mutfaklarda güvenilir bir seçim.",
            features: ["Düşük emicilik", "Çizilme direnci", "Zengin doku seçenekleri"],
            image:
              "https://images.unsplash.com/photo-1600121848594-d8644e57abab?q=80&w=1400&auto=format&fit=crop",
            imagePosition: "left",
          },
        ],
      },
    },
    {
      page: "home",
      type: "process",
      order: 4,
      data: {
        steps: [
          { index: "01", title: "Keşif", detail: "Mekanı ölçüyor, kullanım senaryosunu ve porselen uygulama gereksinimlerini netleştiriyoruz." },
          { index: "02", title: "Tasarım", detail: "Renk, doku, kenar formu ve panel birleştirme detaylarını birlikte seçip projeyi kilitleriz." },
          { index: "03", title: "İmalat", detail: "Atölyede porselen panel kesimi, kalite kontrol ve paketleme sürecini tamamlıyoruz." },
          { index: "04", title: "Montaj", detail: "Sahada hızlı, temiz ve hassas montajla mutfağı kullanıma hazır teslim ediyoruz." },
        ],
      },
    },
    {
      page: "home",
      type: "grid",
      order: 5,
      data: {
        title: "Yüzey seçimini mekan karakteriyle eşleştiriyoruz.",
        variant: "project",
        columns: 3,
        items: [
          {
            title: "Minimal Ada Mutfak",
            location: "Nişantaşı",
            detail: "Açık ton porselen yüzey, gizli su oluğu ve ince profil kenar uygulaması.",
            image: "https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=1200&auto=format&fit=crop",
          },
          {
            title: "Doğal Tonlu Villa Mutfağı",
            location: "Beykoz",
            detail: "Büyük ölçekli ada, tam boy siperlik ve sıcak ahşap dolap uyumu — porselen yüzey.",
            image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb3?q=80&w=1200&auto=format&fit=crop",
          },
          {
            title: "Kompakt Şehir Dairesi",
            location: "Kadıköy",
            detail: "Dar planda maksimum kullanım için ultra ince porselen panel çözümü.",
            image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1200&auto=format&fit=crop",
          },
        ],
      },
    },

    // ── Malzemeler ─────────────────────────────────────────────────────────────
    {
      page: "malzemeler",
      type: "page_intro",
      order: 0,
      data: {
        eyebrow: "Yüzey rehberi",
        title: "Malzeme seçimi projenin temel kararıdır.",
        description:
          "Porselen ve kuvarsın teknik özelliklerini, uygulama alanlarını ve bakım gereksinimlerini detaylıca açıklıyoruz.",
      },
    },
    {
      page: "malzemeler",
      type: "content_image",
      order: 1,
      data: {
        items: [
          {
            name: "Porselen",
            summary:
              "Ultra ince panel yapısı, sıfır emicilik ve geniş format seçenekleriyle ağırlıklı olarak çalıştığımız birincil malzememiz. UV'ye dayanıklı yapısıyla hem iç hem açık mutfaklarda uzun ömürlü sonuç verir.",
            features: ["UV dayanımlı", "Sıfır emicilik", "3–6 mm panel", "Açık ve kapalı mekan"],
            image:
              "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1400&auto=format&fit=crop",
            imagePosition: "right",
          },
          {
            name: "Kuvars",
            summary:
              "Homojen doku, yüksek çizilme direnci ve zengin renk skalasıyla belirli projelerde tercih ettiğimiz malzeme grubu. Yoğun kullanım ve net desen isteyen mutfaklarda güvenilir bir seçim.",
            features: ["Düşük emicilik", "Çizilme direnci", "Zengin doku seçenekleri", "İç mekan"],
            image:
              "https://images.unsplash.com/photo-1600121848594-d8644e57abab?q=80&w=1400&auto=format&fit=crop",
            imagePosition: "left",
          },
        ],
      },
    },

    // ── Galeri ─────────────────────────────────────────────────────────────────
    {
      page: "galeri",
      type: "page_intro",
      order: 0,
      data: {
        eyebrow: "Seçili uygulamalar",
        title: "Tamamlanan projelerden örnekler.",
        description:
          "Her yüzey, müşterilerimizin vizyonunu yansıtıyor. Aşağıda tamamladığımız projelerden bir seçki bulacaksınız.",
      },
    },
    {
      page: "galeri",
      type: "grid",
      order: 1,
      data: {
        variant: "card",
        columns: 3,
        items: [
          { title: "Açık ton porselen uygulama", tag: "Villa mutfağı", image: "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?q=80&w=1200&auto=format&fit=crop" },
          { title: "Mat porselen ada tezgah", tag: "Modern loft", image: "https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=1200&auto=format&fit=crop" },
          { title: "Tam boy siperlik detayı", tag: "Butik proje", image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop" },
          { title: "Damarlı porselen yorumu", tag: "Premium seri", image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1200&auto=format&fit=crop" },
          { title: "Lineer mutfak çözümü", tag: "Şehir dairesi", image: "https://images.unsplash.com/photo-1449844908441-8829872d2607?q=80&w=1200&auto=format&fit=crop" },
          { title: "Mermer dokulu porselen yüzey", tag: "Yüksek segment", image: "https://images.unsplash.com/photo-1460317442991-0ec209397118?q=80&w=1200&auto=format&fit=crop" },
        ],
      },
    },

    // ── Hakkımızda ─────────────────────────────────────────────────────────────
    {
      page: "hakkimizda",
      type: "page_intro",
      order: 0,
      data: {
        eyebrow: "Atölye hikayesi",
        title: "Porselen tezgah üretiminde 12 yıllık disiplin.",
        description:
          "2012'den bu yana İstanbul'dan Türkiye'nin dört bir yanına hizmet veren bir üretim atölyesi olarak çalışıyoruz. Her projede teknik doğruluk ve estetik tutarlılığı bir arada sunuyoruz.",
        aside:
          "Atölyemizde CNC panel kesimi, profesyonel parlatma ekipmanları ve deneyimli montaj ekibiyle çalışıyoruz.",
      },
    },
    {
      page: "hakkimizda",
      type: "stats",
      order: 1,
      data: {
        variant: "bordered",
        items: [
          { value: "12+", label: "yıllık imalat tecrübesi" },
          { value: "850+", label: "teslim edilen tezgah projesi" },
          { value: "14", label: "günde ortalama teslim planlaması" },
          { value: "3", label: "uzman montaj ekibi" },
        ],
      },
    },
    {
      page: "hakkimizda",
      type: "grid",
      order: 2,
      data: {
        title: "Neden bizi seçmelisiniz?",
        variant: "highlight",
        columns: 3,
        items: [
          { title: "Ölçülendirme ve keşif", description: "Mekana özel keşif yapıp kullanım alışkanlığını, evye ve ocak yerleşimini en başta netleştiriyoruz." },
          { title: "Porselen panel işçiliği", description: "CNC destekli kesim, kontrollü parlatma ve kuru birleştirme teknikleriyle porselen yüzeyi sahaya sorunsuz taşıyoruz." },
          { title: "Montaj sonrası destek", description: "Teslimden sonra da bakım, onarım ve ilave uygulamalar için aynı ekiple hizmet vermeye devam ediyoruz." },
        ],
      },
    },

    // ── İletişim ───────────────────────────────────────────────────────────────
    {
      page: "iletisim",
      type: "page_intro",
      order: 0,
      data: {
        eyebrow: "Doğrudan iletişim",
        title: "Projenizi paylaşın, size net bir yol haritası çıkaralım.",
        description:
          "Ölçü, porselen renk tercihi, teslim süresi veya uygulama detayı fark etmeksizin, kısa bir özetle bize ulaşabilirsiniz.",
      },
    },
    {
      page: "iletisim",
      type: "contact",
      order: 1,
      data: {
        eyebrow: "Atölye ve ofis",
        title: "Bize ulaşın",
        details: [
          { label: "Telefon", value: "+90 555 123 45 67" },
          { label: "E-posta", value: "bilgi@mytezgah.com" },
          { label: "Atölye", value: "Endüstriyel Üretim Sanayisi No:45, İstanbul" },
          { label: "Çalışma", value: "Pazartesi – Cumartesi / 08:30 – 19:00" },
        ],
        showForm: true,
      },
    },

    // ── Markalar ───────────────────────────────────────────────────────────────
    {
      page: "markalar",
      type: "page_intro",
      order: 0,
      data: {
        eyebrow: "Koleksiyonlar",
        title: "Markalar",
        description:
          "Dünyaca tanınan seramik ve taş ürün markalarının Türkiye distribütörüyüz.",
      },
    },

    // ── Modeller ───────────────────────────────────────────────────────────────
    {
      page: "modeller",
      type: "page_intro",
      order: 0,
      data: {
        eyebrow: "Model kataloğu",
        title: "Standart ve özel sipariş modeller.",
        description:
          "Standart ve özel sipariş modellerimizle mutfak ve banyo projelerinize özgün çözümler sunuyoruz.",
      },
    },
  ];

  for (const block of pageBlocks) {
    await prisma.pageBlock.create({
      data: {
        type: block.type,
        data: JSON.stringify(block.data),
        visible: true,
        pages: {
          create: [{ page: block.page, order: block.order }],
        },
      },
    });
  }
  console.log(`✅ ${pageBlocks.length} sayfa bloğu oluşturuldu.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
