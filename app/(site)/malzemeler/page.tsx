import PageIntro from "@/components/PageIntro";
import PageBlockRenderer from "@/components/blocks/PageBlockRenderer";
import ContentImageBlock from "@/components/blocks/ContentImageBlock";
import { materials as staticMaterials } from "@/lib/site-content";

export const dynamic = "force-dynamic";

const staticFallback = (
  <>
    <PageIntro
      eyebrow="Malzeme rehberi"
      title="Ağırlıklı olarak porselen, destekleyici olarak kuvars çalışıyoruz."
      description="Porselen ve kuvars seçimlerinde UV dayanımı, emicilik, çizilme direnci ve uzun vadeli estetik beklenti birlikte değerlendirilmelidir."
      aside="Doğru malzeme seçimi, mutfağın sadece bugünkü fotoğraflarını değil, üç yıl sonraki kullanım hissini de belirler."
    />
    <ContentImageBlock data={{ items: staticMaterials.map((m, i) => ({ ...m, imagePosition: i % 2 === 1 ? "right" : "left" })) }} />
  </>
);

export default function Malzemeler() {
  return <PageBlockRenderer page="malzemeler" fallback={staticFallback} />;
}
