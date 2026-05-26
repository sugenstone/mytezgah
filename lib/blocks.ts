// ─── Block type definitions ──────────────────────────────────────────────────

export type BlockType =
  | "hero"
  | "page_intro"
  | "content_image"
  | "grid"
  | "stats"
  | "process"
  | "contact"
  | "about_us"
  | "map"
  | "cta"
  | "brand_marquee";

export interface HeroData {
  title: string;
  subtitle: string;
  cta1Label: string;
  cta1Href: string;
  cta2Label: string;
  cta2Href: string;
  bgImage: string;
  /** Three.js sahne modu. "viewer" = ürün görüntüleyici (otomatik döner, kontrol yok) */
  scene?: "none" | "viewer";
  /** scene="viewer" olduğunda gösterilecek ürünün ID'si */
  sceneProductId?: string;
}

export interface PageIntroData {
  eyebrow: string;
  title: string;
  description?: string;
  aside?: string;
}

export interface ContentImageItem {
  name: string;
  summary: string;
  features: string[];
  image: string;
  imagePosition?: "left" | "right";
}

export interface ContentImageData {
  items: ContentImageItem[];
}

export interface GridItem {
  title: string;
  description?: string;
  image?: string;
  tag?: string;
  location?: string;
  detail?: string;
  href?: string;
}

export interface GridData {
  title?: string;
  subtitle?: string;
  columns?: 2 | 3 | 4;
  variant?: "card" | "highlight" | "project";
  items: GridItem[];
}

export interface StatItem {
  value: string;
  label: string;
}

export interface StatsData {
  items: StatItem[];
  variant?: "strip" | "bordered";
}

export interface ProcessStep {
  index: string;
  title: string;
  detail: string;
}

export interface ProcessData {
  title?: string;
  steps: ProcessStep[];
}

export interface ContactDetail {
  label: string;
  value: string;
}

export interface ContactData {
  eyebrow?: string;
  title?: string;
  details: ContactDetail[];
  showForm: boolean;
}

export interface AboutUsService {
  icon: string; // lucide icon name
  title: string;
  description: string;
  position: "left" | "right";
}

export interface AboutUsStat {
  icon: string; // lucide icon name
  value: number;
  label: string;
  suffix: string;
}

export interface AboutUsData {
  eyebrow?: string;
  title?: string;
  description?: string;
  image?: string;
  ctaLabel?: string;
  ctaHref?: string;
  services?: AboutUsService[];
  stats?: AboutUsStat[];
  ctaBannerTitle?: string;
  ctaBannerDescription?: string;
  ctaBannerLabel?: string;
  ctaBannerHref?: string;
}

export interface MapData {
  embedUrl?: string;     // Google Maps iframe src URL (manuel)
  lat?: number;          // koordinattan otomatik oluştur
  lng?: number;
  zoom?: number;         // harita yakınlığı 1-20, default 16
  title?: string;        // optional section eyebrow / label
  height?: number;       // iframe height in px, default 480
}

export interface CtaData {
  eyebrow?: string;
  title: string;
  description?: string;
  phone?: string;        // tel: href değeri (boşluksuz, örn. +905551234567)
  phoneLabel?: string;   // görüntülenecek telefon numarası
  ctaLabel?: string;     // ikincil buton metni
  ctaHref?: string;      // ikincil buton linki
  variant?: "dark" | "accent" | "light";
}

export interface BrandMarqueeData {
  /** Bölüm üstü küçük etiket */
  eyebrow?: string;
  /** Animasyon hızı (saniye/döngü, küçük = hızlı) */
  speed?: number;
}

export type BlockData =
  | HeroData
  | PageIntroData
  | ContentImageData
  | GridData
  | StatsData
  | ProcessData
  | ContactData
  | AboutUsData
  | MapData
  | CtaData
  | BrandMarqueeData;

export interface PageBlock {
  id: string;
  page: string;       // current page context (from assignment)
  pages: string[];    // all pages this block belongs to
  type: BlockType;
  order: number;      // order within current page
  data: BlockData;
  visible: boolean;
}

// ─── Page registry ───────────────────────────────────────────────────────────

export const PAGES: { key: string; label: string }[] = [
  { key: "home", label: "Ana Sayfa" },
  { key: "malzemeler", label: "Malzemeler" },
  { key: "galeri", label: "Galeri / Projeler" },
  { key: "hakkimizda", label: "Hakkımızda" },
  { key: "atolye", label: "Atölye" },
  { key: "iletisim", label: "İletişim" },
  { key: "markalar", label: "Markalar" },
  { key: "modeller", label: "Modeller" },
];

// ─── Block labels ─────────────────────────────────────────────────────────────

export const BLOCK_LABELS: Record<BlockType, string> = {
  hero: "Hero",
  page_intro: "Sayfa Başlığı",
  content_image: "İçerik + Görsel",
  grid: "Grid / Kart Listesi",
  stats: "İstatistik Şeridi",
  process: "Süreç Adımları",
  contact: "İletişim Formu",
  about_us: "Hakkımızda Bölümü",
  map: "Harita",
  cta: "Harekete Geçirici (CTA)",
  brand_marquee: "Marka Logoları Şeridi",
};

// ─── Default data per block type ─────────────────────────────────────────────

export const BLOCK_DEFAULTS: Record<BlockType, BlockData> = {
  hero: {
    title: "Başlık",
    subtitle: "Alt başlık",
    cta1Label: "Keşif planla",
    cta1Href: "/teklif",
    cta2Label: "Uygulamaları incele",
    cta2Href: "/galeri",
    bgImage: "",
    scene: "none",
    sceneProductId: "",
  } satisfies HeroData,
  page_intro: {
    eyebrow: "Bölüm etiketi",
    title: "Sayfa başlığı",
    description: "",
    aside: "",
  } satisfies PageIntroData,
  content_image: {
    items: [
      {
        name: "Malzeme adı",
        summary: "Kısa açıklama",
        features: ["Özellik 1", "Özellik 2"],
        image: "",
        imagePosition: "left",
      },
    ],
  } satisfies ContentImageData,
  grid: {
    title: "",
    columns: 3,
    variant: "card",
    items: [{ title: "Başlık", description: "Açıklama" }],
  } satisfies GridData,
  stats: {
    items: [{ value: "—", label: "Etiket" }],
    variant: "strip",
  } satisfies StatsData,
  process: {
    title: "",
    steps: [{ index: "01", title: "Adım", detail: "Açıklama" }],
  } satisfies ProcessData,
  contact: {
    eyebrow: "Atolye ve ofis",
    title: "Bize ulaşın",
    details: [{ label: "Telefon", value: "+90 555 000 00 00" }],
    showForm: true,
  } satisfies ContactData,
  about_us: {
    eyebrow: "Atölye hikayesi",
    title: "Porselen tezgah üretiminde yılların birikimi",
    description:
      "Porselen ve kuvars tezgah üretiminde uzmanlaşmış bir atölye olarak, her projede teknik doğruluk ve estetik tutarlılığı bir arada sunuyoruz.",
    image:
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?q=80&w=1400&auto=format&fit=crop",
    ctaLabel: "Projelerimizi İncele",
    ctaHref: "/galeri",
    services: [
      { icon: "Ruler", title: "Ölçülendirme", description: "Mekana özel keşif yapıp kullanım alışkanlığını en başta netleştiriyoruz.", position: "left" },
      { icon: "Layers", title: "Porselen İşçiliği", description: "CNC destekli kesim ve kontrollü parlatma teknikleriyle yüzeyi sahaya sorunsuz taşıyoruz.", position: "left" },
      { icon: "Shield", title: "Kalite Kontrol", description: "Her panel atölyeden çıkmadan önce sıkı kalite denetiminden geçer.", position: "left" },
      { icon: "Sparkles", title: "Estetik Danışmanlık", description: "Renk, doku ve kenar formu seçiminde profesyonel rehberlik sunuyoruz.", position: "right" },
      { icon: "Wrench", title: "Montaj", description: "Sahada hızlı, temiz ve hassas montajla tezgahı kullanıma hazır teslim ediyoruz.", position: "right" },
      { icon: "HeadphonesIcon", title: "Satış Sonrası Destek", description: "Teslimden sonra da bakım ve ilave uygulamalar için aynı ekiple hizmet veriyoruz.", position: "right" },
    ],
    stats: [
      { icon: "Award", value: 12, label: "Yıllık Deneyim", suffix: "+" },
      { icon: "Home", value: 850, label: "Teslim Edilen Proje", suffix: "+" },
      { icon: "Users", value: 98, label: "Memnuniyet Oranı", suffix: "%" },
      { icon: "TrendingUp", value: 14, label: "Gün Ort. Teslim", suffix: "" },
    ],
    ctaBannerTitle: "Projeniz için keşif planlayalım",
    ctaBannerDescription: "Ölçü, malzeme tercihi veya montaj detayı fark etmeksizin bize ulaşın.",
    ctaBannerLabel: "Keşif Talebi",
    ctaBannerHref: "/teklif",
  } satisfies AboutUsData,
  map: {
    lat: undefined,
    lng: undefined,
    zoom: 16,
    embedUrl: "",
    title: "Bizi ziyaret edin",
    height: 480,
  } satisfies MapData,
  brand_marquee: {
    eyebrow: "Çalıştığımız markalar",
    speed: 30,
  } satisfies BrandMarqueeData,
  cta: {
    eyebrow: "Ücretsiz keşif",
    title: "Projeniz için hemen arayın",
    description: "Ölçü almak, malzeme seçimi veya fiyat teklifi için ulaşın — aynı gün geri dönelim.",
    phone: "+905551234567",
    phoneLabel: "+90 555 123 45 67",
    ctaLabel: "Teklif formu",
    ctaHref: "/teklif",
    variant: "dark",
  } satisfies CtaData,
};

// ─── Helpers ──────────────────────────────────────────────────────────────────

export function parseBlock(raw: {
  id: string;
  type: string;
  data: string;
  visible: boolean;
  page?: string;
  pages?: string[];
  order?: number;
}): PageBlock {
  return {
    id: raw.id,
    page: raw.page ?? "",
    pages: raw.pages ?? [],
    type: raw.type as BlockType,
    order: raw.order ?? 0,
    data: JSON.parse(raw.data) as BlockData,
    visible: raw.visible,
  };
}
