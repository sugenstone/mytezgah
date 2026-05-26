import { notFound } from "next/navigation";
import { istanbulDistricts } from "@/lib/districts";
import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image"; // Note: Only if needed, we will just use normal HTML

type Props = {
  params: Promise<{ ilce: string }>;
};

export async function generateStaticParams() {
  return istanbulDistricts.map((district) => ({
    ilce: district.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const district = istanbulDistricts.find((d) => d.slug === resolvedParams.ilce);
  
  if (!district) {
    return {
      title: "Sayfa Bulunamadı",
    };
  }

  return {
    title: `${district.name} Lamar Porselen Mutfak Tezgahı & İmalat | Ücretsiz Keşif`,
    description: `${district.name} bölgesinde Lamar Porselen mutfak tezgahı, banyo tezgahı, ada tezgahı ve masa uygulamaları. Ücretsiz keşif, özel imalat ve profesyonel montaj hizmetleri.`,
  };
}

export default async function DistrictPage({ params }: Props) {
  const resolvedParams = await params;
  const district = istanbulDistricts.find((d) => d.slug === resolvedParams.ilce);

  if (!district) {
    notFound();
  }

  return (
    <main className="min-h-screen pt-32 pb-16">
      {/* Hero Section */}
      <section className="container mx-auto px-6 xl:px-12 mb-20 text-center">
        <h1 className="text-4xl md:text-6xl font-light mb-6">
          <span className="font-black text-sky-500">{district.name}</span> Lamar Porselen Hizmetleri
        </h1>
        <p className="text-xl text-stone-400 max-w-3xl mx-auto mb-10">
          Yaşam alanlarınıza değer katıyoruz! {district.name} genelinde mutfak, banyo ve tüm özel alanlarınız için Lamar Porselen ile estetik ve dayanıklı çözümler üretiyoruz. Üstelik <strong>ücretsiz keşif, ölçü, imalat ve montaj</strong> süreçleri tamamen kendi bünyemizde!
        </p>
        <Link 
          href="/teklif-al" 
          className="inline-block px-8 py-4 bg-sky-500 text-stone-950 font-black tracking-widest rounded-full hover:bg-white transition-colors"
        >
          {district.name.toUpperCase()} İÇİN ÜCRETSİZ KEŞİF İSTE
        </Link>
      </section>

      {/* Services Grid */}
      <section className="container mx-auto px-6 xl:px-12 mb-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { title: "Mutfak Tezgahı", desc: "Çizilmeye, ısıya ve lekelere karşı maksimum dayanıklılık sağlayan estetik porselen tezgahlar." },
            { title: "Banyo Tezgahı", desc: "Suya ve neme dayanıklı, uzun ömürlü ve şık banyo tezgahı uygulamaları." },
            { title: "Ada Tezgahı", desc: "Mutfaklarınıza modern bir hava katan, yekpare ve kusursuz ada tezgah çözümleri." },
            { title: "Masa ve TV Ünitesi", desc: "Özel ölçülerde, iç mekanlarınıza tam uyumlu porselen kaplama masalar ve üniteler." },
          ].map((service, idx) => (
            <div key={idx} className="bg-stone-900 border border-white/5 p-8 rounded-2xl hover:border-sky-500/50 transition-colors">
              <div className="w-12 h-12 bg-sky-500/20 text-sky-500 rounded-full flex items-center justify-center mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
              <p className="text-stone-400 text-sm leading-relaxed">{service.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Content Section */}
      <section className="bg-stone-900/50 py-20 border-y border-white/5">
        <div className="container mx-auto px-6 xl:px-12">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-light mb-6 text-white text-center">Neden {district.name} bölgesinde bizi seçmelisiniz?</h2>
            <div className="space-y-6 text-stone-300">
              <p>
                Lamar Porselen, modern mimarinin ve dekorasyonun vazgeçilmez bir parçası haline gelmiştir. <strong>{district.name}</strong> ilçesinde oturan müşterilerimiz için en yüksek kaliteli porselen plakaları kullanarak, hayalinizdeki mekanları gerçeğe dönüştürüyoruz.
              </p>
              <ul className="list-disc pl-6 space-y-3 text-stone-400">
                <li><strong className="text-white">Ücretsiz Keşif:</strong> {district.name} bölgesindeki projeniz için adresinize geliyor, alanınızı inceliyor ve en doğru ölçüleri ücretsiz alıyoruz.</li>
                <li><strong className="text-white">Kendi İmalathane:</strong> Aracı firmalarla çalışmıyor, malzemeleri kendi profesyonel atölyemizde özenle kesip hazırlıyoruz.</li>
                <li><strong className="text-white">Kusursuz Montaj:</strong> Deneyimli montaj ekibimiz ile {district.name} adresinizde temiz ve hatasız bir kurulum gerçekleştiriyoruz.</li>
                <li><strong className="text-white">Geniş Ürün Yelpazesi:</strong> Mutfak tezgahlarından adalara, banyo tezgahlarından şık TV ünitelerine kadar her alanda Lamar Porselen zarafetini sunuyoruz.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-6 xl:px-12 py-20 text-center">
        <h2 className="text-3xl md:text-4xl font-light mb-6 text-white">
          {district.name} Bölgesindeki Projeleriniz İçin Yanınızdayız
        </h2>
        <p className="text-lg text-stone-400 mb-8 max-w-2xl mx-auto">
          Aradığınız premium yüzey konforunu Lamar Porselen kalitesiyle yaşayın. Müşteri temsilcimiz ile iletişime geçerek detaylı bilgi ve fiyat teklifi alabilirsiniz.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link 
            href="/iletisim" 
            className="px-8 py-4 bg-transparent border border-white/20 text-white font-bold rounded-full hover:bg-white hover:text-stone-950 transition-colors"
          >
            İLETİŞİME GEÇ
          </Link>
          <Link 
            href="/urunler" 
            className="px-8 py-4 bg-sky-500 text-stone-950 font-bold rounded-full hover:bg-sky-500 transition-colors"
          >
            KOLEKSİYONUMUZU İNCELE
          </Link>
        </div>
      </section>
    </main>
  );
}