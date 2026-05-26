import PageIntro from "@/components/PageIntro";
import PageBlockRenderer from "@/components/blocks/PageBlockRenderer";
import StatsBlock from "@/components/blocks/StatsBlock";
import GridBlock from "@/components/blocks/GridBlock";
import { highlights, stats } from "@/lib/site-content";

export const dynamic = "force-dynamic";

const staticFallback = (
  <>
    <PageIntro
      eyebrow="Atölye profili"
      title="Bizim için iyi bir tezgah, iyi bir porselen işçiliğiyle başlar."
      description="MyTezgah, mutfak tezgahı üretimini sadece malzeme satışı olarak görmez. Keşiften montaja kadar tüm detayları yöneten butik bir porselen uygulama atölyesidir."
      aside="Mutfakta görülen temiz çizgi, sahada görünmeyen birçok teknik karar ve uygulama disiplininin sonucudur."
    />
    <StatsBlock data={{ items: stats, variant: "bordered" }} />
    <GridBlock data={{ columns: 3, variant: "highlight", items: highlights.map((h) => ({ title: h.title, description: h.description })) }} />
  </>
);

export default function Hakkimizda() {
  return <PageBlockRenderer page="hakkimizda" fallback={staticFallback} />;
}
