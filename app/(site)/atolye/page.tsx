import PageBlockRenderer from "@/components/blocks/PageBlockRenderer";
import PageIntro from "@/components/PageIntro";

export const dynamic = "force-dynamic";

const staticFallback = (
  <PageIntro
    eyebrow="Atölye"
    title="Porselen tezgah üretiminde disiplinli bir süreç."
    description="Keşiften montaja kadar tüm detayları yöneten butik bir porselen uygulama atölyesi."
  />
);

export default function AtolyePage() {
  return <PageBlockRenderer page="atolye" fallback={staticFallback} />;
}
