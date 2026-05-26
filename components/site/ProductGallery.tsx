"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { Camera, Box, Expand, Minimize, RefreshCcw, Settings2 } from "lucide-react";
import type { PresetParams } from "@/components/three/SurfaceMesh";
import { ENVIRONMENTS } from "@/lib/environments";

const ProductViewer = dynamic(() => import("@/components/three/ProductViewer"), { ssr: false });

interface GalleryImage {
  url: string;
  alt?: string | null;
}

interface Props {
  images: GalleryImage[];
  productName: string;
  isNew?: boolean;
  mainImage?: string | null;
  preset?: PresetParams & { environment?: string } | null;
}

export default function ProductGallery({ images, productName, isNew, mainImage, preset }: Props) {
  const has3D = !!(mainImage && preset);

  const displayImages: GalleryImage[] = images.length
    ? images
    : mainImage
      ? [{ url: mainImage, alt: productName }]
      : [];

  const [mode, setMode] = useState<"2d" | "3d">(has3D ? "3d" : "2d");
  const [selectedImage, setSelectedImage] = useState<string | null>(displayImages[0]?.url ?? mainImage ?? null);
  const [customEnv, setCustomEnv] = useState<string>(preset?.environment ?? "ph:studio_small_08");
  const [customBlur, setCustomBlur] = useState<number>(0);
  const [showSettings, setShowSettings] = useState(false);
  const [resetSignal, setResetSignal] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const viewerFrameRef = useRef<HTMLDivElement>(null);

  const presetParams: PresetParams | null = preset
    ? {
        roughness: preset.roughness,
        metalness: preset.metalness,
        clearcoat: preset.clearcoat,
        clearcoatRoughness: preset.clearcoatRoughness,
        reflectivity: preset.reflectivity,
        envMapIntensity: preset.envMapIntensity,
        normalScale: preset.normalScale,
        displacementScale: preset.displacementScale,
        textureRepeat: preset.textureRepeat,
        baseColor: preset.baseColor,
      }
    : null;

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  async function toggleFullscreen() {
    const frame = viewerFrameRef.current;
    if (!frame) return;
    if (document.fullscreenElement) {
      await document.exitFullscreen();
      setIsFullscreen(false);
      return;
    }
    await frame.requestFullscreen();
    setIsFullscreen(true);
  }

  return (
    <div className="space-y-4">
      <div className="overflow-hidden border border-[var(--line)] bg-[var(--background)] shadow-xl">
        {/* Mode toggle bar */}
        <div className="flex flex-col gap-3 border-b border-[var(--line)] bg-[var(--surface-strong)] px-4 py-3 sm:px-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-1.5 bg-[var(--surface)] p-1">
            <button
              type="button"
              onClick={() => setMode("2d")}
              className={`inline-flex items-center gap-1.5 px-4 py-2 text-[10px] font-black tracking-[0.2em] uppercase transition-all ${
                mode === "2d" ? "bg-[var(--foreground)] text-[var(--background)] shadow-sm" : "text-[var(--muted)] hover:text-[var(--foreground)]"
              }`}
            >
              <Camera className="h-3.5 w-3.5" /> Görsel
            </button>
            {has3D && (
              <button
                type="button"
                onClick={() => setMode("3d")}
                className={`inline-flex items-center gap-1.5 px-4 py-2 text-[10px] font-black tracking-[0.2em] uppercase transition-all ${
                  mode === "3d" ? "bg-[var(--foreground)] text-[var(--background)] shadow-sm" : "text-[var(--muted)] hover:text-[var(--foreground)]"
                }`}
              >
                <Box className="h-3.5 w-3.5" /> 3D
              </button>
            )}
          </div>
          <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-[var(--muted)]">
            {isNew && <span className="bg-[var(--accent)] px-2.5 py-1.5 text-[var(--background)]">Yeni Seri</span>}
          </div>
        </div>

        {/* Viewer frame */}
        <div ref={viewerFrameRef} className="relative aspect-auto h-[60vh] min-h-[400px] w-full overflow-hidden bg-[var(--surface)] group">
          {mode === "3d" && has3D && presetParams && mainImage ? (
            <>
              <ProductViewer
                textureUrl={mainImage}
                preset={presetParams}
                environment={customEnv}
                backgroundBlurriness={customBlur}
                resetSignal={resetSignal}
                initialShape="plate"
                isFullscreen={isFullscreen}
              />
              {/* Top-left controls */}
              <div className="absolute left-4 top-4 z-20 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setResetSignal((v) => v + 1)}
                  className="inline-flex items-center gap-2 bg-[var(--surface-strong)] px-3 py-2 text-[10px] font-black uppercase tracking-[0.15em] text-[var(--foreground)] shadow-sm backdrop-blur-md hover:bg-[var(--surface)]"
                >
                  <RefreshCcw className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Sıfırla</span>
                </button>
                <button
                  type="button"
                  onClick={toggleFullscreen}
                  className="inline-flex items-center gap-2 bg-[var(--surface-strong)] px-3 py-2 text-[10px] font-black uppercase tracking-[0.15em] text-[var(--foreground)] shadow-sm backdrop-blur-md hover:bg-[var(--surface)]"
                >
                  {isFullscreen ? <Minimize className="h-3.5 w-3.5" /> : <Expand className="h-3.5 w-3.5" />}
                  <span className="hidden sm:inline">{isFullscreen ? "Kapat" : "Tam Ekran"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowSettings(!showSettings)}
                  className={`inline-flex items-center gap-2 px-3 py-2 text-[10px] font-black uppercase tracking-[0.15em] shadow-sm backdrop-blur-md transition-all ${
                    showSettings ? "bg-[var(--foreground)] text-[var(--background)]" : "bg-[var(--surface-strong)] text-[var(--foreground)] hover:bg-[var(--surface)]"
                  }`}
                >
                  <Settings2 className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Ortam</span>
                </button>
              </div>

              {/* Environment settings panel */}
              {showSettings && (
                <div className="absolute left-4 right-4 top-16 z-30 border border-[var(--line)] bg-[var(--background)] shadow-2xl sm:left-auto sm:right-4 sm:top-4 sm:w-64">
                  <div className="border-b border-[var(--line)] bg-[var(--surface-strong)] px-4 py-3 flex items-center justify-between">
                    <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-[var(--foreground)]">Ortam Ayarları</h4>
                    <button
                      type="button"
                      onClick={() => setShowSettings(false)}
                      className="p-1 hover:bg-[var(--surface)] transition-colors text-[var(--muted)]"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M18 6 6 18M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                  <div className="flex flex-col gap-4 p-4">
                    <div className="space-y-2">
                      <label className="text-[9px] font-black uppercase tracking-widest text-stone-500">Mekan Seçimi</label>
                      <select
                        className="w-full text-xs border border-stone-200 bg-stone-50 p-2 font-medium text-stone-700 outline-none focus:border-stone-400"
                        value={customEnv}
                        onChange={(e) => setCustomEnv(e.target.value)}
                      >
                        {ENVIRONMENTS.map((env) => (
                          <option key={env.id} value={env.id}>
                            {env.category} - {env.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <label className="text-[9px] font-black uppercase tracking-widest text-stone-500">Arka Plan Netliği</label>
                        <span className="text-[9px] font-black text-stone-400">{Math.round(customBlur * 100)}%</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="1"
                        step="0.05"
                        value={customBlur}
                        onChange={(e) => setCustomBlur(parseFloat(e.target.value))}
                        className="w-full h-1 bg-stone-200 appearance-none outline-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:bg-stone-900"
                      />
                      <p className="text-[8px] text-stone-400 uppercase tracking-widest text-right mt-1">Düşük = Net Arka Plan</p>
                    </div>
                  </div>
                </div>
              )}
            </>
          ) : selectedImage ? (
            <img
              src={selectedImage}
              alt={displayImages.find((img) => img.url === selectedImage)?.alt ?? productName}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-stone-100">
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-stone-500">Görsel Yok</span>
            </div>
          )}
        </div>
      </div>

      {/* Thumbnail strip */}
      {mode === "2d" && displayImages.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-2 snap-x">
          {displayImages.map((image, index) => {
            const active = selectedImage === image.url;
            return (
              <button
                key={`${image.url}-${index}`}
                type="button"
                onClick={() => setSelectedImage(image.url)}
                className={`shrink-0 snap-start overflow-hidden border-2 transition-all ${
                  active ? "border-stone-900 opacity-100" : "border-transparent opacity-60 hover:opacity-100"
                }`}
              >
                <div className="h-20 w-28 bg-stone-100">
                  <img src={image.url} alt="" className="h-full w-full object-cover" />
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
