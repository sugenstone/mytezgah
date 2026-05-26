"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Play, Sparkles } from "lucide-react";

interface HeroSectionProps {
  smallTitle: string;
  mainTitle: string;
  boldTitle: string;
  buttonText: string;
  buttonUrl: string;
  backgroundImage: string;
}

export default function HeroSection({
  smallTitle,
  mainTitle,
  boldTitle,
  buttonText,
  buttonUrl,
  backgroundImage,
}: HeroSectionProps) {
  return (
    <section className="relative flex min-h-screen w-full items-center overflow-hidden bg-stone-950 pt-28 sm:pt-32">
      <motion.div
        initial={{ scale: 1.2 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 z-10 bg-linear-to-r from-stone-950 via-stone-950/68 to-stone-950/35" />
        <div className="absolute inset-0 z-10 bg-linear-to-t from-stone-950 via-transparent to-stone-950/20" />
        <div
          className="h-full w-full bg-cover bg-center"
          style={{
            backgroundImage: `url('${backgroundImage}')`,
          }}
        />
      </motion.div>

      <div className="relative z-20 mx-auto grid min-h-[calc(100vh-7rem)] w-full max-w-screen-2xl grid-cols-1 gap-10 px-4 pb-16 sm:px-6 lg:grid-cols-12 lg:px-10 lg:pb-20">
        <div className="flex flex-col justify-center lg:col-span-8 overflow-hidden">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
          >
            <div className="mb-6 inline-flex items-center gap-2 border border-white/15 bg-white/8 px-4 py-2 backdrop-blur-md">
              <Sparkles className="h-4 w-4 text-sky-500" />
              <span className="text-[10px] font-black uppercase tracking-[0.35em] text-stone-100">
                {smallTitle}
              </span>
            </div>

            <h1 className="text-5xl font-light uppercase tracking-[-0.06em] text-white sm:text-7xl md:text-[80px] lg:text-[88px] xl:text-[96px] 2xl:text-[110px] leading-[0.88]">
              {mainTitle}
              <br />
              <span className="font-black italic text-sky-300">{boldTitle}</span>
            </h1>

            <p className="mt-8 max-w-2xl text-base leading-7 text-stone-200 sm:text-lg sm:leading-8">
              Doğal taş estetiğini, yüksek teknoloji porselen dayanımıyla birleştiren yüzeyler. Modern mutfaklar,
              adalar ve özel projeler için rafine bir malzeme dili sunuyoruz.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.18 }}
            className="mt-10 flex flex-col gap-3 sm:flex-row"
          >
            <Link
              href={buttonUrl}
              className="group inline-flex items-center justify-center gap-3 bg-white px-7 py-4 text-[10px] font-black uppercase tracking-[0.28em] text-stone-950 transition-all hover:bg-sky-500 hover:text-stone-950"
            >
              {buttonText}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/teklif-al"
              className="inline-flex items-center justify-center gap-3 border border-white/20 bg-white/5 px-7 py-4 text-[10px] font-black uppercase tracking-[0.28em] text-white backdrop-blur-md transition-all hover:bg-white/12"
            >
              <Play className="h-4 w-4 text-sky-300" />
              Proje İçin Teklif Al
            </Link>
          </motion.div>
        </div>

        <div className="flex items-end lg:col-span-4 lg:justify-end">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.28 }}
            className="w-full border border-white/12 bg-white/8 p-5 text-white shadow-[0_30px_90px_-50px_rgba(0,0,0,0.8)] backdrop-blur-xl sm:max-w-md"
          >
            <div className="grid grid-cols-2 gap-3">
              <div className="border border-white/10 bg-black/18 p-4">
                <p className="text-[10px] font-black uppercase tracking-[0.22em] text-stone-300">Malzeme</p>
                <p className="mt-3 text-2xl font-black tracking-tight">Porselen</p>
              </div>
              <div className="border border-white/10 bg-black/18 p-4">
                <p className="text-[10px] font-black uppercase tracking-[0.22em] text-stone-300">Direnç</p>
                <p className="mt-3 text-2xl font-black tracking-tight">1200°C</p>
              </div>
            </div>

            <div className="mt-4 border border-white/10 bg-black/18 p-5">
              <p className="text-[10px] font-black uppercase tracking-[0.22em] text-sky-300">Koleksiyon Vurgusu</p>
              <h3 className="mt-3 text-2xl font-black uppercase tracking-tight">Mekanlara karakter veren, bakımda zahmetsiz yüzey sistemi.</h3>
              <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-[10px] font-black uppercase tracking-[0.18em] text-stone-300">
                <span>Özel proje desteği</span>
                <span>Düşük gözenek</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 z-20 -translate-x-1/2 opacity-50"
      >
        <div className="w-px h-16 bg-linear-to-b from-white to-transparent" />
      </motion.div>
    </section>
  );
}
