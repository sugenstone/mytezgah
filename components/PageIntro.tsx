type PageIntroProps = {
  eyebrow: string;
  title: string;
  description: string;
  aside?: string;
};

export default function PageIntro({ eyebrow, title, description, aside }: PageIntroProps) {
  return (
    <section className="px-4 py-14 md:px-8 md:py-24 border-b border-[var(--line)] bg-[var(--background)]">
      <div className="shell grid gap-10 lg:grid-cols-[1fr_0.5fr] lg:items-end">
        <div>
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="section-title mt-6 max-w-4xl text-[var(--accent-deep)]">{title}</h1>
          <p className="section-copy mt-8 max-w-2xl">{description}</p>
        </div>
        {aside ? (
          <div className="surface-card p-6 text-sm leading-7 text-[var(--muted)] border-l border-[var(--accent)] bg-transparent shadow-none rounded-none">
            {aside}
          </div>
        ) : null}
      </div>
    </section>
  );
}