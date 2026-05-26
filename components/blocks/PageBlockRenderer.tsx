import { getVisiblePageBlocks } from "@/lib/actions/blocks";
import type { PageBlock, HeroData, PageIntroData, ContentImageData, GridData, StatsData, ProcessData, ContactData, AboutUsData, MapData, CtaData, BrandMarqueeData } from "@/lib/blocks";
import HeroBlock from "./HeroBlock";
import PageIntroBlock from "./PageIntroBlock";
import ContentImageBlock from "./ContentImageBlock";
import GridBlock from "./GridBlock";
import StatsBlock from "./StatsBlock";
import ProcessBlock from "./ProcessBlock";
import ContactBlock from "./ContactBlock";
import AboutUsBlock from "./AboutUsBlock";
import MapBlock from "./MapBlock";
import CtaBlock from "./CtaBlock";
import BrandsMarqueeBlock from "./BrandsMarqueeBlock";

function renderBlock(block: PageBlock) {
  switch (block.type) {
    case "hero":
      return <HeroBlock key={block.id} data={block.data as HeroData} />;
    case "page_intro":
      return <PageIntroBlock key={block.id} data={block.data as PageIntroData} />;
    case "content_image":
      return <ContentImageBlock key={block.id} data={block.data as ContentImageData} />;
    case "grid":
      return <GridBlock key={block.id} data={block.data as GridData} />;
    case "stats":
      return <StatsBlock key={block.id} data={block.data as StatsData} />;
    case "process":
      return <ProcessBlock key={block.id} data={block.data as ProcessData} />;
    case "contact":
      return <ContactBlock key={block.id} data={block.data as ContactData} />;
    case "about_us":
      return <AboutUsBlock key={block.id} data={block.data as AboutUsData} />;
    case "map":
      return <MapBlock key={block.id} data={block.data as MapData} />;
    case "cta":
      return <CtaBlock key={block.id} data={block.data as CtaData} />;
    case "brand_marquee":
      return <BrandsMarqueeBlock key={block.id} data={block.data as BrandMarqueeData} />;
    default:
      return null;
  }
}

interface Props {
  page: string;
  fallback?: React.ReactNode;
}

export default async function PageBlockRenderer({ page, fallback }: Props) {
  const blocks = await getVisiblePageBlocks(page);

  if (blocks.length === 0) {
    return <>{fallback}</>;
  }

  return <>{blocks.map(renderBlock)}</>;
}
