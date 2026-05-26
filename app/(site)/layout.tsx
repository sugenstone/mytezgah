import Navbar from "@/components/Navbar";
import SiteFooter from "@/components/SiteFooter";
import WhatsAppButton from "@/components/site/WhatsAppButton";

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />
      <div className="flex-1 overflow-x-hidden pt-[68px]">{children}</div>
      <SiteFooter />
      <WhatsAppButton />
    </>
  );
}
