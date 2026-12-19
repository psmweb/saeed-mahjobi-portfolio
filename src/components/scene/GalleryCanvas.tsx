"use client";

import { Environment, Float, MeshTransmissionMaterial } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef, type ReactNode } from "react";
import * as THREE from "three";
import { driveScroll, scrollProgress } from "@/lib/scrollProgress";

function ClockDriver() {
  useFrame(({ clock }) => {
    driveScroll(clock.elapsedTime * 1000);
  });
  return null;
}

function Rig() {
  const { camera, pointer } = useThree();
  useFrame(() => {
    const reduced = scrollProgress.reducedMotion;
    const x = reduced ? 0 : pointer.x * 0.35;
    const y = reduced ? 0 : pointer.y * 0.2;
    const scroll = scrollProgress.smoothed;
    camera.position.x += (x - camera.position.x) * 0.04;
    camera.position.y += (y - scroll * 0.4 - camera.position.y) * 0.04;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

function Sculpture({
  children,
  position,
  speed = 1,
}: {
  children: ReactNode;
  position: [number, number, number];
  speed?: number;
}) {
  const group = useRef<THREE.Group>(null);
  useFrame(({ clock, pointer }) => {
    if (!group.current || scrollProgress.reducedMotion) return;
    const t = clock.elapsedTime * speed;
    group.current.rotation.x = t * 0.25 + pointer.y * 0.2;
    group.current.rotation.y = t * 0.35 + pointer.x * 0.25;
    group.current.position.y = position[1] + Math.sin(t) * 0.12 - scrollProgress.smoothed * 1.4;
  });
  return (
    <group ref={group} position={position}>
      {children}
    </group>
  );
}

function StudioForms() {
  const glass = useMemo(
    () => ({
      thickness: 0.8,
      roughness: 0.05,
      transmission: 1,
      ior: 1.4,
      chromaticAberration: 0.04,
      anisotropy: 0.2,
    }),
    [],
  );

  return (
    <>
      <hemisphereLight args={["#ffffff", "#d9d3ea", 1.1]} />
      <directionalLight position={[-4, 6, 5]} intensity={2.2} color="#ffffff" />
      <directionalLight position={[5, -2, 3]} intensity={0.6} color="#ffb48f" />
      <Environment preset="studio" environmentIntensity={0.85} />
      <Float speed={1.2} rotationIntensity={0.3} floatIntensity={0.4}>
        <Sculpture position={[-3.4, 1.5, 0.2]} speed={0.7}>
          <mesh>
            <torusGeometry args={[0.72, 0.24, 48, 96]} />
            <meshPhysicalMaterial color="#7b6cff" roughness={0.12} metalness={0.15} clearcoat={1} iridescence={1} iridescenceIOR={1.4} />
          </mesh>
        </Sculpture>
      </Float>
      <Sculpture position={[4.4, 2.3, -0.4]} speed={0.9}>
        <mesh>
          <torusKnotGeometry args={[0.38, 0.13, 160, 24]} />
          <meshPhysicalMaterial color="#ff4d2e" roughness={0.16} clearcoat={1} clearcoatRoughness={0.08} />
        </mesh>
      </Sculpture>
      <Sculpture position={[-3.8, -2.2, 0.4]} speed={0.5}>
        <mesh>
          <sphereGeometry args={[0.42, 48, 48]} />
          <MeshTransmissionMaterial {...glass} color="#ffffff" attenuationColor="#b9a6ff" attenuationDistance={1.2} />
        </mesh>
      </Sculpture>
      <Sculpture position={[3.8, -2.1, 0.2]} speed={0.6}>
        <mesh>
          <sphereGeometry args={[0.28, 48, 48]} />
          <meshPhysicalMaterial color="#ffffff" metalness={1} roughness={0.06} iridescence={1} iridescenceIOR={1.7} />
        </mesh>
      </Sculpture>
      <Sculpture position={[0.2, 2.2, -1]} speed={0.4}>
        <mesh>
          <sphereGeometry args={[0.18, 32, 32]} />
          <meshPhysicalMaterial color="#c8ff2e" roughness={0.18} clearcoat={1} />
        </mesh>
      </Sculpture>
      <Sculpture position={[-0.8, -2.1, 0.2]} speed={0.8}>
        <mesh>
          <torusGeometry args={[0.34, 0.12, 32, 64]} />
          <meshPhysicalMaterial color="#2451ff" roughness={0.14} clearcoat={1} />
        </mesh>
      </Sculpture>
    </>
  );
}

export function GalleryCanvas() {
  return (
    <Canvas
      className="h-full w-full"
      camera={{ fov: 38, near: 0.1, far: 40, position: [0, 0, 8] }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.05 }}
      onCreated={({ gl }) => gl.setClearColor("#000000", 0)}
    >
      <ClockDriver />
      <Rig />
      <StudioForms />
    </Canvas>
  );
}
