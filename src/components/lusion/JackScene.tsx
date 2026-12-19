"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState, type MutableRefObject } from "react";
import * as THREE from "three";
import { StudioEnvironment } from "@/components/lusion/StudioEnvironment";
import { applyStudioRenderer, RETINA_DPR } from "@/lib/studioGl";

type JackSpec = {
  position: [number, number, number];
  rotation: [number, number, number];
  scale: number;
  color: string;
  spin: number;
  drift: number;
};

const JACKS: JackSpec[] = [
  { position: [-1.55, 0.35, 0.35], rotation: [0.4, 0.6, 0.2], scale: 1.28, color: "#F2F4F8", spin: 0.18, drift: 0.11 },
  { position: [-0.55, -0.25, 0.75], rotation: [0.8, 0.2, 0.5], scale: 1.18, color: "#1A2FFB", spin: 0.22, drift: 0.16 },
  { position: [0.25, 0.45, 0.15], rotation: [0.2, 1.1, 0.3], scale: 1.34, color: "#090A0E", spin: 0.16, drift: 0.09 },
  { position: [1.15, -0.1, 0.55], rotation: [1.0, 0.4, 0.8], scale: 1.2, color: "#F2F4F8", spin: 0.2, drift: 0.13 },
  { position: [1.85, 0.3, 0.05], rotation: [0.5, 0.9, 0.1], scale: 1.08, color: "#1A2FFB", spin: 0.24, drift: 0.18 },
  { position: [-1.25, 0.85, -0.45], rotation: [0.3, 0.3, 1.1], scale: 0.95, color: "#090A0E", spin: 0.14, drift: 0.1 },
  { position: [-0.15, -0.85, 0.25], rotation: [1.2, 0.5, 0.2], scale: 1.02, color: "#F2F4F8", spin: 0.19, drift: 0.14 },
  { position: [0.75, 0.9, -0.3], rotation: [0.6, 1.4, 0.4], scale: 0.9, color: "#1A2FFB", spin: 0.21, drift: 0.17 },
  { position: [1.45, -0.8, 0.1], rotation: [0.9, 0.1, 0.7], scale: 0.98, color: "#090A0E", spin: 0.17, drift: 0.12 },
  { position: [-1.9, -0.6, -0.15], rotation: [0.1, 0.8, 0.9], scale: 0.86, color: "#1A2FFB", spin: 0.23, drift: 0.19 },
  { position: [0.15, 0.05, -0.85], rotation: [0.7, 0.7, 0.2], scale: 1.12, color: "#F2F4F8", spin: 0.15, drift: 0.08 },
  { position: [-0.45, 0.7, 0.9], rotation: [1.1, 0.2, 0.6], scale: 0.82, color: "#090A0E", spin: 0.26, drift: 0.2 },
  { position: [1.2, 0.65, 0.85], rotation: [0.35, 1.2, 0.15], scale: 0.8, color: "#F2F4F8", spin: 0.18, drift: 0.15 },
  { position: [-0.95, -0.9, 0.7], rotation: [0.55, 0.45, 1.3], scale: 0.84, color: "#1A2FFB", spin: 0.2, drift: 0.16 },
  { position: [0.55, -0.15, 1.05], rotation: [0.25, 0.85, 0.4], scale: 0.92, color: "#090A0E", spin: 0.19, drift: 0.13 },
  { position: [-1.7, 0.15, 0.95], rotation: [0.95, 0.35, 0.15], scale: 0.88, color: "#F2F4F8", spin: 0.21, drift: 0.18 },
  { position: [1.95, 0.55, -0.55], rotation: [0.45, 1.05, 0.35], scale: 0.78, color: "#F2F4F8", spin: 0.17, drift: 0.12 },
  { position: [-0.75, 1.05, 0.15], rotation: [1.05, 0.25, 0.75], scale: 0.74, color: "#1A2FFB", spin: 0.22, drift: 0.17 },
  { position: [0.95, -1.05, -0.35], rotation: [0.15, 0.65, 1.05], scale: 0.8, color: "#090A0E", spin: 0.16, drift: 0.11 },
];

type PointerSpring = {
  x: number;
  y: number;
  tx: number;
  ty: number;
  vx: number;
  vy: number;
};

function damp(current: number, target: number, lambda: number, dt: number) {
  return THREE.MathUtils.damp(current, target, lambda, dt);
}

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
      <mesh material={material}>
        <cylinderGeometry args={[0.27, 0.27, 1.22, 48, 1, true]} />
      </mesh>
      <mesh>
        <cylinderGeometry args={[0.145, 0.145, 1.3, 32]} />
        <meshStandardMaterial color="#07080c" roughness={0.55} metalness={0.1} />
      </mesh>
      {[0.61, -0.61].map((y) => (
        <group key={y}>
          <mesh position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]} material={material}>
            <ringGeometry args={[0.145, 0.27, 48]} />
          </mesh>
          <mesh position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]} material={material}>
            <torusGeometry args={[0.207, 0.063, 16, 48]} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function Jack({
  spec,
  reduced,
  pointer,
}: {
  spec: JackSpec;
  reduced: boolean;
  pointer: MutableRefObject<PointerSpring>;
}) {
  const ref = useRef<THREE.Group>(null);
  const material = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: spec.color,
        roughness: spec.color === "#090A0E" ? 0.06 : 0.1,
        metalness: spec.color === "#1A2FFB" ? 0.32 : spec.color === "#090A0E" ? 0.58 : 0.14,
        clearcoat: 1,
        clearcoatRoughness: 0.03,
        iridescence: spec.color === "#F2F4F8" ? 0.18 : 0.05,
        iridescenceIOR: 1.3,
        transmission: 0,
        envMapIntensity: 1.35,
        side: THREE.DoubleSide,
      }),
    [spec.color],
  );

  useEffect(() => () => material.dispose(), [material]);

  useFrame(({ clock }, dt) => {
    if (!ref.current || reduced) return;
    const t = clock.elapsedTime;
    const px = pointer.current.x;
    const py = pointer.current.y;
    const floatY = Math.sin(t * 0.72 + spec.position[0] * 1.4) * 0.08;
    const floatX = Math.cos(t * 0.54 + spec.position[1]) * 0.035;
    ref.current.rotation.x = spec.rotation[0] + t * spec.spin * 0.35 + py * spec.drift * 0.8;
    ref.current.rotation.y = spec.rotation[1] + t * spec.spin + px * spec.drift;
    ref.current.position.x = damp(ref.current.position.x, spec.position[0] + floatX + px * spec.drift * 1.6, 4.2, dt);
    ref.current.position.y = damp(ref.current.position.y, spec.position[1] + floatY + py * spec.drift * 1.2, 4.2, dt);
    ref.current.position.z = spec.position[2] + Math.sin(t * 0.4 + spec.spin * 8) * 0.04;
  });

  return (
    <group ref={ref} position={spec.position} rotation={spec.rotation} scale={spec.scale}>
      <Pipe axis="x" material={material} />
      <Pipe axis="y" material={material} />
      <Pipe axis="z" material={material} />
    </group>
  );
}

function Cluster({
  reduced,
  compact = false,
  narrow = false,
  pointer,
}: {
  reduced: boolean;
  compact?: boolean;
  narrow?: boolean;
  pointer: MutableRefObject<PointerSpring>;
}) {
  const group = useRef<THREE.Group>(null);
  const { camera } = useThree();

  useFrame((_, dt) => {
    const spring = pointer.current;
    spring.vx += (spring.tx - spring.x) * 18 * dt;
    spring.vy += (spring.ty - spring.y) * 18 * dt;
    spring.vx *= Math.pow(0.82, dt * 60);
    spring.vy *= Math.pow(0.82, dt * 60);
    spring.x += spring.vx * dt * 60 * 0.18;
    spring.y += spring.vy * dt * 60 * 0.18;

    if (!group.current) return;
    const hero = document.getElementById("hero");
    const progress = compact
      ? 0
      : hero
        ? Math.min(1, Math.max(0, window.scrollY / Math.max(1, hero.offsetHeight)))
        : 0;
    const x = reduced ? 0 : spring.x * 0.42;
    const y = reduced ? 0 : spring.y * 0.26;
    group.current.rotation.y = damp(group.current.rotation.y, x + progress * 0.9, 3.4, dt);
    group.current.rotation.x = damp(group.current.rotation.x, -y + progress * 0.28, 3.4, dt);
    const scale = compact ? 0.78 : narrow ? 0.68 : 1.18 - progress * 0.16;
    group.current.scale.setScalar(damp(group.current.scale.x, scale, 3.2, dt));
    group.current.position.y = damp(group.current.position.y, compact ? 0 : progress * 0.42, 3.2, dt);
    group.current.position.x = damp(group.current.position.x, reduced ? 0 : spring.x * 0.22, 3.6, dt);
    if (!compact) {
      const restZ = narrow ? 12.2 : 6.15;
      camera.position.z = damp(camera.position.z, restZ + progress * 0.9, 3.4, dt);
      camera.position.y = damp(camera.position.y, 0.1 - progress * 0.25 + spring.y * 0.08, 3.4, dt);
      camera.position.x = damp(camera.position.x, spring.x * 0.12, 3.4, dt);
      camera.lookAt(0, 0, 0);
    }
  });

  const items = compact ? JACKS.slice(0, 6) : JACKS;
  return (
    <group ref={group}>
      {items.map((spec, index) => (
        <Jack key={index} spec={spec} reduced={reduced} pointer={pointer} />
      ))}
    </group>
  );
}

export function JackScene({ active, compact = false }: { active: boolean; compact?: boolean }) {
  const [reduced, setReduced] = useState(false);
  const [narrow, setNarrow] = useState(false);
  const pointer = useRef<PointerSpring>({ x: 0, y: 0, tx: 0, ty: 0, vx: 0, vy: 0 });

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduced(media.matches);
    apply();
    media.addEventListener("change", apply);
    const narrowMedia = window.matchMedia("(max-width: 900px)");
    const applyNarrow = () => setNarrow(narrowMedia.matches);
    applyNarrow();
    narrowMedia.addEventListener("change", applyNarrow);

    const onMove = (event: PointerEvent) => {
      pointer.current.tx = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.ty = -((event.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      media.removeEventListener("change", apply);
      narrowMedia.removeEventListener("change", applyNarrow);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <Canvas
      className="jack-canvas"
      dpr={RETINA_DPR}
      frameloop={active && !reduced ? "always" : "demand"}
      camera={{
        fov: compact ? 42 : narrow ? 42 : 36,
        near: 0.1,
        far: 40,
        position: [0, 0.05, compact ? 6.2 : narrow ? 12.2 : 6.15],
      }}
      gl={{
        antialias: true,
        alpha: compact,
        powerPreference: "high-performance",
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.08,
      }}
      onCreated={({ gl }) => applyStudioRenderer(gl, compact ? "#000000" : "#3a3d46", compact, 1.08)}
    >
      <StudioEnvironment intensity={1.2} />
      <hemisphereLight args={["#f4f6ff", "#1a1d28", 1.05]} />
      <directionalLight position={[-4.5, 6, 5]} intensity={2.4} color="#ffffff" />
      <directionalLight position={[5, -1.5, 3]} intensity={0.7} color="#9eb0ff" />
      <directionalLight position={[0, 2, -4]} intensity={0.45} color="#ffffff" />
      <Cluster reduced={reduced || !active} compact={compact} narrow={narrow} pointer={pointer} />
    </Canvas>
  );
}
