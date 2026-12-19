"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { StudioEnvironment } from "@/components/lusion/StudioEnvironment";
import { sectionProgress } from "@/components/lusion/useNativeScroll";
import { applyStudioRenderer, RETINA_DPR } from "@/lib/studioGl";

type RibbonSpec = {
  y: number;
  z: number;
  amp: number;
  radius: number;
  phase: number;
  turns: number;
};

const RIBBONS: RibbonSpec[] = [
  { y: 0.55, z: 0.2, amp: 1.15, radius: 0.22, phase: 0.2, turns: 1.6 },
  { y: -0.35, z: -0.6, amp: 1.35, radius: 0.28, phase: 1.3, turns: 1.9 },
  { y: 1.15, z: -1.1, amp: 0.95, radius: 0.18, phase: 2.4, turns: 1.4 },
  { y: -1.25, z: 0.5, amp: 1.05, radius: 0.24, phase: 0.7, turns: 2.1 },
  { y: 0.1, z: -1.8, amp: 1.45, radius: 0.2, phase: 3.2, turns: 1.7 },
];

function makeCurve(spec: RibbonSpec) {
  const points: THREE.Vector3[] = [];
  for (let i = 0; i <= 48; i += 1) {
    const t = i / 48;
    const x = (t - 0.5) * 13.5;
    const wave = t * Math.PI * 2 * spec.turns + spec.phase;
    const y = spec.y + Math.sin(wave) * spec.amp;
    const z = spec.z + Math.cos(wave * 0.85) * 1.15;
    points.push(new THREE.Vector3(x, y, z));
  }
  return new THREE.CatmullRomCurve3(points);
}

function makeRibbonMaterial(spec: RibbonSpec) {
  const material = new THREE.MeshPhysicalMaterial({
    color: "#ffffff",
    roughness: 0.16,
    metalness: 0.06,
    clearcoat: 0.75,
    clearcoatRoughness: 0.1,
    transmission: 0,
    envMapIntensity: 1.25,
  });
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = { value: 0 };
    shader.uniforms.uPhase = { value: spec.phase };
    shader.vertexShader = shader.vertexShader
      .replace(
        "#include <common>",
        `#include <common>
         uniform float uTime;
         uniform float uPhase;`,
      )
      .replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
         transformed.y += sin(transformed.x * 0.55 + uTime * 0.7 + uPhase) * 0.16;
         transformed.z += cos(transformed.x * 0.42 + uTime * 0.55 + uPhase) * 0.12;`,
      );
    material.userData.shader = shader;
  };
  material.customProgramCacheKey = () => `cobalt-ribbon-${spec.phase}`;
  return material;
}

function Ribbon({ spec }: { spec: RibbonSpec }) {
  const geometry = useMemo(() => new THREE.TubeGeometry(makeCurve(spec), 160, spec.radius, 28, false), [spec]);
  const material = useMemo(() => makeRibbonMaterial(spec), [spec]);

  useEffect(
    () => () => {
      geometry.dispose();
      material.dispose();
    },
    [geometry, material],
  );

  useFrame(({ clock }) => {
    const shader = material.userData.shader as { uniforms: { uTime: { value: number } } } | undefined;
    if (shader) shader.uniforms.uTime.value = clock.elapsedTime;
  });

  return <mesh geometry={geometry} material={material} />;
}

function RibbonWorld({ reduced }: { reduced: boolean }) {
  const group = useRef<THREE.Group>(null);

  useFrame(({ clock, camera }, dt) => {
    const progress = sectionProgress("cobalt");
    camera.position.z = THREE.MathUtils.damp(camera.position.z, 9.8 - progress * 1.2, 4.2, dt);
    camera.position.x = THREE.MathUtils.damp(camera.position.x, Math.sin(progress * Math.PI) * 0.4, 3.4, dt);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, 0.2, 3.4, dt);
    camera.lookAt(0, 0, 0);
    if (group.current && !reduced) {
      group.current.rotation.z = Math.sin(clock.elapsedTime * 0.16) * 0.08;
      group.current.rotation.y = progress * 0.35 + Math.sin(clock.elapsedTime * 0.12) * 0.06;
    }
  });

  return (
    <group ref={group}>
      {RIBBONS.map((spec) => (
        <Ribbon key={spec.phase} spec={spec} />
      ))}
    </group>
  );
}

export function CobaltScene({ active }: { active: boolean }) {
  const reduced =
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return (
    <Canvas
      className="cobalt-canvas"
      dpr={RETINA_DPR}
      frameloop={active && !reduced ? "always" : "demand"}
      camera={{ fov: 40, near: 0.1, far: 40, position: [0, 0.2, 9.8] }}
      gl={{
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.06,
      }}
      onCreated={({ gl }) => applyStudioRenderer(gl, "#162BFF", false, 1.06)}
    >
      <StudioEnvironment intensity={1.2} />
      <hemisphereLight args={["#ffffff", "#162BFF", 0.95]} />
      <directionalLight position={[-4, 5, 5]} intensity={2.4} color="#ffffff" />
      <directionalLight position={[4, -2, 3]} intensity={0.8} color="#dce6ff" />
      <RibbonWorld reduced={reduced || !active} />
    </Canvas>
  );
}
