/**
 * Polyhaven HDRI environment options for the 3D viewer.
 * HDR format via Polyhaven CDN: https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/1k/{slug}_1k.hdr
 * Thumbnails: https://cdn.polyhaven.com/asset_img/thumbs/{slug}.png?width=200
 * License: CC0 (Public Domain) — https://polyhaven.com/license
 */

export interface EnvironmentDef {
  /** Value stored in DB / used as key */
  id: string;
  /** Display label (TR) */
  label: string;
  /** Short category descriptor */
  category: "Stüdyo" | "İç Mekan" | "Dış Mekan" | "Dramatik";
  /** Source type */
  source: "polyhaven" | "drei";
  /** Polyhaven slug (if source === 'polyhaven') */
  slug?: string;
  /** Built-in drei preset name (if source === 'drei') */
  preset?: DreiEnvironmentPreset;
}

export type DreiEnvironmentPreset =
  | "studio"
  | "apartment"
  | "city"
  | "dawn"
  | "forest"
  | "lobby"
  | "night"
  | "park"
  | "sunset"
  | "warehouse";

export const ENVIRONMENTS: EnvironmentDef[] = [
  // ─── Studio ──────────────────────────────────────────────────
  {
    id: "ph:studio_small_08",
    label: "Stüdyo Nötr",
    category: "Stüdyo",
    source: "polyhaven",
    slug: "studio_small_08",
  },
  {
    id: "ph:brown_photostudio_01",
    label: "Kahve Fotoğraf Stüdyosu",
    category: "Stüdyo",
    source: "polyhaven",
    slug: "brown_photostudio_01",
  },
  {
    id: "ph:studio_small_03",
    label: "Stüdyo Sıcak",
    category: "Stüdyo",
    source: "polyhaven",
    slug: "studio_small_03",
  },
  {
    id: "ph:monochrome_studio_02",
    label: "Monokrom Stüdyo",
    category: "Stüdyo",
    source: "polyhaven",
    slug: "monochrome_studio_02",
  },
  // ─── Indoor ──────────────────────────────────────────────────
  {
    id: "ph:empty_warehouse_01",
    label: "Boş Depo",
    category: "İç Mekan",
    source: "polyhaven",
    slug: "empty_warehouse_01",
  },
  {
    id: "ph:autoshop",
    label: "Atölye",
    category: "İç Mekan",
    source: "polyhaven",
    slug: "autoshop_01",
  },
  {
    id: "ph:old_hall",
    label: "Eski Salon",
    category: "İç Mekan",
    source: "polyhaven",
    slug: "old_hall",
  },
  {
    id: "ph:entrance_hall",
    label: "Giriş Holü",
    category: "İç Mekan",
    source: "polyhaven",
    slug: "entrance_hall",
  },
  // ─── Outdoor ─────────────────────────────────────────────────
  {
    id: "ph:san_giuseppe_bridge_2",
    label: "Köprü (Gün Işığı)",
    category: "Dış Mekan",
    source: "polyhaven",
    slug: "san_giuseppe_bridge",
  },
  {
    id: "ph:rogland_overcast",
    label: "Kapalı Gökyüzü",
    category: "Dış Mekan",
    source: "polyhaven",
    slug: "rogland_overcast",
  },
  {
    id: "ph:kloppenheim_06",
    label: "Açık Alan",
    category: "Dış Mekan",
    source: "polyhaven",
    slug: "kloppenheim_06",
  },
  {
    id: "ph:symmetrical_garden_02",
    label: "Bahçe",
    category: "Dış Mekan",
    source: "polyhaven",
    slug: "symmetrical_garden_02",
  },
  // ─── Dramatic ────────────────────────────────────────────────
  {
    id: "ph:the_sky_is_on_fire",
    label: "Dramatik Gün Batımı",
    category: "Dramatik",
    source: "polyhaven",
    slug: "the_sky_is_on_fire",
  },
  {
    id: "ph:dikhololo_night_02",
    label: "Gece Gökyüzü",
    category: "Dramatik",
    source: "polyhaven",
    slug: "dikhololo_night",
  },
  {
    id: "ph:dancing_hall",
    label: "Dans Salonu",
    category: "Dramatik",
    source: "polyhaven",
    slug: "dancing_hall",
  },
];

/** Default environment for new presets */
export const DEFAULT_ENV_ID = "ph:studio_small_08";

/** Build the HDR file URL for a Polyhaven slug (1k resolution) */
export function polyhavenHdrUrl(slug: string): string {
  return `https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/1k/${slug}_1k.hdr`;
}

/** Thumbnail URL from Polyhaven CDN */
export function polyhavenThumbUrl(slug: string): string {
  return `https://cdn.polyhaven.com/asset_img/thumbs/${slug}.png?width=200`;
}

/** Resolve an environment ID to a valid prop shape for drei's <Environment> */
export function resolveEnv(id: string): { files?: string; preset?: DreiEnvironmentPreset } {
  const def = ENVIRONMENTS.find((e) => e.id === id);
  if (!def) return { preset: "studio" };
  if (def.source === "polyhaven" && def.slug) {
    return { files: polyhavenHdrUrl(def.slug) };
  }
  return { preset: def.preset ?? "studio" };
}
