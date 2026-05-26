"use client";

import dynamic from "next/dynamic";
import type { PresetParams } from "./SurfaceMesh";

// WebGL only runs in the browser — SSR disabled
const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

export default function HeroSceneLoader({
  textureUrl,
  preset,
}: {
  textureUrl: string;
  preset?: PresetParams;
}) {
  return <HeroScene textureUrl={textureUrl} preset={preset} />;
}
