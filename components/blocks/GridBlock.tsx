import type { GridData } from "@/lib/blocks";

export default function GridBlock({ data }: { data: GridData }) {
  const cols =
    data.columns === 2
      ? "md:grid-cols-2"
      : data.columns === 4
      ? "sm:grid-cols-2 lg:grid-cols-4"
      : "sm:grid-cols-2 lg:grid-cols-3";

  return (
    <section className="px-4 py-20 md:px-8">
      <div className="shell">
        {(data.title || data.subtitle) && (
          <div className="mb-12">
            {data.title && (
              <h2 className="section-title text-[var(--accent-deep)]">{data.title}</h2>
            )}
            {data.subtitle && (
              <p className="section-copy mt-4 max-w-2xl">{data.subtitle}</p>
            )}
          </div>
        )}

        {/* highlight variant */}
        {data.variant === "highlight" && (
          <div className={`grid gap-4 ${cols}`}>
            {data.items.map((item, i) => (
              <article
                key={item.title ?? i}
                className="flex flex-col rounded bg-transparent p-7 border border-[var(--line)] hover:bg-white/40 transition-colors"
              >
                <div className="mb-6 flex h-11 w-11 items-center justify-center border border-[var(--line)] bg-[var(--surface)] text-sm font-semibold text-[var(--accent)]">
                  0{i + 1}
                </div>
                <h3 className="text-lg font-medium text-[var(--accent-deep)]">{item.title}</h3>
                {item.description && (
                  <p className="mt-3 text-base leading-7 text-[var(--muted)]">{item.description}</p>
                )}
              </article>
            ))}
          </div>
        )}

        {/* project variant */}
        {data.variant === "project" && (
          <div className={`grid gap-6 ${cols}`}>
            {data.items.map((item, i) => (
              <article
                key={item.title ?? i}
                className="group overflow-hidden bg-[var(--surface-strong)] border border-[var(--line)] shadow-sm hover:shadow-xl transition-shadow"
              >
                {item.image && (
                  <div className="h-72 overflow-hidden">
                    <div
                      className="h-full w-full bg-cover bg-center filter grayscale-[10%] transition-transform duration-700 group-hover:scale-105"
                      style={{
                        backgroundImage: `linear-gradient(180deg, rgba(28,28,28,0.02), rgba(28,28,28,0.15)), url(${item.image})`,
                      }}
                    />
                  </div>
                )}
                <div className="p-7">
                  {item.location && (
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">{item.location}</p>
                  )}
                  {item.tag && (
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent)]">{item.tag}</p>
                  )}
                  <h3 className="mt-3 text-2xl font-light text-[var(--accent-deep)]">{item.title}</h3>
                  {(item.detail || item.description) && (
                    <p className="mt-2.5 text-base leading-7 text-[var(--muted)]">{item.detail ?? item.description}</p>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}

        {/* default card variant */}
        {(!data.variant || data.variant === "card") && (
          <div className={`grid gap-6 ${cols}`}>
            {data.items.map((item, i) => (
              <article
                key={item.title ?? i}
                className="group overflow-hidden bg-[var(--surface-strong)] border border-[var(--line)] hover:shadow-lg transition-all duration-300"
              >
                {item.image && (
                  <div className="h-[22rem] overflow-hidden">
                    <div
                      className="h-full w-full bg-cover bg-center filter grayscale-[10%] transition-transform duration-700 group-hover:scale-105"
                      style={{ backgroundImage: `url(${item.image})` }}
                    />
                  </div>
                )}
                <div className="p-7">
                  {item.tag && (
                    <p className="text-xs md:text-sm font-bold uppercase tracking-[0.2em] text-[var(--accent)]">{item.tag}</p>
                  )}
                  <h3 className="mt-3 text-xl font-medium text-[var(--accent-deep)]">{item.title}</h3>
                  {(item.description || item.detail) && (
                    <p className="mt-3 text-base leading-7 text-[var(--muted)]">{item.description ?? item.detail}</p>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
