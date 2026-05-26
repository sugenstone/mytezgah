import Link from "next/link";
import { istanbulDistricts } from "@/lib/districts";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Lamar Porselen İstanbul Hizmet Bölgelerimiz | Ücretsiz Keşif & Montaj",
  description: "Lamar Porselen olarak İstanbul'un 39 ilçesinde mutfak tezgahı, banyo tezgahı, ada tezgahı ve masa imalatı yapıyoruz. Ücretsiz keşif için hemen bize ulaşın.",
};

export default function ServicesPage() {
  return (
    <main className="pt-32 pb-16 min-h-screen">
      <div className="container mx-auto px-6 xl:px-12">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extralight tracking-tight mb-6">
            İstanbul <span className="font-black text-sky-500">Hizmet Bölgelerimiz</span>
          </h1>
          <p className="text-lg text-stone-400">
            Lamar Porselen kalitesiyle İstanbul'un her noktasına hizmet veriyoruz. 
            Mutfak tezgahı, banyo tezgahı, ada tezgahı, masa ve TV ünitesi gibi porselen seramik uygulamalarında ücretsiz keşif, imalat ve montaj desteğimizle yanınızdayız.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {istanbulDistricts.map((district) => (
            <Link 
              key={district.slug} 
              href={`/hizmet-bolgelerimiz/${district.slug}`}
              className="bg-stone-900 border border-white/10 rounded-xl p-4 text-center hover:bg-sky-500 hover:text-stone-950 transition-all duration-300 group"
            >
              <h3 className="font-bold tracking-wide group-hover:text-stone-950 text-white">
                {district.name}
              </h3>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}