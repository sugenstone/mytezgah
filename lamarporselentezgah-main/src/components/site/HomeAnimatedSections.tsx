"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Newspaper, ShieldCheck, Flame, Droplets, Sun } from "lucide-react";

type BlogPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  featuredImage: string | null;
  createdAt: Date;
};

const features = [
  { icon: ShieldCheck, title: "Çizilmez", desc: "Elmas sertliğindeki yüzey bıçak darbelerinden etkilenmez." },
  { icon: Flame, title: "Yanmaz", desc: "Doğrudan ateş ve yüksek ısıya tam direnç gösterir." },
  { icon: Droplets, title: "Leke Tutmaz", desc: "Gözeneksiz yapısı sayesinde asit ve kimyasallara dayanıklıdır." },
  { icon: Sun, title: "UV Dayanımlı", desc: "Güneş ışığı altında rengi asla solmaz, ilk günkü gibi kalır." },
];

interface HomeAnimatedSectionsProps {
  philosophyLabel?: string;
  philosophyTitle?: string;
  philosophyBoldTitle?: string;
  philosophyDesc?: string;
  philosophyStat1Value?: string;
  philosophyStat1Label?: string;
  philosophyStat2Value?: string;
  philosophyStat2Label?: string;
  philosophyImage?: string;
  galleryLabel?: string;
  galleryTitle?: string;
  galleryBoldTitle?: string;
  galleryImage1?: string;
  galleryImage2?: string;
  galleryImage3?: string;
  featuredPosts?: BlogPost[];
}

export default function HomeAnimatedSections({
  philosophyLabel = "FELSEFEMİZ",
  philosophyTitle = "Doğanın Gücü,",
  philosophyBoldTitle = "Teknolojinin Zekası.",
  philosophyDesc = "Lamar porselen yüzeyler, dünyanın en saf minerallerinin yüksek basınç ve sıcaklık altında yeniden form bulmasıyla oluşur. Ne bıçak izi bırakır, ne de sıcak bir tencerenin ateşinden korkar.",
  philosophyStat1Value = "1200°C",
  philosophyStat1Label = "Isı Direnci",
  philosophyStat2Value = "%0.02",
  philosophyStat2Label = "Su Emme Oranı",
  philosophyImage = "",
  galleryLabel = "İLHAMIN MERKEZİ",
  galleryTitle = "Mekanların",
  galleryBoldTitle = "Yeni Ruhu.",
  galleryImage1 = "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=2070&auto=format&fit=crop",
  galleryImage2 = "https://images.unsplash.com/photo-1620626011761-9963d7521476?q=80&w=2070&auto=format&fit=crop",
  galleryImage3 = "https://images.unsplash.com/photo-1600607687940-467f4b6357bd?q=80&w=2070&auto=format&fit=crop",
  featuredPosts = [],
}: HomeAnimatedSectionsProps) {
  return (
    <>
      <section className="w-full bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-10">
          <div className="mb-14 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <span className="mb-5 block text-[10px] font-black uppercase tracking-[0.34em] text-sky-800">Yüzey Felsefesi</span>
              <h2 className="max-w-5xl text-4xl font-light tracking-[-0.05em] text-stone-950 sm:text-6xl xl:text-7xl leading-[0.92]">
                Malzemeyi sadece güçlü değil,
                <span className="block font-black italic text-stone-700">mekanla uyumlu ve kalıcı hale getiriyoruz.</span>
              </h2>
            </div>
            <div className="lg:col-span-4 lg:pl-8">
              <p className="text-sm leading-7 text-stone-600 sm:text-base sm:leading-8">
                Lamar koleksiyonu; mimari sadelik, yüksek yüzey dayanımı ve çağdaş kullanım ihtiyaçlarını tek çizgide buluşturur.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative border border-stone-200 bg-stone-50 p-6 sm:p-8 lg:col-span-5"
            >
              <div className="absolute right-6 top-4 text-[88px] font-black tracking-[-0.08em] text-stone-200 sm:text-[120px]">01</div>
              <span className="mb-4 block text-[10px] font-black uppercase tracking-[0.3em] text-sky-800">{philosophyLabel}</span>
              <h2 className="mb-6 text-4xl font-light tracking-[-0.05em] text-stone-950 sm:text-5xl leading-tight">
                {philosophyTitle} <br />
                <span className="font-black">{philosophyBoldTitle}</span>
              </h2>
              <p className="mb-10 max-w-xl text-base leading-8 text-stone-600 sm:text-lg">
                {philosophyDesc}
              </p>
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <div className="border border-stone-200 bg-white p-4 sm:p-5">
                  <h4 className="mb-2 text-3xl font-black tracking-tight text-stone-950">{philosophyStat1Value}</h4>
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-stone-500">{philosophyStat1Label}</p>
                </div>
                <div className="border border-stone-200 bg-white p-4 sm:p-5">
                  <h4 className="mb-2 text-3xl font-black tracking-tight text-stone-950">{philosophyStat2Value}</h4>
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-stone-500">{philosophyStat2Label}</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative overflow-hidden lg:col-span-7"
            >
              <div className="grid h-full grid-cols-1 gap-4 md:grid-cols-5">
                <div className="relative min-h-80 overflow-hidden md:col-span-3 lg:min-h-140">
                  <img
                    src={philosophyImage || "https://images.unsplash.com/photo-1556912177-d0234a2e8870?q=80&w=2070&auto=format&fit=crop"}
                    alt="Lamar Porselen Detay"
                    className="h-full w-full object-cover transition-transform duration-1000 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-stone-950/40 via-transparent to-transparent" />
                </div>
                <div className="grid gap-4 md:col-span-2">
                  <div className="bg-stone-950 p-6 text-white">
                    <p className="text-[10px] font-black uppercase tracking-[0.24em] text-sky-300">Malzeme Karakteri</p>
                    <h3 className="mt-4 text-2xl font-black tracking-tight">Yoğun kullanım alanları için sakin ama güçlü yüzeyler.</h3>
                    <p className="mt-4 text-sm leading-7 text-stone-300">
                      Çizgi netliği, düşük gözenek ve uzun ömürlü görünüm tek yüzeyde birleşir.
                    </p>
                  </div>
                  <div className="border border-stone-200 bg-stone-50 p-6">
                    <p className="text-[10px] font-black uppercase tracking-[0.24em] text-stone-500">Kullanım Alanları</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {[
                        "Mutfak",
                        "Ada",
                        "Banyo",
                        "Duvar Kaplama",
                      ].map((tag) => (
                        <span key={tag} className="bg-white px-3 py-2 text-[10px] font-black uppercase tracking-[0.18em] text-stone-700">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="w-full overflow-hidden bg-stone-950 py-24 text-white sm:py-28">
        <div className="mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-10">
          <div className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <span className="mb-4 block text-[10px] font-black uppercase tracking-[0.34em] text-sky-500">Teknik Üstünlük</span>
              <h2 className="text-4xl font-light tracking-[-0.05em] sm:text-5xl xl:text-6xl">
                Günlük yaşamın temposuna uyum sağlayan,
                <span className="block font-black italic text-sky-300">mimari olarak sakin yüzey sistemi.</span>
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-stone-300 sm:text-base">
              Dayanım verileri yalnızca teknik bir iddia değil, tasarım kararını kolaylaştıran gerçek kullanım avantajına dönüşür.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {features.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="group border border-white/10 bg-white/5 p-6 transition-colors hover:bg-white/9"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center bg-sky-500/10 transition-transform duration-500 group-hover:scale-110">
                  <item.icon className="h-7 w-7 text-sky-500" />
                </div>
                <h4 className="mb-3 text-sm font-black uppercase tracking-[0.22em]">{item.title}</h4>
                <p className="text-sm leading-7 text-stone-300">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-10">
          <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <span className="mb-4 block text-[10px] font-black uppercase tracking-[0.3em] text-sky-800">{galleryLabel}</span>
              <h2 className="text-4xl font-light tracking-[-0.05em] text-stone-950 sm:text-6xl leading-tight">
                {galleryTitle}{" "}
                <span className="font-black italic underline decoration-sky-500 underline-offset-8">{galleryBoldTitle}</span>
              </h2>
            </div>
            <Link
              href="/urunler"
              className="inline-flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.24em] text-stone-700 transition-all hover:text-sky-800"
            >
              Tüm Koleksiyonu Gör
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:auto-rows-[280px]">
            <div className="group relative overflow-hidden lg:col-span-7 lg:row-span-2">
              <img
                src={galleryImage1}
                className="h-full w-full object-cover transition-transform duration-[2s] group-hover:scale-105"
                alt="Lamar uygulama alanı"
              />
              <div className="absolute inset-0 bg-linear-to-t from-stone-950/70 via-stone-950/10 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                <p className="mb-2 text-[10px] font-black uppercase tracking-[0.24em] text-sky-300">Proje Vitrini</p>
                <h3 className="text-2xl font-black uppercase tracking-tight text-white sm:text-3xl">Ada mutfaklarda sakin lüks hissi</h3>
                <p className="mt-3 max-w-md text-sm leading-7 text-stone-200">Büyük ebat, düşük gözenek ve güçlü görsel akış ile premium mekan senaryolarına uyum sağlar.</p>
              </div>
            </div>

            <div className="group relative overflow-hidden lg:col-span-5">
              <img
                src={galleryImage2}
                className="h-full w-full object-cover transition-transform duration-[2s] group-hover:scale-105"
                alt="Lamar detay görünümü"
              />
              <div className="absolute inset-0 bg-linear-to-t from-stone-950/50 to-transparent" />
            </div>

            <div className="grid gap-4 lg:col-span-5 lg:grid-cols-2">
              <div className="group relative overflow-hidden">
                <img
                  src={galleryImage3}
                  className="h-full w-full object-cover transition-transform duration-[2s] group-hover:scale-105"
                  alt="Lamar iç mekan uygulaması"
                />
                <div className="absolute inset-0 bg-linear-to-t from-stone-950/50 to-transparent" />
              </div>
              <div className="border border-stone-200 bg-stone-50 p-6">
                <p className="text-[10px] font-black uppercase tracking-[0.24em] text-stone-500">Neden Lamar</p>
                <h3 className="mt-4 text-2xl font-black tracking-tight text-stone-950">Tek yüzeyde tasarım, bakım kolaylığı ve uzun ömür.</h3>
                <p className="mt-4 text-sm leading-7 text-stone-600">
                  Koleksiyon, mimar ve son kullanıcı için karar sürecini sadeleştiren görsel netlik ve teknik güven sunar.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-stone-50 py-24 sm:py-32">
        <div className="mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-10">
          <div className="mb-14 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="mb-4 block text-[10px] font-black uppercase tracking-[0.3em] text-sky-800">Lifestyle & Design</span>
              <h2 className="text-4xl font-light tracking-[-0.05em] text-stone-950 sm:text-6xl">
              Lamar <span className="font-bold italic">Journal.</span>
              </h2>
            </div>
            <Link href="/blog" className="inline-flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.24em] text-stone-700 hover:text-sky-800">
              Tüm Yazılar
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          {featuredPosts.length === 0 ? (
            <div className="border border-stone-200 bg-white py-20 text-center">
              <p className="text-sm uppercase tracking-[0.24em] text-stone-400">Yeni Hikayeler Yakında...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {featuredPosts.map((post) => (
                <Link key={post.id} href={`/blog/${post.slug}`} className="group border border-stone-200 bg-white p-4 shadow-[0_24px_80px_-56px_rgba(17,24,39,0.18)] transition-all hover:-translate-y-1">
                  <div className="relative mb-6 aspect-16/10 overflow-hidden bg-stone-50">
                    {post.featuredImage ? (
                      <img
                        src={post.featuredImage}
                        alt={post.title}
                        className="h-full w-full object-cover transition-transform duration-[2s] group-hover:scale-105"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center bg-stone-100">
                        <Newspaper className="h-12 w-12 text-stone-300" />
                      </div>
                    )}
                    <div className="absolute inset-0 flex items-center justify-center bg-white/80 text-[10px] font-black uppercase tracking-[0.3em] text-stone-950 opacity-0 transition-opacity group-hover:opacity-100 backdrop-blur-sm">
                      Devamını Oku
                    </div>
                  </div>
                  <div className="mb-4 flex items-center gap-4">
                    <span className="text-[9px] font-black uppercase tracking-[0.2em] text-sky-800">Journal</span>
                    <span className="h-px w-8 bg-stone-200"></span>
                    <span className="text-[9px] font-black uppercase tracking-[0.2em] text-stone-500">
                      {new Date(post.createdAt).toLocaleDateString("tr-TR", { month: "long", year: "numeric" })}
                    </span>
                  </div>
                  <h4 className="mb-4 text-xl font-black tracking-tight text-stone-950 transition-colors group-hover:text-sky-800">
                    {post.title}
                  </h4>
                  {post.excerpt && (
                    <p className="line-clamp-3 text-sm leading-7 text-stone-600">{post.excerpt}</p>
                  )}
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="w-full border-t border-stone-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-10">
          <div className="flex flex-wrap items-center justify-between gap-8 opacity-40 grayscale contrast-125">
            <span className="text-xl font-black tracking-tight sm:text-2xl">ARCHITECTS.</span>
            <span className="text-xl font-black tracking-tight sm:text-2xl">STUDIO_DESIGN.</span>
            <span className="text-xl font-black tracking-tight sm:text-2xl">LUXURY_LIVING.</span>
            <span className="text-xl font-black tracking-tight sm:text-2xl">MODERN_SPACE.</span>
          </div>
        </div>
      </section>

      <section className="relative w-full overflow-hidden bg-stone-950 py-24 text-white sm:py-32">
        <div className="absolute -right-20 top-0 h-full w-1/2 translate-x-1/2 skew-x-12 bg-sky-500/10" />
        <div className="relative z-10 mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="max-w-3xl lg:col-span-8">
              <span className="mb-4 block text-[10px] font-black uppercase tracking-[0.34em] text-sky-300">Proje Danışmanlığı</span>
              <h2 className="mb-8 text-4xl font-black tracking-[-0.05em] sm:text-6xl md:text-[80px] leading-[0.9]">
              Projeniz İçin <br />
              <span className="font-light italic text-sky-300">Lamar'ı Seçin.</span>
            </h2>
            <p className="mb-10 max-w-2xl text-base leading-8 text-stone-300 sm:text-xl">
              Uzman ekibimizle hayalinizdeki mekanı gerçeğe dönüştürmek için profesyonel bir adım atın. Sizin için en
              doğru yüzeyi birlikte seçelim.
            </p>
            <Link
              href="/teklif-al"
              className="inline-flex items-center gap-3 bg-white px-8 py-4 text-[10px] font-black uppercase tracking-[0.28em] text-stone-950 transition-all hover:bg-sky-500"
            >
              TEKLİF TALEBİ OLUŞTUR
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
            <div className="lg:col-span-4">
              <div className="border border-white/10 bg-white/5 p-6 backdrop-blur-md">
                <p className="text-[10px] font-black uppercase tracking-[0.24em] text-stone-300">Hızlı Süreç</p>
                <div className="mt-6 space-y-4">
                  {[
                    "Yüzey seçimi ve proje danışmanlığı",
                    "Ölçü ve uygulama ihtiyaçlarının değerlendirilmesi",
                    "Koleksiyona uygun tekliflendirme",
                  ].map((step, index) => (
                    <div key={step} className="flex items-start gap-4 border-b border-white/10 pb-4 last:border-b-0 last:pb-0">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center bg-white/10 text-[10px] font-black text-sky-300">
                        0{index + 1}
                      </span>
                      <p className="text-sm leading-7 text-stone-200">{step}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
