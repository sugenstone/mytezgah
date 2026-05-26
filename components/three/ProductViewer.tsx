"use client";

import { Canvas, useThree } from "@react-three/fiber";
import { OrbitControls, Environment, ContactShadows, AdaptiveDpr } from "@react-three/drei";
import * as THREE from "three";
import { Suspense, useEffect, useRef, useState } from "react";
import SurfaceMesh, { type PresetParams, type ShapeType } from "./SurfaceMesh";
import { Box, Circle, Square, RotateCw, Pause } from "lucide-react";
import { resolveEnv } from "@/lib/environments";

interface Props {
  textureUrl: string;
  preset: PresetParams;
  environment?: string;
  backgroundBlurriness?: number;
  resetSignal?: number;
  initialShape?: ShapeType;
  className?: string;
  showShapeToggle?: boolean;
  isFullscreen?: boolean;
}

function ViewerControls({ resetSignal }: { resetSignal: number }) {
  const controlsRef = useRef<any>(null);
  const { camera } = useThree();

  useEffect(() => {
    camera.position.set(3, 2.5, 4);
    camera.lookAt(0, 0, 0);
    if (controlsRef.current) {
      controlsRef.current.target.set(0, 0, 0);
      controlsRef.current.update();
    }
  }, [camera, resetSignal]);

  return (
    <OrbitControls
      ref={controlsRef}
      enablePan={false}
      minDistance={3}
      maxDistance={8}
      minPolarAngle={Math.PI / 6}
      maxPolarAngle={Math.PI / 1.8}
    />
  );
}

export default function ProductViewer({
  textureUrl,
  preset,
  environment = "ph:studio_small_08",
  backgroundBlurriness = 0,
  resetSignal = 0,
  initialShape = "plate",
  className,
  showShapeToggle = true,
  isFullscreen = false,
}: Props) {
  const [shape, setShape] = useState<ShapeType>(initialShape);
  const [autoRotate, setAutoRotate] = useState(true);

  const envProps = resolveEnv(environment);

  return (
    <div className={`relative w-full h-full bg-linear-to-br from-gray-50 to-gray-100 ${className ?? ""}`}>
      <Canvas
        shadows={{ type: THREE.PCFShadowMap }}
        camera={{ position: [3, 2.5, 4], fov: 35 }}
        gl={{ antialias: true, toneMappingExposure: 1.1 }}
        dpr={isFullscreen ? 1 : [1, 1.5]}
        performance={{ min: 0.5 }}
      >
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 10, 5]} intensity={1.2} castShadow />
        <directionalLight position={[-5, 5, -5]} intensity={0.6} />
        <directionalLight position={[0, -2, 0]} intensity={0.2} />

        <AdaptiveDpr pixelated />
        <Suspense fallback={null}>
          <SurfaceMesh
            textureUrl={textureUrl}
            shape={shape}
            preset={preset}
            autoRotate={autoRotate}
          />
          <ContactShadows position={[0, -1.6, 0]} opacity={0.5} blur={2.5} far={4} />
          <Environment
            {...envProps}
            background={true}
            backgroundBlurriness={backgroundBlurriness}
            environmentIntensity={preset.envMapIntensity}
          />
          <ViewerControls resetSignal={resetSignal} />
        </Suspense>
      </Canvas>

      {/* Shape toggle overlay */}
      {showShapeToggle && (
        <div className="absolute bottom-4 left-1/2 z-30 flex -translate-x-1/2 items-center gap-1 rounded-2xl border border-gray-100 bg-white/92 p-1.5 shadow-xl backdrop-blur-sm sm:bottom-5">
          <button
            type="button"
            onClick={() => setShape("plate")}
            className={`p-2.5 rounded-xl transition-all ${
              shape === "plate" ? "bg-gray-900 text-white" : "text-gray-500 hover:bg-gray-100"
            }`}
            title="Plaka"
          >
            <Square className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setShape("cube")}
            className={`p-2.5 rounded-xl transition-all ${
              shape === "cube" ? "bg-gray-900 text-white" : "text-gray-500 hover:bg-gray-100"
            }`}
            title="Küp"
          >
            <Box className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setShape("sphere")}
            className={`p-2.5 rounded-xl transition-all ${
              shape === "sphere" ? "bg-gray-900 text-white" : "text-gray-500 hover:bg-gray-100"
            }`}
            title="Küre"
          >
            <Circle className="w-4 h-4" />
          </button>
          <div className="w-px h-6 bg-gray-200 mx-1" />
          <button
            type="button"
            onClick={() => setAutoRotate((v) => !v)}
            className={`p-2.5 rounded-xl transition-all ${
              autoRotate ? "bg-sky-500 text-white" : "text-gray-500 hover:bg-gray-100"
            }`}
            title={autoRotate ? "Dönmeyi Durdur" : "Otomatik Döndür"}
          >
            {autoRotate ? <Pause className="w-4 h-4" /> : <RotateCw className="w-4 h-4" />}
          </button>
        </div>
      )}
    </div>
  );
}
