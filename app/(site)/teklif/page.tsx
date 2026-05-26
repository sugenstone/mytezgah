import PageIntro from "@/components/PageIntro";

export default function Teklif() {
  return (
    <>
      <PageIntro
        eyebrow="Keşif formu"
        title="Birkaç bilgiyle net bir teklif süreci başlatalım."
        description="Porselen ya da kuvars tercihini, yaklaşık ölçü ve proje detaylarını iletmeniz yeterli. Size uygun yüzey seçeneklerini ve planlamayı hızla paylaşabiliriz."
      />

      <section className="px-4 py-20 md:px-8">
        <div className="shell grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="bg-[var(--surface-strong)] border border-[var(--line)] p-8 md:p-12">
            <form className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label className="field-label">Adiniz soyadiniz</label>
                  <input type="text" className="field" />
                </div>
                <div>
                  <label className="field-label">Telefon</label>
                  <input type="tel" className="field" />
                </div>
              </div>
              <div>
                <label className="field-label">E-posta</label>
                <input type="email" className="field" />
              </div>
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label className="field-label">Malzeme tercihi</label>
                  <select className="field bg-[var(--surface-strong)]">
                    <option>Porselen</option>
                    <option>Kuvars</option>
                    <option>Kararsızım</option>
                  </select>
                </div>
                <div>
                  <label className="field-label">Yaklasik metretul</label>
                  <input type="number" placeholder="Orn: 4.5" className="field" />
                </div>
              </div>
              <div>
                <label className="field-label">Proje detayları</label>
                <textarea rows={6} className="field resize-none" placeholder="Eviye tipi, ada ihtiyacı, teslim zamanı ve mekanın durumunu yazabilirsiniz." />
              </div>
              <button type="button" className="btn-primary w-full md:w-auto mt-4">
                Teklif iste
              </button>
            </form>
          </div>
          <aside className="bg-[var(--accent-deep)] p-8 text-white md:p-12 border border-[var(--line)] relative overflow-hidden">
            <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)", backgroundSize: "4rem 4rem" }}></div>
            <div className="relative z-10">
              <p className="text-xs md:text-sm font-semibold uppercase tracking-widest text-[#737373]">Form sonrasi</p>
              <h2 className="mt-6 text-4xl md:text-5xl font-light text-white leading-snug">Süreç nasıl ilerler?</h2>
              <div className="mt-12 space-y-8 text-base leading-8 text-[#a3a3a3]">
                <p>1. Talebinizi inceler, gerekiyorsa sizi arayarak porselen seçimi ve teknik detayları netleriz.</p>
                <p>2. Uygun yüzey ve fiyat aralığını net bir özetle paylaşırız.</p>
                <p>3. Keşif ve ölçülendirme sonrası üretim takvimini planlarız.</p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
