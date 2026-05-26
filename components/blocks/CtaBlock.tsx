import type { CtaData } from "@/lib/blocks";
import Link from "next/link";
import { Phone, ArrowRight } from "lucide-react";

interface Props {
  data: CtaData;
}

export default function CtaBlock({ data }: Props) {
  const isDark = !data.variant || data.variant === "dark";
  const isAccent = data.variant === "accent";

  const sectionCls = isDark
    ? "bg-[var(--accent-deep)] text-white"
    : isAccent
    ? "bg-[var(--accent)] text-white"
    : "bg-white text-[var(--accent-deep)]";

  const eyebrowCls = isDark || isAccent
    ? "text-[var(--accent)] text-xs font-semibold uppercase tracking-[0.2em]"
    : "text-[var(--accent-deep)] text-xs font-semibold uppercase tracking-[0.2em] opacity-60";

  const descCls = isDark
    ? "text-white/60"
    : isAccent
    ? "text-white/80"
    : "text-[var(--muted)]";

  const phoneBtnCls = isDark
    ? "flex items-center gap-3 rounded-full bg-[var(--accent)] px-8 py-4 text-base font-semibold text-white shadow-lg shadow-black/30 transition-all hover:brightness-110 hover:scale-[1.03] active:scale-100"
    : isAccent
    ? "flex items-center gap-3 rounded-full bg-white px-8 py-4 text-base font-semibold text-[var(--accent-deep)] shadow-lg transition-all hover:brightness-95 hover:scale-[1.03] active:scale-100"
    : "flex items-center gap-3 rounded-full bg-[var(--accent-deep)] px-8 py-4 text-base font-semibold text-white shadow-lg transition-all hover:brightness-110 hover:scale-[1.03] active:scale-100";

  const secondaryBtnCls = isDark
    ? "flex items-center gap-2 text-sm font-medium text-white/70 transition-colors hover:text-white"
    : isAccent
    ? "flex items-center gap-2 text-sm font-medium text-white/80 transition-colors hover:text-white"
    : "flex items-center gap-2 text-sm font-medium text-[var(--muted)] transition-colors hover:text-[var(--accent-deep)]";

  return (
    <section className="px-4 py-8 md:px-8">
      <div className={`shell mx-auto rounded-2xl ${sectionCls} px-8 py-16 flex flex-col items-center text-center gap-6`}>

        {/* Eyebrow */}
        {data.eyebrow && (
          <span className={eyebrowCls}>{data.eyebrow}</span>
        )}

        {/* Headline */}
        <h2 className="max-w-2xl text-3xl font-light leading-snug md:text-4xl lg:text-5xl">
          {data.title}
        </h2>

        {/* Description */}
        {data.description && (
          <p className={`max-w-xl text-base leading-relaxed ${descCls}`}>
            {data.description}
          </p>
        )}

        {/* CTA buttons */}
        <div className="mt-4 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          {data.phone && (
            <a href={`tel:${data.phone}`} className={phoneBtnCls}>
              <Phone className="h-5 w-5 shrink-0" strokeWidth={1.8} />
              <span>{data.phoneLabel || data.phone}</span>
            </a>
          )}

          {data.ctaLabel && data.ctaHref && (
            <Link href={data.ctaHref} className={secondaryBtnCls}>
              <span>{data.ctaLabel}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
