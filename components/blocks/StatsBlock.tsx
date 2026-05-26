import type { StatsData } from "@/lib/blocks";

export default function StatsBlock({ data }: { data: StatsData }) {
  if (data.variant === "bordered") {
    return (
      <section className="px-4 py-12 md:px-8">
        <div className="shell grid gap-6 sm:grid-cols-3">
          {data.items.map((item) => (
            <div key={item.label} className="border-l border-[var(--accent)] pl-4">
              <p className="text-3xl font-light text-[var(--accent-deep)]">{item.value}</p>
              <p className="mt-2 text-xs md:text-sm uppercase font-semibold tracking-widest text-[#737373]">{item.label}</p>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="px-4 py-10 md:px-8">
      <div className="shell grid grid-cols-3 gap-6">
        {data.items.map((item, i) => (
          <div
            key={item.label ?? i}
            className="rounded-md border border-[var(--line)] bg-transparent px-4 py-5 hover:bg-white/40 transition-colors"
          >
            <p className="text-2xl font-light text-[var(--accent-deep)] md:text-3xl">{item.value}</p>
            <p className="mt-2 text-[10px] uppercase font-semibold tracking-widest text-[#737373]">{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
