"use client";

import { useThree } from "@react-three/fiber";
import { useEffect } from "react";
import { createStudioEnvironment } from "@/lib/studioGl";

export function StudioEnvironment({ intensity = 1 }: { intensity?: number }) {
  const { gl, scene } = useThree();

  useEffect(() => {
    const studio = createStudioEnvironment(gl);
    const previous = scene.environment;
    const previousIntensity = scene.environmentIntensity;
    scene.environment = studio.texture;
    scene.environmentIntensity = intensity;
    return () => {
      scene.environment = previous;
      scene.environmentIntensity = previousIntensity;
      studio.dispose();
    };
  }, [gl, scene, intensity]);

  return null;
}
