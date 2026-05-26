import type { MapData } from "@/lib/blocks";

interface Props {
  data: MapData;
}

function buildEmbedUrl(data: MapData): string {
  if (data.embedUrl) return data.embedUrl;
  if (data.lat != null && data.lng != null) {
    const zoom = data.zoom ?? 16;
    return `https://maps.google.com/maps?q=${data.lat},${data.lng}&z=${zoom}&output=embed`;
  }
  return "";
}

export default function MapBlock({ data }: Props) {
  const { title, height = 480 } = data;
  const embedUrl = buildEmbedUrl(data);

  if (!embedUrl) return null;

  return (
    <section className="px-4 py-12 md:px-8 md:py-16">
      <div className="shell space-y-5">
        {title && (
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[var(--accent)]">
            {title}
          </p>
        )}
        <div className="w-full overflow-hidden rounded-xl border border-[var(--line)]">
          <iframe
            src={embedUrl}
            width="100%"
            height={height}
            style={{ border: 0, display: "block" }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title={title ?? "Konum haritası"}
          />
        </div>
      </div>
    </section>
  );
}
