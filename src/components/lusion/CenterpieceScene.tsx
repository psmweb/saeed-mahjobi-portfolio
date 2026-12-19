"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState, type MutableRefObject } from "react";
import * as THREE from "three";

type PointerSpring = { x: number; y: number; tx: number; ty: number };

function Helmet({ reduced, pointer }: { reduced: boolean; pointer: MutableRefObject<PointerSpring> }) {
  const group = useRef<THREE.Group>(null);
  const shell = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: "#f3f4f7",
        roughness: 0.46,
        metalness: 0.06,
        clearcoat: 0.42,
        clearcoatRoughness: 0.28,
        transmission: 0,
      }),
    [],
  );
  const visor = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: "#07080c",
        roughness: 0.04,
        metalness: 0.92,
        clearcoat: 1,
        clearcoatRoughness: 0.03,
        transmission: 0,
      }),
    [],
  );

  useEffect(
    () => () => {
      shell.dispose();
      visor.dispose();
    },
    [shell, visor],
  );

  useFrame(({ clock }, dt) => {
    if (!group.current) return;
    const spring = pointer.current;
    spring.x = THREE.MathUtils.damp(spring.x, spring.tx, 4.4, dt);
    spring.y = THREE.MathUtils.damp(spring.y, spring.ty, 4.4, dt);
    const t = clock.elapsedTime;
    const idleY = reduced ? 0 : Math.sin(t * 0.55) * 0.06;
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, spring.x * 0.55, 3.6, dt);
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, -spring.y * 0.28, 3.6, dt);
    group.current.position.y = THREE.MathUtils.damp(group.current.position.y, idleY, 3.2, dt);
  });

  return (
    <group ref={group}>
      <mesh material={shell} scale={[1.08, 1.16, 1.04]}>
        <sphereGeometry args={[1.18, 48, 36]} />
      </mesh>
      <mesh material={visor} position={[0, 0.1, 1.08]} scale={[0.98, 0.4, 0.2]}>
        <sphereGeometry args={[1, 40, 28]} />
      </mesh>
      <mesh material={visor} position={[0, 0.1, 1.16]} scale={[0.72, 0.08, 0.04]}>
        <sphereGeometry args={[1, 24, 16]} />
      </mesh>
    </group>
  );
}

export function CenterpieceScene({ active }: { active: boolean }) {
  const [reduced, setReduced] = useState(false);
  const pointer = useRef<PointerSpring>({ x: 0, y: 0, tx: 0, ty: 0 });

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduced(media.matches);
    apply();
    media.addEventListener("change", apply);
    const onMove = (event: PointerEvent) => {
      pointer.current.tx = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.ty = -((event.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      media.removeEventListener("change", apply);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <Canvas
      className="centerpiece-canvas"
      dpr={[1, 1.5]}
      frameloop={active && !reduced ? "always" : "demand"}
      camera={{ fov: 36, near: 0.1, far: 30, position: [0, 0.08, 5.4] }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => gl.setClearColor("#000000", 0)}
    >
      <hemisphereLight args={["#ffffff", "#111218", 0.85]} />
      <directionalLight position={[-3.4, 4.6, 4.2]} intensity={2.6} color="#ffffff" />
      <directionalLight position={[4.2, -1.2, 2.4]} intensity={0.7} color="#9eb0ff" />
      <Helmet reduced={reduced || !active} pointer={pointer} />
    </Canvas>
  );
}
