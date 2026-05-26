"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import type { Media, SurfacePreset } from "@prisma/client";
import { Camera, Box, Expand, Minimize, RefreshCcw, ScanEye, Settings2 } from "lucide-react";
import type { PresetParams } from "@/components/three/SurfaceMesh";
import { ENVIRONMENTS } from "@/lib/environments";

const ProductViewer = dynamic(() => import("@/components/three/ProductViewer"), { ssr: false });

interface Props {
  images: Media[];
  productName: string;
  isNew: boolean;
  mainImage: string | null;
  preset: SurfacePreset | null;
}

interface DisplayImage {
  url: string;
  alt?: string | null;
  title?: string | null;
}

export default function ProductGallery({ images, productName, isNew, mainImage, preset }: Props) {
  const has3D = !!(mainImage && preset);
  const displayImages: DisplayImage[] = images.length
    ? images.map((image) => ({ url: image.url, alt: image.alt, title: image.title }))
    : mainImage
      ? [{ url: mainImage, alt: productName, title: productName }]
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
      <div className="overflow-hidden border border-stone-200 bg-white shadow-xl">
        <div className="flex flex-col gap-3 border-b border-stone-100 bg-stone-50/50 px-4 py-3 sm:px-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-1.5 bg-stone-200/50 p-1">
            <button
              type="button"
              onClick={() => setMode("2d")}
              className={`inline-flex items-center gap-1.5 px-4 py-2 text-[10px] font-black tracking-[0.2em] uppercase transition-all ${
                mode === "2d" ? "bg-stone-900 text-white shadow-sm" : "text-stone-500 hover:text-stone-900"
              }`}
            >
              <Camera className="h-3.5 w-3.5" /> Görsel
            </button>
            {has3D && (
              <button
                type="button"
                onClick={() => setMode("3d")}
                className={`inline-flex items-center gap-1.5 px-4 py-2 text-[10px] font-black tracking-[0.2em] uppercase transition-all ${
                  mode === "3d" ? "bg-stone-900 text-white shadow-sm" : "text-stone-500 hover:text-stone-900"
                }`}
              >
                <Box className="h-3.5 w-3.5" /> 3D
              </button>
            )}
          </div>
          
          <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-stone-500">
             {isNew && <span className="bg-sky-100 px-2.5 py-1.5 text-sky-700">Yeni Seri</span>}
          </div>
        </div>

        <div ref={viewerFrameRef} className="relative aspect-auto h-[60vh] min-h-[400px] w-full overflow-hidden bg-stone-100 group">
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
              <div className="absolute left-4 top-4 z-20 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setResetSignal((value) => value + 1)}
                  className="inline-flex items-center gap-2 bg-white/90 px-3 py-2 text-[10px] font-black uppercase tracking-[0.15em] text-stone-700 shadow-sm backdrop-blur-md hover:bg-white"
                >
                  <RefreshCcw className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Sıfırla</span>
                </button>
                <button
                  type="button"
                  onClick={toggleFullscreen}
                  className="inline-flex items-center gap-2 bg-white/90 px-3 py-2 text-[10px] font-black uppercase tracking-[0.15em] text-stone-700 shadow-sm backdrop-blur-md hover:bg-white"
                >
                  {isFullscreen ? <Minimize className="h-3.5 w-3.5" /> : <Expand className="h-3.5 w-3.5" />}
                  <span className="hidden sm:inline">{isFullscreen ? "Kapat" : "Tam Ekran"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowSettings(!showSettings)}
                  className={`inline-flex items-center gap-2 px-3 py-2 text-[10px] font-black uppercase tracking-[0.15em] shadow-sm backdrop-blur-md transition-all ${
                    showSettings ? "bg-stone-900 text-white" : "bg-white/90 text-stone-700 hover:bg-white"
                  }`}
                >
                  <Settings2 className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Ortam</span>
                </button>
              </div>

              {showSettings && (
                <div className="absolute left-4 right-4 top-16 z-30 border border-stone-200 bg-white shadow-2xl sm:left-auto sm:right-4 sm:top-4 sm:w-64">
                  <div className="border-b border-stone-100 bg-stone-50 px-4 py-3 flex items-center justify-between">
                    <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-stone-900">Ortam Ayarları</h4>
                    <button
                      type="button"
                      onClick={() => setShowSettings(false)}
                      className="p-1 hover:bg-stone-200 transition-colors text-stone-500"
                      aria-label="Kapat"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 6 6 18M6 6l12 12"/></svg>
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
                        <label className="text-[9px] font-black uppercase tracking-widest text-stone-500">Netlik</label>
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
                      <p className="text-[8px] text-stone-400 uppercase tracking-widest text-right mt-1">Düşük değer = Net Arka Plan</p>
                    </div>
                  </div>
                </div>
              )}
            </>
          ) : selectedImage ? (
            <img
              src={selectedImage}
              alt={displayImages.find((image) => image.url === selectedImage)?.alt || productName}
              title={displayImages.find((image) => image.url === selectedImage)?.title || productName}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-stone-100">
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-stone-500">Görsel Yok</span>
            </div>
          )}
        </div>
      </div>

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
