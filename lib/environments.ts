/**
 * Polyhaven HDRI environment options for the 3D viewer.
 * HDR format via Polyhaven CDN: https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/1k/{slug}_1k.hdr
 * Thumbnails: https://cdn.polyhaven.com/asset_img/thumbs/{slug}.png?width=200
 * License: CC0 (Public Domain) — https://polyhaven.com/license
 */

export interface EnvironmentDef {
  id: string;
  label: string;
  category: "Stüdyo" | "İç Mekan" | "Dış Mekan" | "Dramatik";
  source: "polyhaven" | "drei";
  slug?: string;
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
  // ─── Stüdyo ──────────────────────────────────────────────────
  { id: "ph:studio_small_08", label: "Stüdyo Nötr", category: "Stüdyo", source: "polyhaven", slug: "studio_small_08" },
  { id: "ph:brown_photostudio_01", label: "Kahve Fotoğraf Stüdyosu", category: "Stüdyo", source: "polyhaven", slug: "brown_photostudio_01" },
  { id: "ph:studio_small_03", label: "Stüdyo Sıcak", category: "Stüdyo", source: "polyhaven", slug: "studio_small_03" },
  { id: "ph:monochrome_studio_02", label: "Monokrom Stüdyo", category: "Stüdyo", source: "polyhaven", slug: "monochrome_studio_02" },
  // ─── İç Mekan ────────────────────────────────────────────────
  { id: "ph:empty_warehouse_01", label: "Boş Depo", category: "İç Mekan", source: "polyhaven", slug: "empty_warehouse_01" },
  { id: "ph:autoshop", label: "Atölye", category: "İç Mekan", source: "polyhaven", slug: "autoshop_01" },
  { id: "ph:old_hall", label: "Eski Salon", category: "İç Mekan", source: "polyhaven", slug: "old_hall" },
  { id: "ph:entrance_hall", label: "Giriş Holü", category: "İç Mekan", source: "polyhaven", slug: "entrance_hall" },
  // ─── Dış Mekan ───────────────────────────────────────────────
  { id: "ph:san_giuseppe_bridge_2", label: "Köprü (Gün Işığı)", category: "Dış Mekan", source: "polyhaven", slug: "san_giuseppe_bridge" },
  { id: "ph:rogland_overcast", label: "Kapalı Gökyüzü", category: "Dış Mekan", source: "polyhaven", slug: "rogland_overcast" },
  { id: "ph:kloppenheim_06", label: "Açık Alan", category: "Dış Mekan", source: "polyhaven", slug: "kloppenheim_06" },
  { id: "ph:symmetrical_garden_02", label: "Bahçe", category: "Dış Mekan", source: "polyhaven", slug: "symmetrical_garden_02" },
  // ─── Dramatik ────────────────────────────────────────────────
  { id: "ph:the_sky_is_on_fire", label: "Dramatik Gün Batımı", category: "Dramatik", source: "polyhaven", slug: "the_sky_is_on_fire" },
  { id: "ph:dikhololo_night_02", label: "Gece Gökyüzü", category: "Dramatik", source: "polyhaven", slug: "dikhololo_night" },
  { id: "ph:dancing_hall", label: "Dans Salonu", category: "Dramatik", source: "polyhaven", slug: "dancing_hall" },
];

export const DEFAULT_ENV_ID = "ph:studio_small_08";

export function polyhavenHdrUrl(slug: string): string {
  return `https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/1k/${slug}_1k.hdr`;
}

export function polyhavenThumbUrl(slug: string): string {
  return `https://cdn.polyhaven.com/asset_img/thumbs/${slug}.png?width=200`;
}

export function resolveEnv(id: string): { files?: string; preset?: DreiEnvironmentPreset } {
  const def = ENVIRONMENTS.find((e) => e.id === id);
  if (!def) return { preset: "studio" };
  if (def.source === "polyhaven" && def.slug) {
    return { files: polyhavenHdrUrl(def.slug) };
  }
  return { preset: def.preset ?? "studio" };
}
