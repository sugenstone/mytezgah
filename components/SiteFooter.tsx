import Link from "next/link";
import { contactDetails as staticContactDetails, navLinks } from "@/lib/site-content";
import { getSettings } from "@/lib/actions/settings";

const FOOTER_KEYS = [
  "contact_phone", "contact_email", "contact_address", "contact_hours",
  "footer_brand_name", "footer_brand_tagline", "footer_brand_description",
  "footer_links_title", "footer_links",
  "footer_copyright", "footer_tagline",
];

export default async function SiteFooter() {
  const s = await getSettings(FOOTER_KEYS);

  const contactDetails = [
    { label: "Telefon", value: s["contact_phone"] || staticContactDetails.find(d => d.label === "Telefon")?.value || "" },
    { label: "E-posta", value: s["contact_email"] || staticContactDetails.find(d => d.label === "E-posta")?.value || "" },
    { label: "Atölye", value: s["contact_address"] || staticContactDetails.find(d => d.label === "Atölye")?.value || "" },
    { label: "Çalışma", value: s["contact_hours"] || staticContactDetails.find(d => d.label === "Çalışma")?.value || "" },
  ].filter(d => d.value);

  const brandName = s["footer_brand_name"] || "MyTezgah";
  const brandTagline = s["footer_brand_tagline"] || "Porselen tezgahta kaliteyi yükseltiyoruz.";
  const brandDescription = s["footer_brand_description"] || "Ağırlıklı olarak porselen, belirli projelerde kuvars mutfak tezgahlarında keşif, imalat ve montaj sürecini tek elden yönetiyoruz.";
  const linksTitle = s["footer_links_title"] || "Hızlı erişim";
  const copyright = s["footer_copyright"] || `© ${new Date().getFullYear()} MyTezgah. Tüm hakları saklıdır.`;
  const tagline = s["footer_tagline"] || "İstanbul merkezli porselen mutfak tezgahı imalatı";

  let footerLinks: { label: string; href: string }[] = [];
  try {
    footerLinks = JSON.parse(s["footer_links"] || "[]");
  } catch {
    footerLinks = navLinks.map(l => ({ label: l.label, href: l.href }));
  }
  if (footerLinks.length === 0) {
    footerLinks = [
      ...navLinks.map(l => ({ label: l.label, href: l.href })),
      { label: "İletişim", href: "/iletisim" },
      { label: "Teklif Al", href: "/teklif" },
    ];
  }
  return (
    <footer className="px-4 pb-8 pt-4 md:px-8 border-t border-[var(--line)] bg-[var(--background)]">
      <div className="shell bg-[var(--accent-deep)] px-8 py-16 text-white md:px-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_0.8fr_0.8fr]">
          {/* Brand */}
          <div>
            <img
              src="/mytezgahlogo.svg"
              alt="MyTezgah"
              className="w-[160px] md:w-[200px] h-auto object-contain"
              style={{ filter: "brightness(0) invert(1)" }}
            />
            <h2 className="mt-6 text-3xl font-light leading-snug text-white md:text-5xl">
              {brandTagline}
            </h2>
            <p className="mt-6 max-w-sm text-sm leading-8 text-[#a3a3a3]">
              {brandDescription}
            </p>
          </div>

          {/* Quick links */}
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[#d4d4d4]">{linksTitle}</p>
            <div className="mt-6 flex flex-col gap-4 text-sm tracking-wide text-[#a3a3a3]">
              {footerLinks.map((link) => (
                <Link key={link.href} href={link.href} className="transition-colors hover:text-[var(--accent)]">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[#d4d4d4]">İletişim</p>
            <div className="mt-6 flex flex-col gap-6 text-sm leading-7 text-[#a3a3a3]">
              {contactDetails.map((item) => (
                <div key={item.label}>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#737373]">
                    {item.label}
                  </p>
                  <p className="mt-1.5">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col gap-4 border-t border-[#333333] pt-8 text-[11px] uppercase tracking-widest text-[#737373] md:flex-row md:items-center md:justify-between">
          <p>{copyright}</p>
          <p>{tagline}</p>
        </div>
      </div>
    </footer>
  );
}