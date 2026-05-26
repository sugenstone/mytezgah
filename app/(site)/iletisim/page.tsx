import PageIntro from "@/components/PageIntro";
import PageBlockRenderer from "@/components/blocks/PageBlockRenderer";
import ContactBlock from "@/components/blocks/ContactBlock";
import { contactDetails as staticContactDetails } from "@/lib/site-content";
import { getSettings } from "@/lib/actions/settings";

export const dynamic = "force-dynamic";

export default async function Iletisim() {
  const s = await getSettings(["contact_phone", "contact_email", "contact_address", "contact_hours"]);

  const details = [
    { label: "Telefon", value: s["contact_phone"] || staticContactDetails.find(d => d.label === "Telefon")?.value || "" },
    { label: "E-posta", value: s["contact_email"] || staticContactDetails.find(d => d.label === "E-posta")?.value || "" },
    { label: "Atölye", value: s["contact_address"] || staticContactDetails.find(d => d.label === "Atölye")?.value || "" },
    { label: "Çalışma", value: s["contact_hours"] || staticContactDetails.find(d => d.label === "Çalışma")?.value || "" },
  ].filter(d => d.value);

  const fallback = (
    <>
      <PageIntro
        eyebrow="Doğrudan iletişim"
        title="Projenizi paylaşın, size net bir yol haritası çıkaralım."
        description="Ölçü, porselen renk tercihi, teslim süresi veya uygulama detayı fark etmeksizin, kısa bir özetle bize ulaşabilirsiniz."
      />
      <ContactBlock data={{ eyebrow: "Atölye ve ofis", title: "Bize ulaşın", details, showForm: true }} />
    </>
  );

  return <PageBlockRenderer page="iletisim" fallback={fallback} />;
}
