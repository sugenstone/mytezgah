import Link from "next/link";
import { prisma } from "@/lib/prisma";
import Logo from "@/components/layout/Logo";

export const Footer = async () => {
  const settingsArr = await prisma.setting.findMany();
  const settings: Record<string, string> = Object.fromEntries(
    settingsArr.map((s) => [s.key, s.value])
  );

  const address = settings["contact_address"] || "İstanbul, Türkiye";
  const email = settings["contact_email"] || "info@lamarporselen.com";
  const phone = settings["contact_phone"] || "+90 (212) 123 45 67";
  const instagram = settings["social_instagram"] || "";
  const whatsapp = settings["social_whatsapp"] || "";

  return (
    <footer className="bg-stone-950 text-white pt-32 pb-12 border-t border-white/5 relative overflow-hidden">
      {/* Decorative gradient overlay */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[300px] bg-sky-500/5 blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 xl:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 lg:gap-24 mb-24">
          <div className="md:col-span-5 lg:col-span-4">
            <Link href="/" className="block mb-8 hover:opacity-80 transition-opacity">
              <Logo variant="light" size="lg" />
            </Link>
            <p className="text-stone-400 font-light leading-relaxed max-w-sm mb-12">
              Dünya standartlarında porselen tezgah çözümleri ile yaşam alanlarınıza değer katıyoruz. 
              Modern tasarım ve üstün dayanıklılık bir arada.
            </p>

            <div className="flex gap-6">
              {instagram && (
                <a href={instagram} target="_blank" rel="noopener noreferrer" className="text-[10px] font-black tracking-[0.3em] uppercase text-stone-500 hover:text-sky-500 transition-colors">
                  Instagram
                </a>
              )}
              {whatsapp && (
                <a href={`https://wa.me/${whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer" className="text-[10px] font-black tracking-[0.3em] uppercase text-stone-500 hover:text-sky-500 transition-colors">
                  WhatsApp
                </a>
              )}
            </div>
          </div>
          
          <div className="md:col-span-7 lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-12">
            <div>
              <h4 className="text-[10px] font-black tracking-[0.3em] uppercase text-sky-500 mb-8">Hızlı Menü</h4>
              <ul className="space-y-4">
                <li><Link href="/" className="text-stone-400 font-light hover:text-white transition-colors">Ana Sayfa</Link></li>
                <li><Link href="/urunler" className="text-stone-400 font-light hover:text-white transition-colors">Koleksiyon</Link></li>
                <li><Link href="/blog" className="text-stone-400 font-light hover:text-white transition-colors">Journal</Link></li>
                <li><Link href="/kurumsal" className="text-stone-400 font-light hover:text-white transition-colors">Kurumsal</Link></li>
                <li><Link href="/iletisim" className="text-stone-400 font-light hover:text-white transition-colors">İletişim</Link></li>
                <li><Link href="/hizmet-bolgelerimiz" className="text-stone-400 font-light hover:text-white transition-colors">Hizmet Bölgelerimiz</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-[10px] font-black tracking-[0.3em] uppercase text-sky-500 mb-8">Uygulama Alanları</h4>
              <ul className="space-y-4">
                <li><Link href="/urunler" className="text-stone-400 font-light hover:text-white transition-colors">Mutfak Tezgahları</Link></li>
                <li><Link href="/urunler" className="text-stone-400 font-light hover:text-white transition-colors">Mutfak Adaları</Link></li>
                <li><Link href="/urunler" className="text-stone-400 font-light hover:text-white transition-colors">Banyo Yüzeyleri</Link></li>
                <li><Link href="/urunler" className="text-stone-400 font-light hover:text-white transition-colors">Özel Projeler</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-[10px] font-black tracking-[0.3em] uppercase text-sky-500 mb-8">İletişim</h4>
              <ul className="space-y-4">
                <li className="text-stone-400 font-light whitespace-pre-line leading-relaxed">
                  {address}
                </li>
                <li className="pt-4 mt-4 border-t border-white/10">
                  <a href={`mailto:${email}`} className="text-stone-400 font-light hover:text-sky-500 transition-colors block">{email}</a>
                </li>
                <li>
                  <a href={`tel:${phone}`} className="text-stone-400 font-light hover:text-sky-500 transition-colors block">{phone}</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-stone-500 font-light text-xs">
            © {new Date().getFullYear()} <span className="text-stone-300">Lamar Porselen</span>. Tüm hakları saklıdır.
          </p>
          <div className="text-stone-600 font-light text-xs flex gap-6">
            <Link href="#" className="hover:text-stone-300 transition-colors">Gizlilik Politikası</Link>
            <Link href="#" className="hover:text-stone-300 transition-colors">Çerezler</Link>
            <Link href="#" className="hover:text-stone-300 transition-colors">Kullanım Şartları</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
