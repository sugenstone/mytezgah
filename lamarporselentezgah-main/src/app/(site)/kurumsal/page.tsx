import Image from "next/image";

export const metadata = {
  title: "Kurumsal | Lamar Porselen Tezgah",
  description: "Lamar Porselen'in hikayesi, vizyonu ve mükemmeliyetçi yaklaşımı hakkında daha fazla bilgi edinin.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-stone-950 pt-32 pb-20">
      <div className="container mx-auto px-6 xl:px-12">
        {/* Header Section */}
        <div className="max-w-4xl mb-32">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 backdrop-blur-md">
            <span className="text-[10px] font-black uppercase tracking-[0.35em] text-sky-500">
              BİZ KİMİZ?
            </span>
          </div>
          <h1 className="text-6xl md:text-8xl font-extralight tracking-tighter text-white mb-8 leading-[0.9] uppercase">
            ZAMANSIZ <br />
            <span className="font-black italic text-sky-300">MİRAS.</span>
          </h1>
          <p className="text-xl text-stone-300 font-light max-w-2xl leading-relaxed">
            Lamar, porselen yüzey teknolojilerinde devrim yaratan, estetik ile fonksiyonelliği 
            en üst seviyede buluşturan bir vizyonun eseridir.
          </p>
        </div>

        {/* Vision & Mission - Elegant Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 mb-40">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/10 bg-stone-900 block lg:hidden">
             <img 
               src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=2070&auto=format&fit=crop" 
               alt="Lamar Kurumsal" 
               className="w-full h-full object-cover transition-all duration-[2s] hover:scale-105"
             />
          </div>
          <div className="flex flex-col justify-center space-y-16">
            <div>
              <h2 className="text-3xl font-light text-white mb-6 tracking-tight">Felsefemiz</h2>
              <p className="text-stone-400 leading-relaxed font-light text-lg">
                Sadece bir tezgah üretmiyoruz; yaşam alanlarınızın ruhunu oluşturacak, 
                on yıllar boyu ilk günkü zarafetini koruyacak yüzeyler tasarlıyoruz. 
                Doğadan aldığımız ilhamı, en ileri teknoloji ile harmanlıyoruz.
              </p>
            </div>
            <div>
              <h2 className="text-3xl font-light text-white mb-6 tracking-tight">Kalite Standartları</h2>
              <p className="text-stone-400 leading-relaxed font-light text-lg">
                Her bir Lamar plakası, dünyanın en sert minerallerinin 12.000 ton basınç altında 
                sıkıştırılması ve 1200°C sıcaklıkta fırınlanmasıyla elde edilir. 
                Bu süreç, Lamar'ı çizilmez, leke tutmaz ve ısıya tam dayanıklı kılar.
              </p>
            </div>
            <div className="pt-8 border-t border-white/10 grid grid-cols-2 gap-8">
              <div>
                <span className="text-4xl font-extralight text-white block mb-2">5+</span>
                <p className="text-[10px] font-black tracking-[0.25em] text-stone-500 uppercase">Yıl Garanti</p>
              </div>
              <div>
                <span className="text-4xl font-extralight text-white block mb-2">39+</span>
                <p className="text-[10px] font-black tracking-[0.25em] text-stone-500 uppercase">İstanbul İlçesine Hizmet</p>
              </div>
            </div>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/10 bg-stone-900 hidden lg:block">
             <img 
               src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=2070&auto=format&fit=crop" 
               alt="Lamar Kurumsal" 
               className="w-full h-full object-cover transition-transform duration-[2s] hover:scale-105"
             />
          </div>
        </div>

        {/* Values Section */}
        <div className="rounded-[2.5rem] bg-stone-900 border border-white/5 text-white p-10 lg:p-24 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/3 h-full bg-sky-500/5 -skew-x-12 translate-x-1/2 blur-2xl" />
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-16">
            {[
              { title: "SÜRDÜRÜLEBİLİRLİK", desc: "%100 doğal minerallerle, çevre dostu üretim süreçleri." },
              { title: "İNOVASYON", desc: "Sektörün en ince ve en dayanıklı porselen teknolojileri." },
              { title: "ESTETİK", desc: "Dünyaca ünlü tasarımcıların kaleminden çıkan eşsiz desenler." }
            ].map((value, idx) => (
              <div key={idx}>
                <h4 className="text-sky-500 font-black tracking-[0.3em] text-[10px] mb-6 uppercase">{value.title}</h4>
                <p className="text-xl font-light text-stone-300 leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
