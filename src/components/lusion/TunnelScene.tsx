"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { sectionProgress } from "@/components/lusion/useNativeScroll";

function starGeometry(points: number, outer: number, inner: number) {
  const positions: number[] = [];
  const total = points * 2;
  for (let i = 0; i < total; i += 1) {
    const a0 = (i / total) * Math.PI * 2 - Math.PI / 2;
    const a1 = ((i + 1) / total) * Math.PI * 2 - Math.PI / 2;
    const r0 = i % 2 === 0 ? outer : inner;
    const r1 = (i + 1) % 2 === 0 ? outer : inner;
    positions.push(Math.cos(a0) * r0, Math.sin(a0) * r0, 0, Math.cos(a1) * r1, Math.sin(a1) * r1, 0);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  return geometry;
}

function TunnelWorld({ reduced }: { reduced: boolean }) {
  const grid = useRef<THREE.Group>(null);
  const stars = useRef<THREE.Group>(null);
  const nodes = useRef<THREE.Group>(null);
  const ghosts = useRef<THREE.Group>(null);
  const streaks = useRef<THREE.LineSegments>(null);
  const rim = useRef<THREE.PointLight>(null);
  const fill = useRef<THREE.PointLight>(null);
  const fog = useRef<THREE.Fog>(null);

  const frameZs = useMemo(() => Array.from({ length: 32 }, (_, index) => -index * 2.05), []);
  const boxEdges = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(8.2, 8.2, 0.02)), []);
  const starEdges = useMemo(() => starGeometry(8, 5.4, 2.35), []);
  const crossGeometry = useMemo(() => {
    const positions: number[] = [];
    for (const n of [-3.05, -1.02, 1.02, 3.05]) {
      positions.push(-4.1, n, 0, 4.1, n, 0, n, -4.1, 0, n, 4.1, 0);
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    return geometry;
  }, []);
  const railGeometry = useMemo(() => {
    const positions = [
      -4.1, -4.1, 2, -4.1, -4.1, -68, -4.1, 4.1, 2, -4.1, 4.1, -68, 4.1, -4.1, 2, 4.1, -4.1, -68, 4.1, 4.1, 2, 4.1,
      4.1, -68,
    ];
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    return geometry;
  }, []);
  const streakGeometry = useMemo(() => {
    const positions: number[] = [];
    for (let i = 0; i < 28; i += 1) {
      const angle = (i / 28) * Math.PI * 2;
      const radius = 1.6 + (i % 5) * 0.55;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;
      positions.push(x, y, 4, x, y, -70);
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    return geometry;
  }, []);

  const gridMat = useMemo(() => new THREE.LineBasicMaterial({ color: "#e8edf8", transparent: true, opacity: 0.5 }), []);
  const crossMat = useMemo(() => new THREE.LineBasicMaterial({ color: "#9aa3b8", transparent: true, opacity: 0.3 }), []);
  const railMat = useMemo(() => new THREE.LineBasicMaterial({ color: "#f4f7ff", transparent: true, opacity: 0.55 }), []);
  const starMat = useMemo(() => new THREE.LineBasicMaterial({ color: "#FF1E8A", transparent: true, opacity: 0 }), []);
  const streakMat = useMemo(() => new THREE.LineBasicMaterial({ color: "#162BFF", transparent: true, opacity: 0 }), []);
  const nodeMat = useMemo(
    () => new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.85 }),
    [],
  );
  const ghostMat = useMemo(
    () => new THREE.MeshBasicMaterial({ color: "#00F0D0", transparent: true, opacity: 0, side: THREE.DoubleSide }),
    [],
  );

  const nodeSpecs = useMemo(
    () =>
      Array.from({ length: 36 }, (_, index) => ({
        x: ((index % 6) - 2.5) * 1.35,
        y: (Math.floor(index / 6) % 6) * 1.2 - 3,
        z: -index * 1.7,
      })),
    [],
  );
  const ghostSpecs = useMemo(
    () =>
      Array.from({ length: 8 }, (_, index) => ({
        x: index % 2 === 0 ? -3.15 : 3.15,
        y: ((index % 4) - 1.5) * 0.85,
        z: -4 - index * 5.4,
        h: 1.4 + (index % 3) * 0.25,
      })),
    [],
  );

  useFrame(({ camera, clock }, dt) => {
    const progress = sectionProgress("tunnel");
    const phaseB = THREE.MathUtils.smoothstep(progress, 0.18, 0.46);
    const phaseC = THREE.MathUtils.smoothstep(progress, 0.56, 0.88);
    const speed = 38 + phaseB * 10 + phaseC * 8;
    const targetZ = 7.2 - progress * speed;
    camera.position.z = THREE.MathUtils.damp(camera.position.z, targetZ, 6.8, dt);
    camera.position.x = THREE.MathUtils.damp(camera.position.x, Math.sin(progress * Math.PI * 1.4) * (0.28 + phaseC * 0.35), 4.2, dt);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, Math.cos(progress * Math.PI) * 0.16, 4.2, dt);
    camera.lookAt(camera.position.x * 0.18, camera.position.y * 0.18, camera.position.z - 10);

    const white = new THREE.Color("#e8edf8");
    const cyan = new THREE.Color("#00F0D0");
    const orange = new THREE.Color("#FF4D1A");
    const pink = new THREE.Color("#FF1E8A");
    const blue = new THREE.Color("#162BFF");
    const gridColor = white.clone().lerp(cyan, Math.min(1, phaseB * 1.35)).lerp(pink, phaseC);
    const crossColor = white.clone().lerp(orange, Math.min(1, phaseB * 1.35)).lerp(blue, phaseC);
    gridMat.color.copy(gridColor);
    crossMat.color.copy(crossColor);
    railMat.color.copy(gridColor);
    starMat.color.copy(pink).lerp(blue, 0.35);
    streakMat.color.copy(blue).lerp(pink, 0.4);
    gridMat.opacity = 0.5 * (1 - phaseC * 0.35);
    crossMat.opacity = 0.3 * (1 - phaseC * 0.25);
    railMat.opacity = 0.55 * (1 - phaseC * 0.2);
    starMat.opacity = 0.18 + phaseC * 0.82;
    streakMat.opacity = phaseC * 0.85;
    nodeMat.color.copy(white).lerp(cyan, phaseB).lerp(pink, phaseC);
    ghostMat.opacity = phaseB * (1 - phaseC * 0.45) * 0.72;
    ghostMat.color.copy(cyan).lerp(orange, 0.28 + Math.sin(clock.elapsedTime) * 0.12);

    if (grid.current) {
      grid.current.rotation.z = progress * 0.12 + phaseC * 0.85;
      grid.current.scale.setScalar(1 + phaseC * 0.08);
    }
    if (stars.current) {
      stars.current.rotation.z = -phaseC * 1.15 + (reduced ? 0 : clock.elapsedTime * 0.08 * phaseC);
      stars.current.visible = phaseC > 0.02;
    }
    if (nodes.current && !reduced) {
      nodes.current.children.forEach((child, index) => {
        child.position.z = nodeSpecs[index].z + ((clock.elapsedTime * (1.4 + phaseB * 2.2)) % 18);
      });
    }
    if (ghosts.current) {
      ghosts.current.visible = phaseB > 0.04;
      if (!reduced) {
        ghosts.current.children.forEach((child, index) => {
          child.position.y = ghostSpecs[index].y + Math.sin(clock.elapsedTime * 0.8 + index) * 0.12;
        });
      }
    }
    if (streaks.current) streaks.current.visible = phaseC > 0.04;

    if (rim.current) {
      rim.current.color.copy(white).lerp(cyan, phaseB).lerp(pink, phaseC);
      rim.current.intensity = 14 + phaseB * 10 + phaseC * 12;
      rim.current.position.set(1.8, 1.2, camera.position.z - 2.4);
    }
    if (fill.current) {
      fill.current.color.copy(white).lerp(orange, phaseB).lerp(blue, phaseC);
      fill.current.intensity = 10 + phaseB * 8;
      fill.current.position.z = camera.position.z - 3.4;
    }
    if (fog.current) {
      fog.current.color.copy(new THREE.Color("#050508")).lerp(new THREE.Color("#04241f"), phaseB * 0.55).lerp(new THREE.Color("#140414"), phaseC * 0.45);
    }
  });

  return (
    <>
      <fog ref={fog} attach="fog" args={["#050508", 8, 30]} />
      <group ref={grid}>
        {frameZs.map((z) => (
          <group key={z} position={[0, 0, z]}>
            <lineSegments geometry={boxEdges} material={gridMat} />
            <lineSegments geometry={crossGeometry} material={crossMat} />
          </group>
        ))}
        <lineSegments geometry={railGeometry} material={railMat} />
      </group>
      <group ref={stars}>
        {frameZs.map((z, index) => (
          <lineSegments
            key={`star-${z}`}
            geometry={starEdges}
            material={starMat}
            position={[0, 0, z]}
            rotation={[0, 0, index * 0.08]}
          />
        ))}
      </group>
      <group ref={nodes}>
        {nodeSpecs.map((spec, index) => (
          <mesh key={index} material={nodeMat} position={[spec.x, spec.y, spec.z]} scale={0.045}>
            <sphereGeometry args={[1, 8, 8]} />
          </mesh>
        ))}
      </group>
      <group ref={ghosts}>
        {ghostSpecs.map((spec, index) => (
          <mesh key={index} material={ghostMat} position={[spec.x, spec.y, spec.z]}>
            <planeGeometry args={[0.55, spec.h]} />
          </mesh>
        ))}
      </group>
      <lineSegments ref={streaks} geometry={streakGeometry} material={streakMat} />
      <pointLight ref={rim} position={[1.8, 1.2, 4]} intensity={14} color="#f4efe6" />
      <pointLight ref={fill} intensity={10} distance={18} position={[0, 1.1, 3]} color="#f4efe6" />
      <ambientLight intensity={0.22} />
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
      camera={{ fov: 56, near: 0.1, far: 80, position: [0, 0, 7.2] }}
      gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
      onCreated={({ gl }) => gl.setClearColor("#050508", 1)}
    >
      <TunnelWorld reduced={reduced || !active} />
    </Canvas>
  );
}
