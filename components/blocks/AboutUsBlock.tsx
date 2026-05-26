"use client";

import { useRef, useEffect, useState } from "react";
import {
  Pen, PaintBucket, Home, Ruler, PenTool, Building2,
  Award, Users, Calendar, CheckCircle, Sparkles, Star,
  ArrowRight, Zap, TrendingUp, Shield, Layers, Wrench,
  Headphones, Package, Settings,
} from "lucide-react";
import { motion, useScroll, useTransform, useInView, useSpring, AnimatePresence } from "framer-motion";
import Link from "next/link";
import type { AboutUsData } from "@/lib/blocks";

// ─── Icon map ────────────────────────────────────────────────────────────────
const ICON_MAP: Record<string, React.ReactNode> = {
  Pen: <Pen className="w-5 h-5" />,
  PaintBucket: <PaintBucket className="w-5 h-5" />,
  Home: <Home className="w-5 h-5" />,
  Ruler: <Ruler className="w-5 h-5" />,
  PenTool: <PenTool className="w-5 h-5" />,
  Building2: <Building2 className="w-5 h-5" />,
  Award: <Award className="w-5 h-5" />,
  Users: <Users className="w-5 h-5" />,
  Calendar: <Calendar className="w-5 h-5" />,
  CheckCircle: <CheckCircle className="w-5 h-5" />,
  Sparkles: <Sparkles className="w-5 h-5" />,
  Star: <Star className="w-5 h-5" />,
  ArrowRight: <ArrowRight className="w-5 h-5" />,
  Zap: <Zap className="w-5 h-5" />,
  TrendingUp: <TrendingUp className="w-5 h-5" />,
  Shield: <Shield className="w-5 h-5" />,
  Layers: <Layers className="w-5 h-5" />,
  Wrench: <Wrench className="w-5 h-5" />,
  Headphones: <Headphones className="w-5 h-5" />,
  HeadphonesIcon: <Headphones className="w-5 h-5" />,
  Package: <Package className="w-5 h-5" />,
  Settings: <Settings className="w-5 h-5" />,
};

function getIcon(name: string): React.ReactNode {
  return ICON_MAP[name] ?? <Sparkles className="w-5 h-5" />;
}

// ─── Sub-components ───────────────────────────────────────────────────────────

interface ServiceItemProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  delay: number;
  direction: "left" | "right";
}

function ServiceItem({ icon, title, description, delay, direction }: ServiceItemProps) {
  return (
    <motion.div
      className="flex flex-col group"
      initial={{ x: direction === "left" ? -20 : 20, opacity: 0 }}
      whileInView={{ x: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
    >
      <div className="flex items-center gap-3 mb-3">
        <motion.div
          className="text-[var(--accent)] bg-[var(--accent)]/10 p-3 rounded-sm transition-colors duration-300 group-hover:bg-[var(--accent)]/20 relative shrink-0"
          whileHover={{ rotate: [0, -10, 10, -5, 0], transition: { duration: 0.5 } }}
        >
          {icon}
        </motion.div>
        <h3 className="text-xl font-medium text-[var(--accent-deep)] group-hover:text-[var(--accent)] transition-colors duration-300">
          {title}
        </h3>
      </div>
      <p className="text-base leading-7 text-[var(--muted)] pl-14">
        {description}
      </p>
    </motion.div>
  );
}

interface StatCounterProps {
  icon: React.ReactNode;
  value: number;
  label: string;
  suffix: string;
  delay: number;
}

function StatCounter({ icon, value, label, suffix, delay }: StatCounterProps) {
  const countRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(countRef, { once: false });
  const [hasAnimated, setHasAnimated] = useState(false);

  const springValue = useSpring(0, { stiffness: 50, damping: 10 });
  const displayValue = useTransform(springValue, (latest) => Math.floor(latest));

  useEffect(() => {
    if (isInView && !hasAnimated) {
      springValue.set(value);
      setHasAnimated(true);
    } else if (!isInView && hasAnimated) {
      springValue.set(0);
      setHasAnimated(false);
    }
  }, [isInView, value, springValue, hasAnimated]);

  return (
    <motion.div
      className="border border-[var(--line)] bg-white/40 backdrop-blur-sm px-6 py-7 rounded-sm flex flex-col items-center text-center group hover:bg-white/70 transition-colors duration-300"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
    >
      <motion.div
        className="w-12 h-12 rounded-sm border border-[var(--line)] flex items-center justify-center mb-4 text-[var(--accent)] group-hover:bg-[var(--accent)]/10 transition-colors duration-300"
        whileHover={{ rotate: 360, transition: { duration: 0.8 } }}
      >
        {icon}
      </motion.div>
      <motion.div ref={countRef} className="text-3xl font-light text-[var(--accent-deep)] flex items-center gap-0.5">
        <motion.span>{displayValue}</motion.span>
        <span>{suffix}</span>
      </motion.div>
      <p className="text-[var(--fg)]/60 text-xs uppercase tracking-widest font-semibold mt-1">{label}</p>
      <motion.div className="w-8 h-px bg-[var(--accent)] mt-3 group-hover:w-14 transition-all duration-300" />
    </motion.div>
  );
}

// ─── Main block ───────────────────────────────────────────────────────────────

export default function AboutUsBlock({ data }: { data: AboutUsData }) {
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 40]);

  const leftServices = (data.services ?? []).filter((s) => s.position === "left");
  const rightServices = (data.services ?? []).filter((s) => s.position === "right");

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  } as const;

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] } },
  } as const;

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-24 px-4 bg-gradient-to-b from-[var(--bg)] to-[var(--surface-strong)] overflow-hidden"
    >
      {/* Decorative blobs */}
      <motion.div
        className="pointer-events-none absolute top-20 left-10 w-64 h-64 rounded-full bg-[var(--accent)]/5 blur-3xl"
        style={{ y: y1 }}
      />
      <motion.div
        className="pointer-events-none absolute bottom-20 right-10 w-80 h-80 rounded-full bg-[var(--accent-deep)]/5 blur-3xl"
        style={{ y: y2 }}
      />

      <motion.div
        className="shell relative z-10"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={containerVariants}
      >
        {/* Header */}
        <motion.div className="flex flex-col items-center mb-6" variants={itemVariants}>
          {data.eyebrow && (
            <span className="eyebrow mb-3">{data.eyebrow}</span>
          )}
          {data.title && (
            <h2 className="section-title text-center mb-4">
              {data.title}
            </h2>
          )}
          <motion.div
            className="w-16 h-px bg-[var(--accent)]"
            initial={{ width: 0 }}
            whileInView={{ width: 64 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.4 }}
          />
        </motion.div>

        {data.description && (
          <motion.p
            className="section-copy text-center max-w-2xl mx-auto mb-16"
            variants={itemVariants}
          >
            {data.description}
          </motion.p>
        )}

        {/* 3-column layout: services | image | services */}
        {(data.services && data.services.length > 0) || data.image ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-center">
            {/* Left */}
            {leftServices.length > 0 && (
              <div className="space-y-10">
                {leftServices.map((s, i) => (
                  <ServiceItem
                    key={i}
                    icon={getIcon(s.icon)}
                    title={s.title}
                    description={s.description}
                    delay={i * 0.15}
                    direction="left"
                  />
                ))}
              </div>
            )}

            {/* Center image */}
            {data.image && (
              <div className="flex justify-center items-center order-first md:order-none mb-6 md:mb-0">
                <motion.div
                  className="relative w-full max-w-xs"
                  initial={{ scale: 0.9, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                >
                  <motion.div
                    className="rounded-sm overflow-hidden shadow-xl"
                    whileHover={{ scale: 1.02, transition: { duration: 0.3 } }}
                  >
                    <img
                      src={data.image}
                      alt={data.title ?? "Atölye"}
                      className="w-full h-full object-cover aspect-[3/4]"
                    />
                    {(data.ctaLabel && data.ctaHref) && (
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-t from-[var(--accent-deep)]/60 to-transparent flex items-end justify-center p-5"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.9 }}
                      >
                        <Link
                          href={data.ctaHref}
                          className="bg-white text-[var(--accent-deep)] px-4 py-2 rounded-sm flex items-center gap-2 text-xs font-semibold uppercase tracking-wider hover:bg-[var(--accent)] hover:text-white transition-colors"
                        >
                          {data.ctaLabel} <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </motion.div>
                    )}
                  </motion.div>
                  {/* border frame */}
                  <motion.div
                    className="absolute inset-0 border-2 border-[var(--accent)]/30 rounded-sm -m-3 z-[-1]"
                    initial={{ opacity: 0, scale: 1.1 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                  />
                </motion.div>
              </div>
            )}

            {/* Right */}
            {rightServices.length > 0 && (
              <div className="space-y-10">
                {rightServices.map((s, i) => (
                  <ServiceItem
                    key={i}
                    icon={getIcon(s.icon)}
                    title={s.title}
                    description={s.description}
                    delay={i * 0.15}
                    direction="right"
                  />
                ))}
              </div>
            )}
          </div>
        ) : null}

        {/* Stats */}
        {data.stats && data.stats.length > 0 && (
          <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-4">
            {data.stats.map((stat, i) => (
              <StatCounter
                key={i}
                icon={getIcon(stat.icon)}
                value={stat.value}
                label={stat.label}
                suffix={stat.suffix}
                delay={i * 0.1}
              />
            ))}
          </div>
        )}

        {/* CTA Banner */}
        {data.ctaBannerTitle && (
          <motion.div
            className="mt-16 bg-[var(--accent-deep)] text-white p-8 rounded-sm flex flex-col md:flex-row items-center justify-between gap-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            <div>
              <h3 className="text-xl font-semibold mb-1">{data.ctaBannerTitle}</h3>
              {data.ctaBannerDescription && (
                <p className="text-white/70 text-sm">{data.ctaBannerDescription}</p>
              )}
            </div>
            {data.ctaBannerLabel && data.ctaBannerHref && (
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                <Link
                  href={data.ctaBannerHref}
                  className="bg-[var(--accent)] hover:bg-[var(--accent)]/90 text-white px-6 py-3 rounded-sm flex items-center gap-2 text-xs font-semibold uppercase tracking-wider transition-colors whitespace-nowrap"
                >
                  {data.ctaBannerLabel} <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            )}
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}
