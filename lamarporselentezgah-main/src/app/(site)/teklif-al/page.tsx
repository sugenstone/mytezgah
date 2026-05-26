export const metadata = {
  title: "Teklif Al | Lamar Porselen Tezgah",
  description: "Projeniz için özel Lamar porselen tezgah teklifi alın. Hızlı ve profesyonel fiyatlandırma.",
};

export default function QuotePage() {
  return (
    <main className="min-h-screen pt-40 pb-20 bg-white">
      <div className="container mx-auto px-6">
        {/* Header Section */}
        <div className="max-w-4xl mb-24">
          <span className="text-sky-700 font-bold tracking-[0.3em] text-[10px] mb-4 block uppercase">PROJECT PLANNING</span>
          <h1 className="text-6xl md:text-8xl font-extralight tracking-tighter text-gray-900 mb-8 leading-[0.9]">
            TEKLİF <br />
            <span className="font-black italic">TALEBİ.</span>
          </h1>
          <p className="text-xl text-gray-700 font-light max-w-2xl leading-relaxed">
            Hayalinizdeki mekanı Lamar kalitesiyle buluşturmak için ilk adımı atın. 
            Aşağıdaki formu doldurarak projeniz için özel fiyatlandırma ve danışmanlık alabilirsiniz.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-24">
          {/* Info Side */}
          <div className="lg:col-span-4 space-y-12">
            <div className="p-8 bg-gray-50 border border-gray-100">
              <h3 className="text-sm font-bold tracking-[0.2em] mb-6 uppercase text-gray-900">SÜREÇ NASIL İŞLER?</h3>
              <ul className="space-y-8">
                {[
                  { title: "Talep", desc: "Formu doldurarak proje detaylarını bize iletin." },
                  { title: "Analiz", desc: "Uzmanlarımız ölçü ve malzeme ihtiyaçlarını inceler." },
                  { title: "Teklif", desc: "En geç 24 saat içinde size özel teklif sunulur." },
                  { title: "Uygulama", desc: "Onayınız sonrası profesyonel ekibimiz montajı gerçekleştirir." }
                ].map((step, idx) => (
                  <li key={idx} className="flex gap-4">
                    <span className="text-sky-700 font-black italic text-xl">0{idx + 1}</span>
                    <div>
                      <h4 className="font-bold text-gray-900 text-sm mb-1">{step.title}</h4>
                      <p className="text-xs text-gray-600 leading-relaxed font-medium">{step.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="px-8 text-gray-700 italic text-sm leading-relaxed">
              * Mimari projeler ve toplu konut talepleri için lütfen doğrudan kurumsal@lamarporselen.com adresinden iletişime geçiniz.
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:col-span-8">
            <form className="space-y-16">
              {/* Project Type */}
              <div>
                <p className="text-[10px] font-bold tracking-[0.3em] text-sky-700 uppercase mb-8">PROJE TİPİ</p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {["MUTFAK", "BANYO", "ZEMİN", "DUVAR"].map((type) => (
                    <label key={type} className="relative cursor-pointer group">
                      <input type="radio" name="project_type" className="peer sr-only" />
                      <div className="py-4 border border-gray-200 text-center text-[10px] font-bold tracking-widest text-gray-900 peer-checked:bg-gray-900 peer-checked:text-white peer-checked:border-gray-900 transition-all group-hover:border-gray-400">
                        {type}
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Personal Info */}
              <div className="space-y-12">
                <p className="text-[10px] font-bold tracking-[0.3em] text-sky-700 uppercase mb-8">KİŞİSEL BİLGİLER</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div className="relative group">
                    <input type="text" className="w-full bg-transparent border-b border-gray-400 py-4 outline-none focus:border-gray-900 transition-colors peer text-gray-900" placeholder=" " />
                    <label className="absolute left-0 top-4 text-gray-700 pointer-events-none transition-all peer-focus:-top-4 peer-focus:text-[10px] peer-focus:font-bold peer-focus:tracking-[0.2em] peer-focus:text-sky-700 peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-[10px]">ADINIZ SOYADINIZ</label>
                  </div>
                  <div className="relative group">
                    <input type="email" className="w-full bg-transparent border-b border-gray-400 py-4 outline-none focus:border-gray-900 transition-colors peer text-gray-900" placeholder=" " />
                    <label className="absolute left-0 top-4 text-gray-700 pointer-events-none transition-all peer-focus:-top-4 peer-focus:text-[10px] peer-focus:font-bold peer-focus:tracking-[0.2em] peer-focus:text-sky-700 peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-[10px]">E-POSTA ADRESİNİZ</label>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div className="relative group">
                    <input type="tel" className="w-full bg-transparent border-b border-gray-400 py-4 outline-none focus:border-gray-900 transition-colors peer text-gray-900" placeholder=" " />
                    <label className="absolute left-0 top-4 text-gray-700 pointer-events-none transition-all peer-focus:-top-4 peer-focus:text-[10px] peer-focus:font-bold peer-focus:tracking-[0.2em] peer-focus:text-sky-700 peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-[10px]">TELEFON</label>
                  </div>
                  <div className="relative group">
                    <input type="text" className="w-full bg-transparent border-b border-gray-400 py-4 outline-none focus:border-gray-900 transition-colors peer text-gray-900" placeholder=" " />
                    <label className="absolute left-0 top-4 text-gray-700 pointer-events-none transition-all peer-focus:-top-4 peer-focus:text-[10px] peer-focus:font-bold peer-focus:tracking-[0.2em] peer-focus:text-sky-700 peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-[10px]">ŞEHİR / BÖLGE</label>
                  </div>
                </div>
              </div>

              {/* Message */}
              <div>
                <p className="text-[10px] font-bold tracking-[0.3em] text-sky-700 uppercase mb-8">PROJE DETAYLARI</p>
                <div className="relative group">
                  <textarea rows={4} className="w-full bg-transparent border-b border-gray-400 py-4 outline-none focus:border-gray-900 transition-colors resize-none peer text-gray-900" placeholder=" "></textarea>
                    <label className="absolute left-0 top-4 text-gray-700 pointer-events-none transition-all peer-focus:-top-4 peer-focus:text-[10px] peer-focus:font-bold peer-focus:tracking-[0.2em] peer-focus:text-sky-700 peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-[10px]">ÖLÇÜLER, RENK TERCİHİ VE ÖZEL TALEPLERİNİZ</label>
                </div>
              </div>

              <button className="w-full py-8 bg-gray-900 text-white font-bold tracking-[0.3em] text-[10px] hover:bg-sky-700 transition-all">
                TEKLİF TALEBİNİ GÖNDER
              </button>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
