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
  for (let i = 0; i < 5; i += 1) {
    value += valueNoise(x * freq, z * freq) * amp;
    freq *= 2.03;
    amp *= 0.5;
  }
  return value;
}

function heightAt(x: number, z: number) {
  const dist = Math.hypot(x * 0.9, z + 1.4);
  const valley = THREE.MathUtils.smoothstep(dist, 2.8, 8.4);
  const ridges = Math.pow(fbm(x * 0.09, z * 0.09), 1.12);
  const peaks = Math.pow(Math.max(0, fbm(x * 0.038 + 18.2, z * 0.038 - 9.4) - 0.22), 1.45) * 7.2;
  const spur = Math.abs(fbm(x * 0.13 - 4, z * 0.13 + 2) - 0.5) * 2.4;
  const wall = Math.pow(THREE.MathUtils.smoothstep(dist, 7.2, 16), 1.2) * 3.2;
  return valley * (0.25 + ridges * 4.4 + peaks + spur + wall);
}

function buildTerrain() {
  const geometry = new THREE.PlaneGeometry(140, 140, 120, 120);
  geometry.rotateX(-Math.PI / 2);
  const position = geometry.attributes.position;
  const colors = new Float32Array(position.count * 3);
  const valley = new THREE.Color("#1c2740");
  const slope = new THREE.Color("#2c3b58");
  const peak = new THREE.Color("#5b6c8c");
  const rim = new THREE.Color("#9aabc8");
  const scratch = new THREE.Color();

  for (let i = 0; i < position.count; i += 1) {
    const x = position.getX(i);
    const z = position.getZ(i);
    const y = heightAt(x, z);
    position.setY(i, y);
    const t = THREE.MathUtils.clamp(y / 7.4, 0, 1);
    scratch.copy(valley).lerp(slope, Math.min(1, t * 1.4)).lerp(peak, t).lerp(rim, Math.pow(t, 2.4) * 0.55);
    colors[i * 3] = scratch.r;
    colors[i * 3 + 1] = scratch.g;
    colors[i * 3 + 2] = scratch.b;
  }

  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  geometry.computeVertexNormals();
  return geometry;
}

export function MountainTerrain() {
  const geometry = useMemo(() => buildTerrain(), []);
  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        vertexColors: true,
        roughness: 0.92,
        metalness: 0.08,
        flatShading: true,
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
      <mesh geometry={geometry} material={material} position={[0, -1.55, 2]} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.85, 10]}>
        <planeGeometry args={[160, 160]} />
        <meshBasicMaterial color="#101624" fog={false} />
      </mesh>
    </group>
  );
}
