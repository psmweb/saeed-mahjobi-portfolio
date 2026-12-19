"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";
import { exhibitProjects } from "@/data/projects";
import { heroPortrait } from "@/data/portraits";
import { driveScroll, scrollProgress } from "@/lib/scrollProgress";

const REEL_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const REEL_FRAG = /* glsl */ `
  uniform sampler2D uMap;
  uniform float uOffset;
  uniform float uWindow;
  uniform float uReady;
  varying vec2 vUv;
  void main() {
    float y = clamp(uOffset + (1.0 - vUv.y) * uWindow, 0.0, 1.0);
    vec4 color = texture2D(uMap, vec2(vUv.x, 1.0 - y));
    gl_FragColor = vec4(color.rgb * uReady, 1.0);
  }
`;

function ClockDriver() {
  useFrame(({ clock }) => {
    driveScroll(clock.elapsedTime * 1000);
  });
  return null;
}

function CameraRig() {
  const { camera, pointer } = useThree();
  const look = useRef(new THREE.Vector3(0, 0.2, 0));

  useFrame(() => {
    const t = scrollProgress.smoothed;
    const reduced = scrollProgress.reducedMotion;
    const x = reduced ? 0 : pointer.x * 0.35;
    const y = reduced ? 0.15 : pointer.y * 0.18;
    let z = 8.4;
    let targetY = 0.2;
    if (t < 0.18) {
      z = 8.2 - t * 2;
      targetY = 0.35;
    } else if (t < 0.48) {
      const u = (t - 0.18) / 0.3;
      z = 7.4 + Math.sin(u * Math.PI) * 0.8;
      targetY = 0.1 + u * 0.4;
    } else if (t < 0.86) {
      const u = (t - 0.48) / 0.38;
      z = 6.8;
      targetY = 0.05;
      camera.position.x += ((u - 0.5) * 1.4 + x - camera.position.x) * 0.06;
    } else {
      z = 7.6;
      targetY = 0.25;
    }
    camera.position.x += (x - camera.position.x) * 0.05;
    camera.position.y += (0.35 + y - camera.position.y) * 0.05;
    camera.position.z += (z - camera.position.z) * 0.05;
    look.current.lerp(new THREE.Vector3(0, targetY, 0), 0.08);
    camera.lookAt(look.current);
  });
  return null;
}

function Atmosphere() {
  const stars = useMemo(() => {
    const count = 900;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 40;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 24;
      positions[i * 3 + 2] = -8 - Math.random() * 28;
    }
    return positions;
  }, []);

  return (
    <>
      <color attach="background" args={["#07090d"]} />
      <fog attach="fog" args={["#07090d", 10, 28]} />
      <ambientLight intensity={0.28} />
      <directionalLight position={[4.5, 6, 6]} intensity={1.15} color="#f3efe6" />
      <directionalLight position={[-6, 2, 3]} intensity={0.35} color="#9aa7b8" />
      <spotLight position={[0, 8, 4]} intensity={18} angle={0.5} penumbra={0.8} color="#efe7d8" />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.4, 0]}>
        <planeGeometry args={[60, 60]} />
        <meshStandardMaterial color="#0b0e14" roughness={0.92} metalness={0.08} />
      </mesh>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[stars, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.025} color="#d9d3c7" transparent opacity={0.55} depthWrite={false} />
      </points>
      {[-6, -3.2, 3.2, 6].map((x) => (
        <mesh key={x} position={[x, 1.4, -6.5]}>
          <boxGeometry args={[0.18, 7.2, 0.18]} />
          <meshStandardMaterial color="#141820" roughness={0.45} metalness={0.35} />
        </mesh>
      ))}
    </>
  );
}

function HeroPortrait() {
  const texture = useTexture(heroPortrait.src);
  texture.colorSpace = THREE.SRGBColorSpace;
  const group = useRef<THREE.Group>(null);

  useFrame(() => {
    if (!group.current) return;
    const hero = document.getElementById("hero");
    const heroBottom = hero?.getBoundingClientRect().bottom ?? 0;
    const visible = THREE.MathUtils.clamp(heroBottom / Math.max(window.innerHeight, 1), 0, 1);
    const wide = window.innerWidth >= 900;
    const rtl = document.documentElement.dir === "rtl";
    group.current.visible = wide && !rtl && visible > 0.08;
    group.current.position.x = 2.15;
    group.current.position.y = -0.35 - (1 - visible) * 0.8;
    group.current.scale.setScalar(0.92 + visible * 0.08);
  });

  return (
    <group ref={group} position={[2.15, -0.35, 0.4]}>
      <mesh position={[0, 0.1, -0.2]}>
        <planeGeometry args={[2.6, 4.6]} />
        <meshBasicMaterial color="#1a140e" transparent opacity={0.35} />
      </mesh>
      <mesh>
        <planeGeometry args={[2.15, 3.98]} />
        <meshBasicMaterial map={texture} transparent toneMapped={false} />
      </mesh>
    </group>
  );
}

function ReelPlane({
  url,
  position,
  scale,
  active,
}: {
  url: string;
  position: [number, number, number];
  scale: number;
  active: boolean;
}) {
  const texture = useTexture(url);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.minFilter = THREE.LinearFilter;
  const material = useRef<THREE.ShaderMaterial>(null);
  const offset = useRef(0);
  const uniforms = useMemo(
    () => ({
      uMap: { value: texture },
      uOffset: { value: 0 },
      uWindow: { value: 0.38 },
      uReady: { value: 1 },
    }),
    [texture],
  );

  useFrame((_, delta) => {
    if (!material.current) return;
    const image = texture.image as { width?: number; height?: number } | undefined;
    const imageAspect = image?.width && image.height ? image.width / image.height : 0.44;
    const frameAspect = 1.52 / 2.5;
    const windowY = Math.min(1, Math.max(0.12, imageAspect / frameAspect));
    if (active && !scrollProgress.reducedMotion) {
      offset.current += delta * 0.035;
      if (offset.current > 1 - windowY) offset.current = 0;
    }
    material.current.uniforms.uWindow.value = windowY;
    material.current.uniforms.uOffset.value = offset.current;
  });

  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0, -0.04]}>
        <boxGeometry args={[1.72, 2.72, 0.06]} />
        <meshStandardMaterial color="#12161d" roughness={0.38} metalness={0.42} />
      </mesh>
      <mesh>
        <planeGeometry args={[1.52, 2.5]} />
        <shaderMaterial
          ref={material}
          uniforms={uniforms}
          vertexShader={REEL_VERT}
          fragmentShader={REEL_FRAG}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

function ExhibitionRig() {
  const group = useRef<THREE.Group>(null);
  const urls = exhibitProjects.map((project) => project.gpu ?? project.reel ?? "");

  useFrame(() => {
    if (!group.current) return;
    const work = document.getElementById("work");
    const rect = work?.getBoundingClientRect();
    const show = Boolean(rect && rect.top < window.innerHeight * 0.7 && rect.bottom > window.innerHeight * 0.3);
    group.current.visible = show;
    const travel = Math.max(1, (work?.offsetHeight ?? 1) - window.innerHeight);
    const local = THREE.MathUtils.clamp((-(rect?.top ?? 0)) / travel, 0, 1);
    const index = local * (exhibitProjects.length - 1);
    group.current.children.forEach((child, i) => {
      const delta = i - index;
      child.position.x = delta * 2.15;
      child.position.z = -Math.abs(delta) * 0.85;
      child.rotation.y = delta * -0.18;
      const scale = THREE.MathUtils.clamp(1 - Math.abs(delta) * 0.16, 0.62, 1);
      child.scale.setScalar(scale);
      child.userData.active = Math.abs(delta) < 0.55;
    });
  });

  return (
    <group ref={group} position={[0, -0.05, 0.2]} visible={false}>
      {urls.map((url) => (
        <ReelPlane key={url} url={url} position={[0, 0, 0]} scale={1} active />
      ))}
    </group>
  );
}

function JourneySlabs() {
  const group = useRef<THREE.Group>(null);
  useFrame(() => {
    if (!group.current) return;
    const journey = document.getElementById("journey");
    const rect = journey?.getBoundingClientRect();
    const show = Boolean(rect && rect.top < window.innerHeight * 0.65 && rect.bottom > window.innerHeight * 0.35);
    group.current.visible = show;
    const travel = Math.max(1, (journey?.offsetHeight ?? 1) - window.innerHeight);
    const local = THREE.MathUtils.clamp((-(rect?.top ?? 0)) / travel, 0, 1);
    group.current.rotation.y = (local - 0.5) * 0.6;
  });
  return (
    <group ref={group} visible={false}>
      {[0, 1, 2, 3].map((i) => (
        <mesh key={i} position={[(i - 1.5) * 1.7, 0.1, -1.2 - i * 0.2]}>
          <boxGeometry args={[1.15, 2.4, 0.12]} />
          <meshStandardMaterial color={i === 3 ? "#1b1f27" : "#10141b"} roughness={0.4} metalness={0.3} />
        </mesh>
      ))}
    </group>
  );
}

function World() {
  return (
    <>
      <ClockDriver />
      <CameraRig />
      <Atmosphere />
      <Suspense fallback={null}>
        <HeroPortrait />
        <ExhibitionRig />
      </Suspense>
      <JourneySlabs />
    </>
  );
}

export function GalleryCanvas() {
  return (
    <Canvas
      className="h-full w-full"
      camera={{ fov: 38, near: 0.1, far: 60, position: [0, 0.35, 8.2] }}
      dpr={[1, 1.6]}
      gl={{ antialias: true, alpha: false, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.02 }}
      onCreated={({ gl }) => gl.setClearColor("#07090d")}
    >
      <World />
    </Canvas>
  );
}
