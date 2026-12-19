"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState, type MutableRefObject } from "react";
import * as THREE from "three";
import { AstronautModel, type PointerSpring } from "@/components/lusion/AstronautModel";
import { MountainTerrain } from "@/components/lusion/MountainTerrain";
import { SceneErrorBoundary } from "@/components/lusion/SceneErrorBoundary";
import { StudioEnvironment } from "@/components/lusion/StudioEnvironment";
import { sectionProgress } from "@/components/lusion/useNativeScroll";
import { applyStudioRenderer, RETINA_DPR } from "@/lib/studioGl";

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
    () => new THREE.PointsMaterial({ color: "#e8f0ff", size: 0.05, transparent: true, opacity: 0.82, depthWrite: false }),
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
    camera.position.y = THREE.MathUtils.damp(camera.position.y, (narrow ? 1.85 : 1.62) + progress * 0.16, 3.6, dt);
    camera.position.x = THREE.MathUtils.damp(camera.position.x, pointer.current.x * 0.28, 3.2, dt);
    camera.lookAt(pointer.current.x * 0.12, (narrow ? 0.22 : 0.18) + progress * 0.1, 0);
    if (fog.current) {
      fog.current.near = 12 - progress * 1.1;
      fog.current.far = 48 - progress * 2.4;
    }
    if (rim.current) {
      rim.current.intensity = 1.85 + progress * 0.5;
    }
  });

  return (
    <>
      <StudioEnvironment intensity={1.15} />
      <fog ref={fog} attach="fog" args={["#10182a", 26, 72]} />
      <hemisphereLight args={["#e8f0ff", "#1a2740", 1.05]} />
      <directionalLight position={[-4.2, 6.4, 3.6]} intensity={3.1} color="#f7fbff" />
      <directionalLight ref={rim} position={[5.4, 2.2, -3.8]} intensity={2.2} color="#5ad8ff" />
      <directionalLight position={[0.4, 1.4, 5.2]} intensity={0.9} color="#dce8ff" />
      <pointLight position={[0, 2.4, 2.2]} intensity={10} distance={14} color="#9ad4ff" />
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
    <SceneErrorBoundary fallback={<div className="scene-fallback centerpiece-fallback" />}>
      <Canvas
        key={narrow ? "narrow" : "wide"}
        className="centerpiece-canvas"
        dpr={RETINA_DPR}
        frameloop={active && !reduced ? "always" : "demand"}
        camera={{ fov: narrow ? 46 : 44, near: 0.1, far: 140, position: [0, narrow ? 1.85 : 1.62, narrow ? 9.3 : 8.6] }}
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.12,
        }}
        onCreated={({ gl }) => applyStudioRenderer(gl, "#05070d", false, 1.14)}
      >
        <LandscapeWorld reduced={reduced || !active} pointer={pointer} narrow={narrow} />
      </Canvas>
    </SceneErrorBoundary>
  );
}
