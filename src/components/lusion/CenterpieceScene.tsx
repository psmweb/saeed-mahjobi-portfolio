"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState, type MutableRefObject } from "react";
import * as THREE from "three";
import { AstronautModel, type PointerSpring } from "@/components/lusion/AstronautModel";
import { MountainTerrain } from "@/components/lusion/MountainTerrain";
import { sectionProgress } from "@/components/lusion/useNativeScroll";

function Starfield() {
  const geometry = useMemo(() => {
    const positions = new Float32Array(420 * 3);
    for (let i = 0; i < 420; i += 1) {
      const radius = 18 + (i % 17) * 0.7;
      const theta = (i * 2.399) % (Math.PI * 2);
      const y = 4 + ((i * 13) % 16);
      positions[i * 3] = Math.cos(theta) * radius;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = Math.sin(theta) * radius - 8;
    }
    const next = new THREE.BufferGeometry();
    next.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return next;
  }, []);
  const material = useMemo(
    () => new THREE.PointsMaterial({ color: "#dce6ff", size: 0.045, transparent: true, opacity: 0.72, depthWrite: false }),
    [],
  );

  useEffect(
    () => () => {
      geometry.dispose();
      material.dispose();
    },
    [geometry, material],
  );

  return <points geometry={geometry} material={material} />;
}

function LandscapeWorld({
  reduced,
  pointer,
  narrow,
}: {
  reduced: boolean;
  pointer: MutableRefObject<PointerSpring>;
  narrow: boolean;
}) {
  const fog = useRef<THREE.Fog>(null);
  const rim = useRef<THREE.DirectionalLight>(null);
  const scroll = useRef(0);

  useFrame(({ camera }, dt) => {
    const progress = sectionProgress("centerpiece");
    scroll.current = progress;
    const restZ = narrow ? 9.3 : 8.6;
    const zoom = narrow ? 1.6 : 2.4;
    camera.position.z = THREE.MathUtils.damp(camera.position.z, restZ - progress * zoom, 3.6, dt);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, (narrow ? 1.72 : 1.35) + progress * 0.16, 3.6, dt);
    camera.position.x = THREE.MathUtils.damp(camera.position.x, pointer.current.x * 0.28, 3.2, dt);
    camera.lookAt(pointer.current.x * 0.12, (narrow ? 0.48 : 0.42) + progress * 0.1, 0);
    if (fog.current) {
      fog.current.near = 8 - progress * 1.2;
      fog.current.far = 42 - progress * 3;
    }
    if (rim.current) {
      rim.current.intensity = 1.35 + progress * 0.45;
    }
  });

  return (
    <>
      <fog ref={fog} attach="fog" args={["#070910", 10, 34]} />
      <hemisphereLight args={["#d5e0f6", "#121826", 1.05]} />
      <directionalLight position={[-4.2, 6.4, 3.6]} intensity={2.55} color="#f4f7ff" />
      <directionalLight ref={rim} position={[5.4, 2.2, -3.8]} intensity={1.45} color="#8ea4ff" />
      <directionalLight position={[0.4, 1.4, 5.2]} intensity={0.55} color="#ffffff" />
      <Starfield />
      <MountainTerrain />
      <AstronautModel reduced={reduced} pointer={pointer} scrollRef={scroll} />
    </>
  );
}

export function CenterpieceScene({ active }: { active: boolean }) {
  const [reduced, setReduced] = useState(false);
  const [narrow, setNarrow] = useState(false);
  const pointer = useRef<PointerSpring>({ x: 0, y: 0, tx: 0, ty: 0 });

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
      key={narrow ? "narrow" : "wide"}
      className="centerpiece-canvas"
      dpr={[1, 1.5]}
      frameloop={active && !reduced ? "always" : "demand"}
      camera={{ fov: narrow ? 46 : 44, near: 0.1, far: 140, position: [0, narrow ? 1.72 : 1.35, narrow ? 9.3 : 8.6] }}
      gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
      onCreated={({ gl }) => gl.setClearColor("#05060a", 1)}
    >
      <LandscapeWorld reduced={reduced || !active} pointer={pointer} narrow={narrow} />
    </Canvas>
  );
}
