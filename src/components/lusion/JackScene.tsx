"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

type JackSpec = {
  position: [number, number, number];
  rotation: [number, number, number];
  scale: number;
  color: string;
  spin: number;
};

const JACKS: JackSpec[] = [
  { position: [-1.55, 0.35, 0.35], rotation: [0.4, 0.6, 0.2], scale: 1.28, color: "#F2F4F8", spin: 0.18 },
  { position: [-0.55, -0.25, 0.75], rotation: [0.8, 0.2, 0.5], scale: 1.18, color: "#1A2FFB", spin: 0.22 },
  { position: [0.25, 0.45, 0.15], rotation: [0.2, 1.1, 0.3], scale: 1.34, color: "#090A0E", spin: 0.16 },
  { position: [1.15, -0.1, 0.55], rotation: [1.0, 0.4, 0.8], scale: 1.2, color: "#F2F4F8", spin: 0.2 },
  { position: [1.85, 0.3, 0.05], rotation: [0.5, 0.9, 0.1], scale: 1.08, color: "#1A2FFB", spin: 0.24 },
  { position: [-1.25, 0.85, -0.45], rotation: [0.3, 0.3, 1.1], scale: 0.95, color: "#090A0E", spin: 0.14 },
  { position: [-0.15, -0.85, 0.25], rotation: [1.2, 0.5, 0.2], scale: 1.02, color: "#F2F4F8", spin: 0.19 },
  { position: [0.75, 0.9, -0.3], rotation: [0.6, 1.4, 0.4], scale: 0.9, color: "#1A2FFB", spin: 0.21 },
  { position: [1.45, -0.8, 0.1], rotation: [0.9, 0.1, 0.7], scale: 0.98, color: "#090A0E", spin: 0.17 },
  { position: [-1.9, -0.6, -0.15], rotation: [0.1, 0.8, 0.9], scale: 0.86, color: "#1A2FFB", spin: 0.23 },
  { position: [0.15, 0.05, -0.85], rotation: [0.7, 0.7, 0.2], scale: 1.12, color: "#F2F4F8", spin: 0.15 },
  { position: [-0.45, 0.7, 0.9], rotation: [1.1, 0.2, 0.6], scale: 0.82, color: "#090A0E", spin: 0.26 },
  { position: [1.2, 0.65, 0.85], rotation: [0.35, 1.2, 0.15], scale: 0.8, color: "#F2F4F8", spin: 0.18 },
  { position: [-0.95, -0.9, 0.7], rotation: [0.55, 0.45, 1.3], scale: 0.84, color: "#1A2FFB", spin: 0.2 },
  { position: [0.55, -0.15, 1.05], rotation: [0.25, 0.85, 0.4], scale: 0.92, color: "#090A0E", spin: 0.19 },
  { position: [-1.7, 0.15, 0.95], rotation: [0.95, 0.35, 0.15], scale: 0.88, color: "#F2F4F8", spin: 0.21 },
];

function Pipe({
  axis,
  material,
}: {
  axis: "x" | "y" | "z";
  material: THREE.MeshPhysicalMaterial;
}) {
  const rotation: [number, number, number] =
    axis === "x" ? [0, 0, Math.PI / 2] : axis === "z" ? [Math.PI / 2, 0, 0] : [0, 0, 0];
  return (
    <group rotation={rotation}>
      <mesh material={material} castShadow receiveShadow>
        <cylinderGeometry args={[0.27, 0.27, 1.28, 22, 1, true]} />
      </mesh>
      <mesh>
        <cylinderGeometry args={[0.145, 0.145, 1.3, 16]} />
        <meshStandardMaterial color="#07080c" roughness={0.55} metalness={0.1} />
      </mesh>
      {[0.64, -0.64].map((y) => (
        <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]} material={material}>
          <ringGeometry args={[0.145, 0.27, 22]} />
        </mesh>
      ))}
    </group>
  );
}

function Jack({ spec, reduced }: { spec: JackSpec; reduced: boolean }) {
  const ref = useRef<THREE.Group>(null);
  const material = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: spec.color,
        roughness: spec.color === "#090A0E" ? 0.08 : 0.12,
        metalness: spec.color === "#1A2FFB" ? 0.28 : spec.color === "#090A0E" ? 0.55 : 0.12,
        clearcoat: 1,
        clearcoatRoughness: 0.04,
        iridescence: spec.color === "#F2F4F8" ? 0.18 : 0.05,
        iridescenceIOR: 1.3,
        side: THREE.DoubleSide,
      }),
    [spec.color],
  );

  useEffect(() => () => material.dispose(), [material]);

  useFrame(({ clock }) => {
    if (!ref.current || reduced) return;
    const t = clock.elapsedTime;
    ref.current.rotation.x = spec.rotation[0] + t * spec.spin * 0.35;
    ref.current.rotation.y = spec.rotation[1] + t * spec.spin;
    ref.current.position.y = spec.position[1] + Math.sin(t * 0.7 + spec.position[0]) * 0.06;
  });

  return (
    <group ref={ref} position={spec.position} rotation={spec.rotation} scale={spec.scale}>
      <Pipe axis="x" material={material} />
      <Pipe axis="y" material={material} />
      <Pipe axis="z" material={material} />
    </group>
  );
}

function Cluster({ reduced, compact = false }: { reduced: boolean; compact?: boolean }) {
  const group = useRef<THREE.Group>(null);
  const { camera } = useThree();
  useFrame(({ pointer }) => {
    if (!group.current) return;
    const hero = document.getElementById("hero");
    const progress = compact
      ? 0
      : hero
        ? Math.min(1, Math.max(0, window.scrollY / Math.max(1, hero.offsetHeight)))
        : 0;
    const x = reduced ? 0 : pointer.x * 0.34;
    const y = reduced ? 0 : pointer.y * 0.2;
    group.current.rotation.y += (x + progress * 0.9 - group.current.rotation.y) * 0.055;
    group.current.rotation.x += (-y + progress * 0.28 - group.current.rotation.x) * 0.055;
    const scale = compact ? 0.78 : 1.18 - progress * 0.16;
    group.current.scale.setScalar(scale);
    group.current.position.y = compact ? 0 : progress * 0.42;
    group.current.position.x = reduced ? 0 : pointer.x * 0.18;
    if (!compact) {
      camera.position.z += (6.15 + progress * 0.9 - camera.position.z) * 0.06;
      camera.position.y += (0.1 - progress * 0.25 - camera.position.y) * 0.06;
      camera.lookAt(0, 0, 0);
    }
  });

  const items = compact ? JACKS.slice(0, 6) : JACKS;
  return (
    <group ref={group}>
      {items.map((spec, index) => (
        <Jack key={index} spec={spec} reduced={reduced} />
      ))}
    </group>
  );
}

export function JackScene({ active, compact = false }: { active: boolean; compact?: boolean }) {
  const [reduced, setReduced] = useState(false);
  const [narrow, setNarrow] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduced(media.matches);
    apply();
    media.addEventListener("change", apply);
    const narrowMedia = window.matchMedia("(max-width: 900px)");
    const applyNarrow = () => setNarrow(narrowMedia.matches);
    applyNarrow();
    narrowMedia.addEventListener("change", applyNarrow);
    return () => {
      media.removeEventListener("change", apply);
      narrowMedia.removeEventListener("change", applyNarrow);
    };
  }, []);

  return (
    <Canvas
      className="jack-canvas"
      dpr={[1, 1.5]}
      frameloop={active && !reduced ? "always" : "demand"}
      camera={{
        fov: compact ? 42 : narrow ? 46 : 36,
        near: 0.1,
        far: 40,
        position: [0, 0.05, compact ? 6.2 : narrow ? 8.4 : 6.15],
      }}
      gl={{
        antialias: true,
        alpha: compact,
        powerPreference: "high-performance",
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.08,
      }}
      onCreated={({ gl }) => gl.setClearColor(compact ? "#000000" : "#14161D", compact ? 0 : 1)}
    >
      <hemisphereLight args={["#f4f6ff", "#1a1d28", 1.05]} />
      <directionalLight position={[-4.5, 6, 5]} intensity={2.4} color="#ffffff" />
      <directionalLight position={[5, -1.5, 3]} intensity={0.7} color="#9eb0ff" />
      <directionalLight position={[0, 2, -4]} intensity={0.45} color="#ffffff" />
      <Cluster reduced={reduced || !active} compact={compact} />
    </Canvas>
  );
}
