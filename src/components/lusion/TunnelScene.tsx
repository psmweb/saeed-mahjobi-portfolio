"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import {
  createHologramAstronautGeometry,
  createHologramMaterial,
} from "@/components/lusion/AstronautModel";
import { StudioEnvironment } from "@/components/lusion/StudioEnvironment";
import { sectionProgress } from "@/components/lusion/useNativeScroll";
import { applyStudioRenderer, RETINA_DPR } from "@/lib/studioGl";

const FRAME_COUNT = 28;
const FRAME_GAP = 2.15;
const dummy = new THREE.Object3D();

function makeCircuitTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const context = canvas.getContext("2d");
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  if (!context) return texture;
  context.fillStyle = "#0b0d14";
  context.fillRect(0, 0, 512, 512);
  context.strokeStyle = "rgba(226, 234, 255, 0.82)";
  context.lineWidth = 1.4;
  for (let i = 0; i < 18; i += 1) {
    const y = 18 + i * 27;
    context.beginPath();
    context.moveTo(0, y);
    let x = 0;
    while (x < 512) {
      const step = 18 + ((i * 13 + x) % 36);
      x += step;
      context.lineTo(Math.min(512, x), y);
      if ((i + x) % 3 === 0) {
        context.lineTo(Math.min(512, x), y + 16);
        context.lineTo(Math.min(512, x + 22), y + 16);
      }
    }
    context.stroke();
  }
  context.fillStyle = "rgba(255,255,255,0.9)";
  for (let i = 0; i < 42; i += 1) {
    context.beginPath();
    context.arc((i * 73) % 512, (i * 41) % 512, 2.2, 0, Math.PI * 2);
    context.fill();
  }
  texture.needsUpdate = true;
  return texture;
}

function starCurve(points: number, outer: number, inner: number) {
  const curvePoints: THREE.Vector3[] = [];
  const total = points * 2;
  for (let i = 0; i < total; i += 1) {
    const angle = (i / total) * Math.PI * 2 - Math.PI / 2;
    const radius = i % 2 === 0 ? outer : inner;
    curvePoints.push(new THREE.Vector3(Math.cos(angle) * radius, Math.sin(angle) * radius, 0));
  }
  return new THREE.CatmullRomCurve3(curvePoints, true, "catmullrom", 0.15);
}

function placeInstances(
  mesh: THREE.InstancedMesh | null,
  count: number,
  place: (index: number, object: THREE.Object3D) => void,
) {
  if (!mesh) return;
  for (let i = 0; i < count; i += 1) {
    place(i, dummy);
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
  }
  mesh.instanceMatrix.needsUpdate = true;
}

function TunnelWorld({ reduced }: { reduced: boolean }) {
  const ribs = useRef<THREE.InstancedMesh>(null);
  const panels = useRef<THREE.InstancedMesh>(null);
  const edges = useRef<THREE.InstancedMesh>(null);
  const nodes = useRef<THREE.InstancedMesh>(null);
  const rings = useRef<THREE.InstancedMesh>(null);
  const streaks = useRef<THREE.InstancedMesh>(null);
  const shards = useRef<THREE.InstancedMesh>(null);
  const stars = useRef<THREE.InstancedMesh>(null);
  const starGlow = useRef<THREE.InstancedMesh>(null);
  const ribbons = useRef<THREE.Group>(null);
  const holograms = useRef<THREE.Group>(null);
  const rim = useRef<THREE.PointLight>(null);
  const fill = useRef<THREE.PointLight>(null);
  const fog = useRef<THREE.Fog>(null);

  const circuit = useMemo(() => makeCircuitTexture(), []);
  const ribGeo = useMemo(() => new THREE.BoxGeometry(8.6, 0.16, 0.16), []);
  const panelGeo = useMemo(() => new THREE.BoxGeometry(1, 1, 1), []);
  const edgeGeo = useMemo(() => new THREE.BoxGeometry(8.35, 0.045, 0.045), []);
  const nodeGeo = useMemo(() => new THREE.SphereGeometry(0.07, 20, 16), []);
  const ringGeo = useMemo(() => new THREE.TorusGeometry(3.55, 0.055, 18, 72), []);
  const streakGeo = useMemo(() => new THREE.CylinderGeometry(0.028, 0.028, 3.4, 16, 1, true), []);
  const shardGeo = useMemo(() => new THREE.OctahedronGeometry(0.11, 1), []);
  const starGeo = useMemo(() => new THREE.TubeGeometry(starCurve(8, 5.15, 2.2), 160, 0.055, 16, true), []);
  const starGlowGeo = useMemo(() => new THREE.TubeGeometry(starCurve(8, 5.15, 2.2), 128, 0.14, 16, true), []);
  const hologramGeo = useMemo(() => createHologramAstronautGeometry(), []);
  const hologramMat = useMemo(() => createHologramMaterial(), []);

  const ribMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#dfe6f5", roughness: 0.28, metalness: 0.62, emissive: "#cfd8ee", emissiveIntensity: 0.18 }),
    [],
  );
  const panelMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#12151d",
        map: circuit,
        emissive: "#d7e2ff",
        emissiveMap: circuit,
        emissiveIntensity: 0.28,
        roughness: 0.58,
        metalness: 0.42,
      }),
    [circuit],
  );
  const edgeMat = useMemo(
    () => new THREE.MeshBasicMaterial({ color: "#f4f7ff", toneMapped: false }),
    [],
  );
  const nodeMat = useMemo(
    () => new THREE.MeshBasicMaterial({ color: "#ffffff", toneMapped: false }),
    [],
  );
  const ringMat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: "#00F0D0",
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      }),
    [],
  );
  const streakMat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: "#FF4D1A",
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      }),
    [],
  );
  const shardMat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: "#00F0D0",
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      }),
    [],
  );
  const starMat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: "#FF1E8A",
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      }),
    [],
  );
  const starGlowMat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: "#162BFF",
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      }),
    [],
  );

  const hologramSpecs = useMemo(
    () =>
      Array.from({ length: 8 }, (_, index) => ({
        x: index % 2 === 0 ? -3.05 : 3.05,
        y: ((index % 4) - 1.5) * 0.55 - 0.15,
        z: -5 - index * 5.2,
        scale: 0.72 + (index % 3) * 0.08,
      })),
    [],
  );

  const ribbonGeometries = useMemo(() => {
    return [0, 1, 2].map((layer) => {
      const points: THREE.Vector3[] = [];
      for (let i = 0; i <= 40; i += 1) {
        const t = i / 40;
        const z = 4 - t * 68;
        const twist = t * Math.PI * (2.4 + layer * 0.4) + layer * 1.3;
        const radius = 2.4 + layer * 0.55;
        points.push(new THREE.Vector3(Math.cos(twist) * radius, Math.sin(twist) * radius, z));
      }
      return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), 160, 0.05 + layer * 0.014, 16, false);
    });
  }, []);
  const ribbonMats = useMemo(
    () =>
      ["#FF1E8A", "#FF2A3A", "#162BFF"].map(
        (color) =>
          new THREE.MeshBasicMaterial({
            color,
            transparent: true,
            opacity: 0,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            toneMapped: false,
          }),
      ),
    [],
  );
  const beamMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uOpacity: { value: 0 },
          uColorA: { value: new THREE.Color("#e8edf8") },
          uColorB: { value: new THREE.Color("#00F0D0") },
        },
        vertexShader: `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          uniform float uTime;
          uniform float uOpacity;
          uniform vec3 uColorA;
          uniform vec3 uColorB;
          varying vec2 vUv;
          void main() {
            float core = smoothstep(0.0, 0.18, vUv.x) * smoothstep(1.0, 0.82, vUv.x);
            float pulse = 0.55 + 0.45 * sin(vUv.y * 18.0 - uTime * 4.2);
            vec3 color = mix(uColorA, uColorB, vUv.y) * (0.35 + core * 1.4) * pulse;
            gl_FragColor = vec4(color, core * uOpacity);
          }
        `,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        toneMapped: false,
      }),
    [],
  );
  const glowTex = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 128;
    canvas.height = 128;
    const context = canvas.getContext("2d");
    const texture = new THREE.CanvasTexture(canvas);
    if (!context) return texture;
    const gradient = context.createRadialGradient(64, 64, 4, 64, 64, 62);
    gradient.addColorStop(0, "rgba(255,255,255,0.95)");
    gradient.addColorStop(0.28, "rgba(90,220,255,0.45)");
    gradient.addColorStop(1, "rgba(0,0,0,0)");
    context.fillStyle = gradient;
    context.fillRect(0, 0, 128, 128);
    texture.needsUpdate = true;
    return texture;
  }, []);

  useLayoutEffect(() => {
    placeInstances(ribs.current, FRAME_COUNT * 4, (index, object) => {
      const frame = Math.floor(index / 4);
      const side = index % 4;
      const z = 2 - frame * FRAME_GAP;
      object.position.set(0, 0, z);
      object.rotation.set(0, 0, 0);
      object.scale.set(1, 1, 1);
      if (side === 0) object.position.set(0, 4.15, z);
      if (side === 1) object.position.set(0, -4.15, z);
      if (side === 2) {
        object.position.set(-4.15, 0, z);
        object.rotation.z = Math.PI / 2;
      }
      if (side === 3) {
        object.position.set(4.15, 0, z);
        object.rotation.z = Math.PI / 2;
      }
    });
    placeInstances(edges.current, FRAME_COUNT * 4, (index, object) => {
      const frame = Math.floor(index / 4);
      const side = index % 4;
      const z = 2.04 - frame * FRAME_GAP;
      object.rotation.set(0, 0, 0);
      object.scale.set(1, 1, 1);
      if (side === 0) object.position.set(0, 4.22, z);
      if (side === 1) object.position.set(0, -4.22, z);
      if (side === 2) {
        object.position.set(-4.22, 0, z);
        object.rotation.z = Math.PI / 2;
      }
      if (side === 3) {
        object.position.set(4.22, 0, z);
        object.rotation.z = Math.PI / 2;
      }
    });
    placeInstances(panels.current, FRAME_COUNT * 4, (index, object) => {
      const frame = Math.floor(index / 4);
      const side = index % 4;
      const z = 1.05 - frame * FRAME_GAP;
      object.rotation.set(0, 0, 0);
      if (side === 0) {
        object.position.set(0, 4.28, z);
        object.scale.set(8.2, 0.08, FRAME_GAP);
      }
      if (side === 1) {
        object.position.set(0, -4.28, z);
        object.scale.set(8.2, 0.08, FRAME_GAP);
      }
      if (side === 2) {
        object.position.set(-4.28, 0, z);
        object.scale.set(0.08, 8.2, FRAME_GAP);
      }
      if (side === 3) {
        object.position.set(4.28, 0, z);
        object.scale.set(0.08, 8.2, FRAME_GAP);
      }
    });
    placeInstances(nodes.current, 36, (index, object) => {
      object.position.set(((index % 6) - 2.5) * 1.35, (Math.floor(index / 6) % 6) * 1.15 - 2.8, -index * 1.65);
      object.rotation.set(0, 0, 0);
      object.scale.setScalar(1);
    });
    placeInstances(rings.current, 18, (index, object) => {
      object.position.set(0, 0, 1 - index * 3.3);
      object.rotation.set(0, 0, 0);
      object.scale.setScalar(1);
    });
    placeInstances(streaks.current, 22, (index, object) => {
      const angle = (index / 22) * Math.PI * 2;
      const radius = 1.5 + (index % 5) * 0.42;
      object.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 3 - index * 2.4);
      object.rotation.set(Math.PI / 2, 0, 0);
      object.scale.set(1, 1, 1);
    });
    placeInstances(shards.current, 16, (index, object) => {
      object.position.set(((index % 4) - 1.5) * 1.6, ((Math.floor(index / 4) % 4) - 1.5) * 1.3, -2 - index * 3.1);
      object.rotation.set(index * 0.4, index * 0.3, 0);
      object.scale.set(0.38, 1.15, 0.38);
    });
    placeInstances(stars.current, 16, (index, object) => {
      object.position.set(0, 0, 1.4 - index * 3.6);
      object.rotation.set(0, 0, index * 0.11);
      object.scale.setScalar(1);
    });
    placeInstances(starGlow.current, 16, (index, object) => {
      object.position.set(0, 0, 1.4 - index * 3.6);
      object.rotation.set(0, 0, index * 0.11);
      object.scale.setScalar(1.02);
    });
  }, []);

  useEffect(
    () => () => {
      circuit.dispose();
      ribGeo.dispose();
      panelGeo.dispose();
      edgeGeo.dispose();
      nodeGeo.dispose();
      ringGeo.dispose();
      streakGeo.dispose();
      shardGeo.dispose();
      starGeo.dispose();
      starGlowGeo.dispose();
      hologramGeo.dispose();
      hologramMat.dispose();
      ribMat.dispose();
      panelMat.dispose();
      edgeMat.dispose();
      nodeMat.dispose();
      ringMat.dispose();
      streakMat.dispose();
      shardMat.dispose();
      starMat.dispose();
      starGlowMat.dispose();
      ribbonGeometries.forEach((geometry) => geometry.dispose());
      ribbonMats.forEach((material) => material.dispose());
      beamMat.dispose();
      glowTex.dispose();
    },
    [
      circuit,
      ribGeo,
      panelGeo,
      edgeGeo,
      nodeGeo,
      ringGeo,
      streakGeo,
      shardGeo,
      starGeo,
      starGlowGeo,
      hologramGeo,
      hologramMat,
      ribMat,
      panelMat,
      edgeMat,
      nodeMat,
      ringMat,
      streakMat,
      shardMat,
      starMat,
      starGlowMat,
      ribbonGeometries,
      ribbonMats,
      beamMat,
      glowTex,
    ],
  );

  useFrame(({ camera, clock }, dt) => {
    const progress = sectionProgress("tunnel");
    const phaseB = THREE.MathUtils.smoothstep(progress, 0.18, 0.46);
    const phaseC = THREE.MathUtils.smoothstep(progress, 0.56, 0.88);
    const speed = 38 + phaseB * 10 + phaseC * 8;
    const targetZ = 7.2 - progress * speed;
    camera.position.z = THREE.MathUtils.damp(camera.position.z, targetZ, 6.8, dt);
    camera.position.x = THREE.MathUtils.damp(
      camera.position.x,
      Math.sin(progress * Math.PI * 1.4) * (0.28 + phaseC * 0.35),
      4.2,
      dt,
    );
    camera.position.y = THREE.MathUtils.damp(camera.position.y, Math.cos(progress * Math.PI) * 0.16, 4.2, dt);
    camera.lookAt(camera.position.x * 0.18, camera.position.y * 0.18, camera.position.z - 10);

    const white = new THREE.Color("#e8edf8");
    const cyan = new THREE.Color("#00F0D0");
    const orange = new THREE.Color("#FF4D1A");
    const pink = new THREE.Color("#FF1E8A");
    const blue = new THREE.Color("#162BFF");
    const corridor = white.clone().lerp(cyan, Math.min(1, phaseB * 1.35)).lerp(pink, phaseC);

    ribMat.color.copy(corridor);
    ribMat.emissive.copy(corridor);
    ribMat.emissiveIntensity = 0.18 + phaseB * 0.22 + phaseC * 0.2;
    panelMat.emissive.copy(white.clone().lerp(cyan, phaseB).lerp(orange, phaseB * 0.45).lerp(pink, phaseC));
    panelMat.emissiveIntensity = 0.28 + Math.sin(clock.elapsedTime * 1.6) * 0.06 + phaseB * 0.18;
    edgeMat.color.copy(corridor);
    nodeMat.color.copy(white).lerp(cyan, phaseB).lerp(pink, phaseC);
    ringMat.opacity = phaseB * (1 - phaseC * 0.35) * 0.85;
    ringMat.color.copy(cyan).lerp(orange, 0.35);
    streakMat.opacity = phaseB * 0.55 + phaseC * 0.7;
    streakMat.color.copy(orange).lerp(blue, phaseC);
    shardMat.opacity = phaseB * (1 - phaseC * 0.25) * 0.8;
    shardMat.color.copy(cyan).lerp(orange, 0.4 + Math.sin(clock.elapsedTime) * 0.1);
    starMat.opacity = phaseC * 0.95;
    starGlowMat.opacity = phaseC * 0.38;
    ribbonMats.forEach((material, index) => {
      material.opacity = phaseC * (0.55 + index * 0.08);
    });
    hologramMat.uniforms.uOpacity.value = phaseB * (1 - phaseC * 0.4) * 0.95;
    hologramMat.uniforms.uTime.value = clock.elapsedTime;
    hologramMat.uniforms.uColor.value.copy(cyan).lerp(orange, 0.22 + Math.sin(clock.elapsedTime) * 0.08);
    beamMat.uniforms.uTime.value = clock.elapsedTime;
    beamMat.uniforms.uOpacity.value = 0.22 + phaseB * 0.45 + phaseC * 0.28;
    beamMat.uniforms.uColorA.value.copy(white).lerp(cyan, phaseB).lerp(pink, phaseC);
    beamMat.uniforms.uColorB.value.copy(cyan).lerp(orange, phaseB).lerp(blue, phaseC);

    if (nodes.current) {
      const pulse = reduced ? 1 : 1 + Math.sin(clock.elapsedTime * 3.2) * 0.18;
      placeInstances(nodes.current, 36, (index, object) => {
        const drift = reduced ? 0 : (clock.elapsedTime * (1.4 + phaseB * 2.2)) % 18;
        object.position.set(
          ((index % 6) - 2.5) * 1.35,
          (Math.floor(index / 6) % 6) * 1.15 - 2.8,
          -index * 1.65 + drift,
        );
        object.rotation.set(0, 0, 0);
        object.scale.setScalar(pulse);
      });
    }
    if (streaks.current && !reduced) {
      placeInstances(streaks.current, 22, (index, object) => {
        const angle = (index / 22) * Math.PI * 2;
        const radius = 1.5 + (index % 5) * 0.42;
        const travel = (clock.elapsedTime * (6 + phaseB * 4 + phaseC * 5) + index * 2.1) % 52;
        object.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 6 - travel);
        object.rotation.set(Math.PI / 2, 0, 0);
        object.scale.set(1, 1 + phaseC * 0.8, 1);
      });
    }
    if (shards.current && !reduced) {
      placeInstances(shards.current, 16, (index, object) => {
        object.position.set(
          ((index % 4) - 1.5) * 1.6,
          ((Math.floor(index / 4) % 4) - 1.5) * 1.3 + Math.sin(clock.elapsedTime + index) * 0.12,
          -2 - index * 3.1,
        );
        object.rotation.set(clock.elapsedTime * 0.4 + index, clock.elapsedTime * 0.3, 0);
        object.scale.set(0.38, 1.15, 0.38);
      });
    }
    if (stars.current) {
      const twist = -phaseC * 1.15 + (reduced ? 0 : clock.elapsedTime * 0.08 * phaseC);
      placeInstances(stars.current, 16, (index, object) => {
        object.position.set(0, 0, 1.4 - index * 3.6);
        object.rotation.set(0, 0, index * 0.11 + twist);
        object.scale.setScalar(1);
      });
      placeInstances(starGlow.current, 16, (index, object) => {
        object.position.set(0, 0, 1.4 - index * 3.6);
        object.rotation.set(0, 0, index * 0.11 + twist);
        object.scale.setScalar(1.02);
      });
    }
    if (holograms.current) {
      holograms.current.visible = phaseB > 0.04;
      holograms.current.children.forEach((child, index) => {
        child.position.y = hologramSpecs[index].y + (reduced ? 0 : Math.sin(clock.elapsedTime * 0.8 + index) * 0.12);
        child.rotation.y = (index % 2 === 0 ? 0.45 : -0.45) + (reduced ? 0 : Math.sin(clock.elapsedTime * 0.4 + index) * 0.08);
      });
    }
    if (ribbons.current) {
      ribbons.current.visible = phaseC > 0.03;
      ribbons.current.rotation.z = reduced ? 0 : clock.elapsedTime * 0.12 * phaseC;
    }

    if (rim.current) {
      rim.current.color.copy(white).lerp(cyan, phaseB).lerp(pink, phaseC);
      rim.current.intensity = 16 + phaseB * 10 + phaseC * 12;
      rim.current.position.set(1.8, 1.2, camera.position.z - 2.4);
    }
    if (fill.current) {
      fill.current.color.copy(white).lerp(orange, phaseB).lerp(blue, phaseC);
      fill.current.intensity = 11 + phaseB * 8;
      fill.current.position.z = camera.position.z - 3.4;
    }
    if (fog.current) {
      fog.current.color
        .copy(new THREE.Color("#050508"))
        .lerp(new THREE.Color("#04241f"), phaseB * 0.55)
        .lerp(new THREE.Color("#140414"), phaseC * 0.45);
    }
  });

  return (
    <>
      <StudioEnvironment intensity={0.85} />
      <fog ref={fog} attach="fog" args={["#050508", 8, 32]} />
      <instancedMesh ref={ribs} args={[ribGeo, ribMat, FRAME_COUNT * 4]} />
      <instancedMesh ref={edges} args={[edgeGeo, edgeMat, FRAME_COUNT * 4]} />
      <instancedMesh ref={panels} args={[panelGeo, panelMat, FRAME_COUNT * 4]} />
      <instancedMesh ref={nodes} args={[nodeGeo, nodeMat, 36]} />
      <instancedMesh ref={rings} args={[ringGeo, ringMat, 18]} />
      <instancedMesh ref={streaks} args={[streakGeo, streakMat, 22]} />
      <instancedMesh ref={shards} args={[shardGeo, shardMat, 16]} />
      <instancedMesh ref={stars} args={[starGeo, starMat, 16]} />
      <instancedMesh ref={starGlow} args={[starGlowGeo, starGlowMat, 16]} />
      <group ref={ribbons}>
        {ribbonGeometries.map((geometry, index) => (
          <mesh key={index} geometry={geometry} material={ribbonMats[index]} />
        ))}
      </group>
      {[-2.4, 0, 2.4].map((x, index) => (
        <mesh key={`beam-${index}`} position={[x, 0, -18]} material={beamMat}>
          <planeGeometry args={[0.18, 52]} />
        </mesh>
      ))}
      {hologramSpecs.map((spec, index) => (
        <sprite key={`glow-${index}`} position={[spec.x, spec.y + 0.9, spec.z]} scale={[1.8, 2.4, 1]}>
          <spriteMaterial
            map={glowTex}
            color={index % 2 === 0 ? "#00F0D0" : "#FF4D1A"}
            transparent
            opacity={0.28}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            toneMapped={false}
          />
        </sprite>
      ))}
      <group ref={holograms}>
        {hologramSpecs.map((spec, index) => (
          <mesh
            key={index}
            geometry={hologramGeo}
            material={hologramMat}
            position={[spec.x, spec.y, spec.z]}
            scale={spec.scale}
          />
        ))}
      </group>
      <pointLight ref={rim} position={[1.8, 1.2, 4]} intensity={16} color="#f4efe6" />
      <pointLight ref={fill} intensity={11} distance={20} position={[0, 1.1, 3]} color="#f4efe6" />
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
      dpr={RETINA_DPR}
      frameloop={active ? "always" : "demand"}
      camera={{ fov: 56, near: 0.1, far: 80, position: [0, 0, 7.2] }}
      gl={{
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.05,
      }}
      onCreated={({ gl }) => applyStudioRenderer(gl, "#050508", false, 1.05)}
    >
      <TunnelWorld reduced={reduced || !active} />
    </Canvas>
  );
}
