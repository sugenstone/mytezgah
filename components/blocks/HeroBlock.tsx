import Link from "next/link";
import AnimateIn from "@/components/AnimateIn";
import type { HeroData } from "@/lib/blocks";
import HeroSceneLoader from "@/components/three/HeroSceneLoader";
import { getHeroProduct } from "@/lib/actions/product";
import type { PresetParams } from "@/components/three/SurfaceMesh";

export default async function HeroBlock({ data }: { data: HeroData }) {
  const scene = data.scene ?? "none";
  const showViewer = scene === "viewer" && !!data.sceneProductId;

  // Ürün verisi yalnızca viewer modunda gerekli
  let textureUrl = "";
  let preset: PresetParams | undefined;

  if (showViewer) {
    const product = await getHeroProduct(data.sceneProductId!);
    textureUrl = product?.mainImage ?? "";
    if (product?.surfacePreset) {
      preset = product.surfacePreset as PresetParams;
    }
  }

  // viewer modunda ama ürünün görseli yoksa normal görsel moduna düş
  const renderViewer = showViewer && !!textureUrl;

  return (
    <section className="grid-lines relative overflow-hidden px-4 pb-20 pt-16 md:px-8 md:pb-28 md:pt-24">
      <div className="shell grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <AnimateIn>
          <span className="eyebrow">İstanbul merkezli porselen tezgah imalatı</span>
          <h1 className="section-title mt-7 max-w-[680px]">{data.title}</h1>
          <p className="section-copy mt-6 max-w-xl">{data.subtitle}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href={data.cta1Href} className="btn-primary">{data.cta1Label}</Link>
            <Link href={data.cta2Href} className="btn-secondary">{data.cta2Label}</Link>
          </div>
        </AnimateIn>

        {/* ── 3D ürün görüntüleyici ── */}
        {renderViewer && (
          <AnimateIn delay={0.1} scale className="relative z-10">
            <div className="h-[340px] md:h-[480px] lg:h-[580px] w-full">
              <HeroSceneLoader textureUrl={textureUrl} preset={preset} />
            </div>
          </AnimateIn>
        )}

        {/* ── Statik arka plan görseli ── */}
        {!renderViewer && data.bgImage && (
          <AnimateIn delay={0.1} scale className="relative z-10">
            <div className="relative overflow-hidden bg-white/20 p-4">
              <div
                className="h-[580px] bg-cover bg-center filter grayscale-[20%] contrast-125"
                style={{
                  backgroundImage: `linear-gradient(180deg, rgba(28,28,28,0.02), rgba(28,28,28,0.2)), url(${data.bgImage})`,
                }}
              />
              <div className="absolute left-10 top-10 max-w-[220px] bg-white/95 p-6 shadow-2xl">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--accent)]">Butik detay</p>
                <p className="mt-3 text-base font-medium leading-relaxed text-[var(--accent-deep)]">
                  Kenar formu, eviye entegrasyonu ve siperlik çözümü birlikte tasarlanır.
                </p>
              </div>
              <div className="absolute bottom-10 right-10 max-w-[220px] bg-[var(--accent-deep)] p-6 text-white shadow-2xl">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/50">Malzeme seçimi</p>
                <p className="mt-3 text-base font-medium leading-relaxed">Porselen ve kuvars yüzeylerde malzeme danışmanlığı.</p>
              </div>
            </div>
          </AnimateIn>
        )}
      </div>
    </section>
  );
}
