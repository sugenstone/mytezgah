import type { ProcessData } from "@/lib/blocks";

export default function ProcessBlock({ data }: { data: ProcessData }) {
  return (
    <section className="px-4 py-20 md:px-8 md:py-28">
      <div className="shell">
        {data.title && (
          <div className="mb-12">
            <h2 className="section-title text-[var(--accent-deep)]">{data.title}</h2>
          </div>
        )}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {data.steps.map((step, i) => (
            <article
              key={step.index ?? i}
              className="relative bg-transparent p-6 border border-[var(--line)] hover:bg-white/40 transition-colors"
            >
              <p className="text-xs font-medium tracking-[0.25em] text-[var(--accent)]">{step.index}</p>
              <h3 className="mt-5 text-xl font-medium text-[var(--accent-deep)]">{step.title}</h3>
              <p className="mt-3 text-base leading-7 text-[var(--muted)]">{step.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
