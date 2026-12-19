"use client";

import { useEffect, useMemo } from "react";
import * as THREE from "three";

function hash(x: number, z: number) {
  const n = Math.sin(x * 127.1 + z * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

function valueNoise(x: number, z: number) {
  const x0 = Math.floor(x);
  const z0 = Math.floor(z);
  const fx = x - x0;
  const fz = z - z0;
  const sx = fx * fx * (3 - 2 * fx);
  const sz = fz * fz * (3 - 2 * fz);
  const n00 = hash(x0, z0);
  const n10 = hash(x0 + 1, z0);
  const n01 = hash(x0, z0 + 1);
  const n11 = hash(x0 + 1, z0 + 1);
  const nx0 = THREE.MathUtils.lerp(n00, n10, sx);
  const nx1 = THREE.MathUtils.lerp(n01, n11, sx);
  return THREE.MathUtils.lerp(nx0, nx1, sz);
}

function fbm(x: number, z: number) {
  let value = 0;
  let amp = 0.5;
  let freq = 1;
  for (let i = 0; i < 6; i += 1) {
    value += valueNoise(x * freq, z * freq) * amp;
    freq *= 2.07;
    amp *= 0.5;
  }
  return value;
}

function ridged(x: number, z: number) {
  return 1 - Math.abs(fbm(x, z) * 2 - 1);
}

function heightAt(x: number, z: number) {
  const dist = Math.hypot(x * 0.82, (z + 1.2) * 0.92);
  const valley = THREE.MathUtils.smoothstep(dist, 3.1, 7.2);
  const ridges = Math.pow(ridged(x * 0.15, z * 0.15), 2.2);
  const peaks = Math.pow(Math.max(0, ridged(x * 0.06 + 8.4, z * 0.06 - 3.6) - 0.08), 1.05) * 5.6;
  const spur = Math.pow(ridged(x * 0.22 - 2, z * 0.22 + 1), 3.0) * 2.4;
  const side = Math.pow(THREE.MathUtils.smoothstep(Math.abs(x), 3.8, 12), 0.95) * 4.8;
  const wall = Math.pow(THREE.MathUtils.smoothstep(dist, 6.2, 15), 1.0) * 3.2;
  return Math.min(11.5, valley * (0.1 + ridges * 3.6 + peaks + spur + side + wall));
}

function buildTerrain() {
  const geometry = new THREE.PlaneGeometry(140, 140, 160, 160);
  geometry.rotateX(-Math.PI / 2);
  const position = geometry.attributes.position;
  const colors = new Float32Array(position.count * 3);
  const valley = new THREE.Color("#0c1424");
  const slope = new THREE.Color("#3d557c");
  const peak = new THREE.Color("#c5d4ee");
  const rim = new THREE.Color("#f7fbff");
  const scratch = new THREE.Color();

  for (let i = 0; i < position.count; i += 1) {
    const x = position.getX(i);
    const z = position.getZ(i);
    const y = heightAt(x, z);
    position.setY(i, y);
    const t = THREE.MathUtils.clamp(y / 8.6, 0, 1);
    scratch.copy(valley).lerp(slope, Math.min(1, t * 1.35)).lerp(peak, t).lerp(rim, Math.pow(t, 1.7) * 0.78);
    colors[i * 3] = scratch.r;
    colors[i * 3 + 1] = scratch.g;
    colors[i * 3 + 2] = scratch.b;
  }

  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  geometry.computeVertexNormals();
  return geometry;
}

function HorizonMist() {
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uTop: { value: new THREE.Color("#05070d") },
          uHorizon: { value: new THREE.Color("#4d6a94") },
          uFloor: { value: new THREE.Color("#0c1422") },
        },
        vertexShader: `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          uniform vec3 uTop;
          uniform vec3 uHorizon;
          uniform vec3 uFloor;
          varying vec2 vUv;
          void main() {
            float band = smoothstep(0.28, 0.5, vUv.y) * (1.0 - smoothstep(0.5, 0.72, vUv.y));
            vec3 color = mix(uFloor, uHorizon, band * 0.85);
            color = mix(color, uTop, smoothstep(0.58, 1.0, vUv.y));
            gl_FragColor = vec4(color, 1.0);
          }
        `,
        depthWrite: false,
        fog: false,
        toneMapped: false,
      }),
    [],
  );

  useEffect(() => () => material.dispose(), [material]);

  return (
    <mesh position={[0, 4.2, -42]} material={material}>
      <planeGeometry args={[160, 36]} />
    </mesh>
  );
}

export function MountainTerrain() {
  const geometry = useMemo(() => buildTerrain(), []);
  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        vertexColors: true,
        roughness: 0.62,
        metalness: 0.18,
        flatShading: false,
        envMapIntensity: 0.7,
      }),
    [],
  );
  useEffect(
    () => () => {
      geometry.dispose();
      material.dispose();
    },
    [geometry, material],
  );

  return (
    <group>
      <HorizonMist />
      <mesh geometry={geometry} material={material} position={[0, -1.45, 0.6]} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.2, 8]}>
        <planeGeometry args={[160, 160]} />
        <meshStandardMaterial color="#0d1524" roughness={0.92} metalness={0.04} />
      </mesh>
    </group>
  );
}
