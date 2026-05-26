import { prisma } from "@/lib/prisma";
import FooterForm from "@/components/admin/FooterForm";

const FOOTER_KEYS = [
  "footer_brand_name",
  "footer_brand_tagline",
  "footer_brand_description",
  "footer_links_title",
  "footer_links",
  "footer_copyright",
  "footer_tagline",
];

export default async function FooterAdminPage() {
  const rows = await prisma.setting.findMany({
    where: { key: { in: FOOTER_KEYS } },
    select: { key: true, value: true },
  });
  const settings = Object.fromEntries(rows.map((r) => [r.key, r.value]));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Footer Yönetimi</h1>
        <p className="text-sm text-gray-400 mt-1">Footer kolonlarını buradan düzenleyin</p>
      </div>
      <FooterForm settings={settings} />
    </div>
  );
}
