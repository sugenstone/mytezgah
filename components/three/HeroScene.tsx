"use client";

// HeroScene: auto-rotating product viewer, no user controls.
// Same structure as ProductViewer — OrbitControls removed.

import { Canvas } from "@react-three/fiber";
import { Environment, ContactShadows, AdaptiveDpr } from "@react-three/drei";
import { Suspense } from "react";
import * as THREE from "three";
import SurfaceMesh, { type PresetParams } from "./SurfaceMesh";

export const DEFAULT_PRESET: PresetParams = {
  roughness: 0.3,
  metalness: 0.0,
  clearcoat: 0.8,
  clearcoatRoughness: 0.1,
  reflectivity: 0.5,
  envMapIntensity: 1.0,
  normalScale: 0.5,
  displacementScale: 0.0,
  textureRepeat: 4,
  baseColor: "#ffffff",
};

export default function HeroScene({
  textureUrl,
  preset,
}: {
  textureUrl: string;
  preset?: PresetParams;
}) {
  const p = preset ?? DEFAULT_PRESET;

  return (
    <Canvas
      shadows={{ type: THREE.PCFShadowMap }}
      camera={{ position: [0, 1.8, 5], fov: 35 }}
      gl={{
        antialias: true,
        toneMappingExposure: 1.1,
        powerPreference: "high-performance",
        preserveDrawingBuffer: false,
        stencil: false,
      }}
      dpr={[1, 1.5]}
      performance={{ min: 0.5 }}
      style={{ width: "100%", height: "100%" }}
    >
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 10, 5]} intensity={1.2} castShadow />
      <directionalLight position={[-5, 5, -5]} intensity={0.6} />
      <directionalLight position={[0, -2, 0]} intensity={0.2} />

      <AdaptiveDpr pixelated />

      <Suspense fallback={null}>
        <SurfaceMesh
          textureUrl={textureUrl}
          shape="plate"
          preset={p}
          autoRotate={true}
        />
        <ContactShadows position={[0, -1.6, 0]} opacity={0.45} blur={2.5} far={4} />
        <Environment
          preset="studio"
          background={false}
          environmentIntensity={p.envMapIntensity}
        />
      </Suspense>
    </Canvas>
  );
}
