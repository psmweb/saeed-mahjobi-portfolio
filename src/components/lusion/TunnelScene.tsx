"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { sectionProgress } from "@/components/lusion/useNativeScroll";

function TunnelWorld({ reduced }: { reduced: boolean }) {
  const clay = useRef<THREE.Mesh>(null);
  const rim = useRef<THREE.DirectionalLight>(null);
  const fill = useRef<THREE.PointLight>(null);
  const grid = useRef<THREE.Group>(null);
  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#cfc8bc",
        roughness: 0.38,
        metalness: 0.46,
      }),
    [],
  );

  const frameZs = useMemo(() => Array.from({ length: 28 }, (_, index) => -index * 2.15), []);
  const boxEdges = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(8.4, 8.4, 0.02)), []);
  const crossGeometry = useMemo(() => {
    const positions: number[] = [];
    for (const n of [-3.15, -1.05, 1.05, 3.15]) {
      positions.push(-4.2, n, 0, 4.2, n, 0, n, -4.2, 0, n, 4.2, 0);
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    return geometry;
  }, []);
  const railGeometry = useMemo(() => {
    const positions = [
      -4.2, -4.2, 2, -4.2, -4.2, -60, -4.2, 4.2, 2, -4.2, 4.2, -60, 4.2, -4.2, 2, 4.2, -4.2, -60, 4.2, 4.2, 2, 4.2,
      4.2, -60,
    ];
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    return geometry;
  }, []);

  useFrame(({ camera }, dt) => {
    const progress = sectionProgress("tunnel");
    const targetZ = 7.4 - progress * 46;
    camera.position.z = THREE.MathUtils.damp(camera.position.z, targetZ, 6.5, dt);
    camera.position.x = THREE.MathUtils.damp(camera.position.x, Math.sin(progress * Math.PI * 1.2) * 0.42, 4.2, dt);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, Math.cos(progress * Math.PI) * 0.18, 4.2, dt);
    camera.lookAt(camera.position.x * 0.2, camera.position.y * 0.2, camera.position.z - 10);

    if (grid.current) grid.current.rotation.z = progress * 0.18;

    if (clay.current) {
      clay.current.position.z = camera.position.z - 5.4;
      clay.current.position.x = camera.position.x * 0.35;
      if (!reduced) {
        clay.current.rotation.x += dt * 0.55;
        clay.current.rotation.y += dt * 0.72;
        clay.current.rotation.z += dt * 0.18;
      }
    }

    const teal = new THREE.Color("#10E5B2");
    const warm = new THREE.Color("#f4efe6");
    const mix = THREE.MathUtils.smoothstep(progress, 0.42, 0.96);
    material.color.copy(warm).lerp(teal, mix * 0.55);
    material.emissive.copy(teal).multiplyScalar(mix * 0.38);
    material.metalness = 0.46 + mix * 0.22;
    if (rim.current) {
      rim.current.color.copy(warm).lerp(teal, mix);
      rim.current.intensity = 2.2 + mix * 2.4;
      rim.current.position.set(2.4, 1.6, camera.position.z - 2.2);
    }
    if (fill.current) {
      fill.current.color.copy(warm).lerp(teal, mix);
      fill.current.position.z = camera.position.z - 3.2;
    }
  });

  return (
    <>
      <fog attach="fog" args={["#050508", 8, 28]} />
      <group ref={grid}>
        {frameZs.map((z) => (
          <group key={z} position={[0, 0, z]}>
            <lineSegments geometry={boxEdges}>
              <lineBasicMaterial color="#d5dbe8" transparent opacity={0.42} />
            </lineSegments>
            <lineSegments geometry={crossGeometry}>
              <lineBasicMaterial color="#9aa3b8" transparent opacity={0.28} />
            </lineSegments>
          </group>
        ))}
        <lineSegments geometry={railGeometry}>
          <lineBasicMaterial color="#e8edf8" transparent opacity={0.5} />
        </lineSegments>
      </group>
      <mesh ref={clay} material={material} position={[0, 0, 1.6]}>
        <icosahedronGeometry args={[1.18, 1]} />
      </mesh>
      <directionalLight ref={rim} position={[2.4, 1.6, 4]} intensity={2.2} color="#f4efe6" />
      <pointLight ref={fill} intensity={16} distance={18} position={[0, 1.1, 3]} color="#f4efe6" />
      <ambientLight intensity={0.28} />
    </>
  );
}

export function TunnelScene({ active }: { active: boolean }) {
  const reduced =
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return (
    <Canvas
      className="tunnel-canvas"
      dpr={[1, 1.5]}
      frameloop={active ? "always" : "demand"}
      camera={{ fov: 54, near: 0.1, far: 70, position: [0, 0, 7.4] }}
      gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
      onCreated={({ gl }) => gl.setClearColor("#050508", 1)}
    >
      <TunnelWorld reduced={reduced || !active} />
    </Canvas>
  );
}
