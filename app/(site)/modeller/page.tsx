import PageIntro from "@/components/PageIntro";

export default function Modeller() {
  const modelGroups = [
    {
      title: "Minimal Yüzeyler",
      summary: "Net hatlar, ultra ince panel etkisi ve sakin bir mutfak dili isteyen projeler için. Mat porselen yüzeyin sadeliği ön planda.",
      note: "Mat ve tek renk porselen seriler",
      image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Damarlı Premium Seri",
      summary: "Mermer etkisini daha rafine ve daha kontrollü bir karakterle yorumlayan porselen uygulamalar. Büyük ölçekli projelerin tercihi.",
      note: "Büyük ada mutfaklar ve villa projeleri",
      image: "https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Atölye Özel Detaylar",
      summary: "Butik kenar formu, eviye entegrasyonu ve siperlik çözümleriyle fark yaratan porselen seri. Tam ölçülü ve mekana özel üretim.",
      note: "Tam ölçülü ve mekana özel üretim",
      image: "https://images.unsplash.com/photo-1556911220-bff31c812dba?q=80&w=1200&auto=format&fit=crop",
    },
  ];

  return (
    <>
      <PageIntro
        eyebrow="Model seçkisi"
        title="Her mutfak tipi için farklı bir porselen yüzey karakteri tasarlıyoruz."
        description="Tek bir katalog görünümü yerine, mutfağın planına, dolap diline ve kullanım yoğunluğuna göre porselen model grupları oluşturuyoruz."
        aside="Yüzey seçiminde fotografik görünüş kadar kullanım hızı, temizlik kolaylığı ve kenar detaylarının sahada vereceği his de belirleyicidir."
      />

      <section className="px-4 py-20 md:px-8">
        <div className="shell grid gap-6 lg:grid-cols-3">
          {modelGroups.map((item) => (
            <article key={item.title} className="group overflow-hidden bg-[var(--surface-strong)] border border-[var(--line)] hover:shadow-xl transition-all duration-300">
              <div className="h-[24rem] overflow-hidden">
                <div className="h-full w-full bg-cover bg-center filter grayscale-[15%] transition-transform duration-700 group-hover:scale-105" style={{ backgroundImage: `url(${item.image})` }} />
              </div>
              <div className="p-7">
                <p className="text-xs md:text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">{item.note}</p>
                <h2 className="mt-4 text-2xl font-light text-[var(--accent-deep)]">{item.title}</h2>
                <p className="mt-4 text-base leading-8 text-[var(--muted)]">{item.summary}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
