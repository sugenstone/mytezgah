"use client";

import { useRef, useMemo, useEffect } from "react";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";

export type ShapeType = "plate" | "cube" | "sphere";

export interface PresetParams {
  roughness: number;
  metalness: number;
  clearcoat: number;
  clearcoatRoughness: number;
  reflectivity: number;
  envMapIntensity: number;
  normalScale: number;
  displacementScale: number;
  textureRepeat: number;
  baseColor: string;
}

interface Props {
  textureUrl: string;
  shape: ShapeType;
  preset: PresetParams;
  autoRotate?: boolean;
}

export default function SurfaceMesh({ textureUrl, shape, preset, autoRotate = false }: Props) {
  const meshRef = useRef<THREE.Mesh>(null);
  const matRef = useRef<THREE.MeshPhysicalMaterial>(null);
  const texture = useTexture(textureUrl);

  // Configure texture — used as both colorMap and bumpMap
  const configuredTexture = useMemo(() => {
    const t = texture.clone();
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(preset.textureRepeat, preset.textureRepeat);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 16;
    t.needsUpdate = true;
    return t;
  }, [texture, preset.textureRepeat]);

  // Bump map — same texture in linear space for height data
  const bumpTexture = useMemo(() => {
    const t = texture.clone();
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(preset.textureRepeat, preset.textureRepeat);
    t.colorSpace = THREE.NoColorSpace;
    t.anisotropy = 8;
    t.needsUpdate = true;
    return t;
  }, [texture, preset.textureRepeat]);

  // Imperatively sync material props that R3F might not flush reliably
  useEffect(() => {
    const mat = matRef.current;
    if (!mat) return;
    mat.roughness = preset.roughness;
    mat.metalness = preset.metalness;
    mat.clearcoat = preset.clearcoat;
    mat.clearcoatRoughness = preset.clearcoatRoughness;
    mat.reflectivity = preset.reflectivity;
    mat.envMapIntensity = 1.0; // Handled globally by Environment environmentIntensity
    mat.bumpScale = preset.normalScale * 0.3;
    mat.color.set(preset.baseColor);
    mat.needsUpdate = true;
  }, [
    preset.roughness,
    preset.metalness,
    preset.clearcoat,
    preset.clearcoatRoughness,
    preset.reflectivity,
    preset.envMapIntensity,
    preset.normalScale,
    preset.baseColor,
  ]);

  useFrame((_, delta) => {
    if (autoRotate && meshRef.current) {
      meshRef.current.rotation.y += delta * 0.25;
    }
  });

  const geometry = useMemo(() => {
    // Get texture aspect ratio for proportional sizing
    const imgInfo = texture.image as HTMLImageElement | undefined;
    const imageAspect = imgInfo?.width && imgInfo?.height ? (imgInfo.width / imgInfo.height) : 1;

    switch (shape) {
      case "plate": {
        // Base max dimension is 3
        let w = 3;
        let h = 3;
        if (imageAspect > 1) {
          h = 3 / imageAspect; // Landscape
        } else {
          w = 3 * imageAspect; // Portrait or square
        }
        return <boxGeometry args={[w, h, 0.15, 1, 1, 1]} />;
      }
      case "cube": {
        // Base max dimension is 2
        let cw = 2;
        let ch = 2;
        if (imageAspect > 1) {
          ch = 2 / imageAspect;
        } else {
          cw = 2 * imageAspect;
        }
        // Assuming depth should match width to maintain a block-like appearance
        return <boxGeometry args={[cw, ch, cw, 4, 4, 4]} />;
      }
      case "sphere":
        return <sphereGeometry args={[1.5, 64, 64]} />;
    }
  }, [shape, texture]);

  return (
    <mesh ref={meshRef} castShadow receiveShadow>
      {geometry}
      <meshPhysicalMaterial
        ref={matRef}
        map={configuredTexture}
        bumpMap={bumpTexture}
        bumpScale={preset.normalScale * 0.3}
        color={preset.baseColor}
        roughness={preset.roughness}
        metalness={preset.metalness}
        clearcoat={preset.clearcoat}
        clearcoatRoughness={preset.clearcoatRoughness}
        reflectivity={preset.reflectivity}
        envMapIntensity={1.0}
      />
    </mesh>
  );
}
