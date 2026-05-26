import { prisma } from "@/lib/prisma";
import ContactForm from "@/components/site/ContactForm";

export const metadata = {
  title: "İletişim | Lamar Porselen Tezgah",
  description: "Lamar porselen tezgah projeleriniz için teklif alın veya bize ulaşın.",
};

export default async function ContactPage() {
  const settingsArr = await prisma.setting.findMany();
  const settings: Record<string, string> = Object.fromEntries(
    settingsArr.map((s) => [s.key, s.value])
  );

  const address = settings["contact_address"] || "İstanbul Showroom\nMerkez Mah. Tasarım Sok.\nNo: 34, Türkiye";
  const email = settings["contact_email"] || "info@lamarporselen.com";
  const phone = settings["contact_phone"] || "+90 (212) 123 45 67";
  const instagram = settings["social_instagram"] || "";
  const whatsapp = settings["social_whatsapp"] || "";
  return (
    <main className="min-h-screen bg-stone-950 pt-32 pb-20">
      <div className="container mx-auto px-6 xl:px-12">
        <div className="max-w-4xl mb-24">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 backdrop-blur-md">
            <span className="text-[10px] font-black uppercase tracking-[0.35em] text-sky-500">
              ATELIER & CONTACT
            </span>
          </div>
          <h1 className="text-6xl md:text-8xl font-extralight tracking-tighter text-white mb-8 leading-[0.9] uppercase">
            İLETİŞİM <br />
            <span className="font-black italic text-sky-300">ATÖLYE.</span>
          </h1>
          <p className="text-xl text-stone-300 font-light max-w-2xl leading-relaxed">
            Hayallerinizdeki projeyi hayata geçirmek için uzman ekibimizle iletişime geçin. 
            Mimar ve projeler için özel danışmanlık hizmeti sunuyoruz.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
          <div className="lg:col-span-4 space-y-16">
            <div>
              <p className="text-[10px] font-black tracking-[0.3em] text-sky-500 uppercase mb-6">ADRES</p>
              <p className="text-xl text-stone-300 font-light leading-relaxed whitespace-pre-line">
                {address}
              </p>
            </div>
            <div>
              <p className="text-[10px] font-black tracking-[0.3em] text-sky-500 uppercase mb-6">DİJİTAL</p>
              <p className="text-xl text-stone-300 font-light hover:text-sky-500 transition-colors cursor-pointer">{email}</p>
              <p className="text-xl text-stone-300 font-light mt-2 hover:text-sky-500 transition-colors cursor-pointer">{phone}</p>
            </div>
            <div>
              <p className="text-[10px] font-black tracking-[0.3em] text-sky-500 uppercase mb-6">SOSYAL</p>
              <div className="flex gap-8">
                {instagram && (
                  <a href={instagram} target="_blank" rel="noopener noreferrer" className="text-[10px] font-black tracking-widest hover:text-sky-500 transition-colors uppercase text-stone-300">Instagram</a>
                )}
                {whatsapp && (
                  <a href={`https://wa.me/${whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer" className="text-[10px] font-black tracking-widest hover:text-sky-500 transition-colors uppercase text-stone-300">WhatsApp</a>
                )}
                {!instagram && !whatsapp && (
                  <span className="text-[10px] font-black tracking-widest text-stone-500">—</span>
                )}
              </div>
            </div>
          </div>
          
          <div className="lg:col-span-8">
            <div className="rounded-[2.5rem] bg-stone-900/50 p-10 md:p-20 border border-white/5 backdrop-blur-xl">
              <h2 className="text-3xl font-light mb-12 tracking-tight text-white">Proje Detaylarını Paylaşın</h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
