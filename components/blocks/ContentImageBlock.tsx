import type { ContentImageData } from "@/lib/blocks";

export default function ContentImageBlock({ data }: { data: ContentImageData }) {
  return (
    <section className="px-4 py-20 md:px-8">
      <div className="shell flex flex-col gap-10">
        {data.items.map((item, index) => {
          const isRight = item.imagePosition === "right" || (!item.imagePosition && index % 2 === 1);
          return (
            <article
              key={item.name}
              className="grid overflow-hidden border border-[var(--line)] bg-[var(--surface-strong)] lg:grid-cols-[0.9fr_1.1fr] hover:shadow-xl transition-shadow duration-300"
            >
              <div
                className={`min-h-[360px] bg-cover bg-center filter grayscale-[10%] ${isRight ? "lg:order-2" : ""}`}
                style={{ backgroundImage: `url(${item.image})` }}
              />
              <div className="p-8 md:p-12 flex flex-col justify-center">
                <div className="flex items-center gap-3 text-[var(--accent)] font-semibold text-xs md:text-sm tracking-[0.2em] uppercase">
                  <div className="w-6 h-[1px] bg-[var(--accent)]" />
                  Profesyonel seçim kriterleri
                </div>
                <h2 className="mt-5 text-4xl md:text-5xl font-light text-[var(--accent-deep)]">{item.name}</h2>
                <p className="mt-6 text-base leading-8 text-[var(--muted)]">{item.summary}</p>
                {item.features.length > 0 && (
                  <div className="mt-10 grid gap-4 grid-cols-2 md:grid-cols-3">
                    {item.features.map((feature) => (
                      <div
                        key={feature}
                        className="border border-[var(--line)] bg-[var(--surface)] px-4 py-3 text-sm font-medium text-[var(--muted)] text-center transition-colors hover:border-[var(--accent)]"
                      >
                        {feature}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
