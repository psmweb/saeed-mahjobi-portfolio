"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, type MutableRefObject } from "react";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

export type PointerSpring = { x: number; y: number; tx: number; ty: number };

type SuitKit = {
  suit: THREE.MeshPhysicalMaterial;
  seam: THREE.MeshStandardMaterial;
  metal: THREE.MeshPhysicalMaterial;
  visor: THREE.MeshPhysicalMaterial;
  pack: THREE.MeshPhysicalMaterial;
  cyan: THREE.MeshBasicMaterial;
  amber: THREE.MeshBasicMaterial;
};

function makeSuitKit(): SuitKit {
  return {
    suit: new THREE.MeshPhysicalMaterial({
      color: "#f2f4f8",
      roughness: 0.48,
      metalness: 0.05,
      clearcoat: 0.38,
      clearcoatRoughness: 0.32,
      transmission: 0,
    }),
    seam: new THREE.MeshStandardMaterial({
      color: "#c5c9d4",
      roughness: 0.42,
      metalness: 0.18,
    }),
    metal: new THREE.MeshPhysicalMaterial({
      color: "#cfd5e2",
      roughness: 0.22,
      metalness: 0.86,
      clearcoat: 0.7,
      clearcoatRoughness: 0.12,
      transmission: 0,
    }),
    visor: new THREE.MeshPhysicalMaterial({
      color: "#07080c",
      roughness: 0.06,
      metalness: 0.85,
      clearcoat: 1,
      clearcoatRoughness: 0.03,
      transmission: 0,
      reflectivity: 1,
    }),
    pack: new THREE.MeshPhysicalMaterial({
      color: "#e6e9f0",
      roughness: 0.4,
      metalness: 0.12,
      clearcoat: 0.28,
      clearcoatRoughness: 0.3,
      transmission: 0,
    }),
    cyan: new THREE.MeshBasicMaterial({ color: "#3cf0ff", toneMapped: false }),
    amber: new THREE.MeshBasicMaterial({ color: "#ffb347", toneMapped: false }),
  };
}

function disposeKit(kit: SuitKit) {
  Object.values(kit).forEach((material) => material.dispose());
}

function Helmet({ kit }: { kit: SuitKit }) {
  return (
    <group position={[0, 1.62, 0.02]}>
      <mesh material={kit.suit} scale={[1.04, 1.08, 1.02]}>
        <sphereGeometry args={[0.34, 36, 28]} />
      </mesh>
      <mesh material={kit.suit} position={[0, -0.02, 0.02]} scale={[1.08, 0.72, 1.04]}>
        <sphereGeometry args={[0.3, 28, 20]} />
      </mesh>
      <mesh material={kit.visor} position={[0, 0.02, 0.2]} rotation={[0.18, 0, 0]} scale={[1.02, 0.78, 0.72]}>
        <sphereGeometry args={[0.27, 32, 22, 0, Math.PI * 2, 0.18, 1.18]} />
      </mesh>
      <mesh material={kit.metal} position={[0, -0.26, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.2, 0.028, 10, 28]} />
      </mesh>
      <mesh material={kit.metal} position={[-0.33, 0.02, 0.02]} rotation={[0, 0, Math.PI / 2]}>
        <capsuleGeometry args={[0.07, 0.08, 6, 12]} />
      </mesh>
      <mesh material={kit.metal} position={[0.33, 0.02, 0.02]} rotation={[0, 0, Math.PI / 2]}>
        <capsuleGeometry args={[0.07, 0.08, 6, 12]} />
      </mesh>
      <mesh material={kit.cyan} position={[-0.38, 0.04, 0.08]}>
        <sphereGeometry args={[0.018, 10, 8]} />
      </mesh>
      <mesh material={kit.amber} position={[0.38, 0.04, 0.08]}>
        <sphereGeometry args={[0.018, 10, 8]} />
      </mesh>
    </group>
  );
}

function Torso({ kit }: { kit: SuitKit }) {
  return (
    <group>
      <mesh material={kit.suit} position={[0, 1.08, 0]} scale={[1.12, 1, 0.86]}>
        <capsuleGeometry args={[0.28, 0.42, 8, 18]} />
      </mesh>
      <mesh material={kit.seam} position={[0, 1.22, 0.2]} rotation={[Math.PI / 2, 0, 0]} scale={[1.08, 0.82, 1]}>
        <torusGeometry args={[0.22, 0.012, 8, 24]} />
      </mesh>
      <mesh material={kit.seam} position={[0, 1.02, 0.2]} rotation={[Math.PI / 2, 0, 0]} scale={[1.1, 0.84, 1]}>
        <torusGeometry args={[0.23, 0.01, 8, 24]} />
      </mesh>
      <mesh material={kit.metal} position={[0, 1.12, 0.26]} scale={[1.15, 0.72, 0.42]}>
        <capsuleGeometry args={[0.09, 0.08, 6, 12]} />
      </mesh>
      <mesh material={kit.cyan} position={[-0.05, 1.14, 0.31]}>
        <sphereGeometry args={[0.016, 10, 8]} />
      </mesh>
      <mesh material={kit.amber} position={[0.05, 1.14, 0.31]}>
        <sphereGeometry args={[0.016, 10, 8]} />
      </mesh>
      <mesh material={kit.cyan} position={[0, 1.08, 0.31]}>
        <sphereGeometry args={[0.012, 8, 8]} />
      </mesh>
      <mesh material={kit.pack} position={[0, 1.12, -0.28]} scale={[1.05, 1.12, 0.72]}>
        <capsuleGeometry args={[0.2, 0.28, 8, 16]} />
      </mesh>
      <mesh material={kit.metal} position={[-0.1, 0.86, -0.4]} rotation={[0.4, 0, 0]}>
        <cylinderGeometry args={[0.035, 0.05, 0.12, 12]} />
      </mesh>
      <mesh material={kit.metal} position={[0.1, 0.86, -0.4]} rotation={[0.4, 0, 0]}>
        <cylinderGeometry args={[0.035, 0.05, 0.12, 12]} />
      </mesh>
      <mesh material={kit.metal} position={[0, 1.38, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.13, 0.022, 8, 22]} />
      </mesh>
    </group>
  );
}

function Arm({ kit, side }: { kit: SuitKit; side: -1 | 1 }) {
  const lift = side === -1 ? 0.78 : 0.62;
  const reach = side === -1 ? -0.22 : -0.12;
  return (
    <group position={[side * 0.33, 1.26, 0.04]} rotation={[reach, side * 0.18, side * lift]}>
      <mesh material={kit.suit}>
        <sphereGeometry args={[0.11, 16, 12]} />
      </mesh>
      <mesh material={kit.suit} position={[side * 0.04, -0.2, 0.02]}>
        <capsuleGeometry args={[0.075, 0.22, 6, 12]} />
      </mesh>
      <mesh material={kit.suit} position={[side * 0.05, -0.38, 0.04]}>
        <sphereGeometry args={[0.07, 12, 10]} />
      </mesh>
      <group position={[side * 0.05, -0.4, 0.04]} rotation={[side === -1 ? -0.55 : -0.38, 0, side * 0.18]}>
        <mesh material={kit.suit} position={[0, -0.16, 0.02]}>
          <capsuleGeometry args={[0.065, 0.2, 6, 12]} />
        </mesh>
        <mesh material={kit.metal} position={[0, -0.3, 0.03]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.062, 0.014, 8, 16]} />
        </mesh>
        <mesh material={kit.suit} position={[0, -0.4, 0.05]} scale={[1.05, 0.82, 1.15]}>
          <sphereGeometry args={[0.075, 14, 12]} />
        </mesh>
      </group>
    </group>
  );
}

function Leg({ kit, side }: { kit: SuitKit; side: -1 | 1 }) {
  const bend = side === -1 ? 0.58 : 0.4;
  return (
    <group position={[side * 0.14, 0.78, 0]} rotation={[bend, 0, side * 0.1]}>
      <mesh material={kit.suit}>
        <sphereGeometry args={[0.1, 14, 12]} />
      </mesh>
      <mesh material={kit.suit} position={[0, -0.22, 0.02]}>
        <capsuleGeometry args={[0.09, 0.26, 6, 12]} />
      </mesh>
      <mesh material={kit.suit} position={[0, -0.42, 0.06]}>
        <sphereGeometry args={[0.078, 12, 10]} />
      </mesh>
      <group position={[0, -0.42, 0.06]} rotation={[0.72, 0, 0]}>
        <mesh material={kit.suit} position={[0, -0.18, 0.02]}>
          <capsuleGeometry args={[0.078, 0.22, 6, 12]} />
        </mesh>
        <mesh material={kit.suit} position={[0, -0.36, 0.1]} rotation={[0.7, 0, 0]} scale={[1.05, 1, 1.2]}>
          <capsuleGeometry args={[0.085, 0.12, 6, 12]} />
        </mesh>
        <mesh material={kit.seam} position={[0, -0.32, 0.06]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.078, 0.012, 8, 16]} />
        </mesh>
        <mesh material={kit.seam} position={[0, -0.38, 0.12]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.082, 0.01, 8, 16]} />
        </mesh>
      </group>
    </group>
  );
}

export function AstronautModel({
  reduced,
  pointer,
  scrollRef,
}: {
  reduced: boolean;
  pointer: MutableRefObject<PointerSpring>;
  scrollRef: MutableRefObject<number>;
}) {
  const root = useRef<THREE.Group>(null);
  const kit = useMemo(() => makeSuitKit(), []);

  useEffect(() => () => disposeKit(kit), [kit]);

  useFrame(({ clock }, dt) => {
    if (!root.current) return;
    const spring = pointer.current;
    spring.x = THREE.MathUtils.damp(spring.x, spring.tx, 4.4, dt);
    spring.y = THREE.MathUtils.damp(spring.y, spring.ty, 4.4, dt);
    const t = clock.elapsedTime;
    const scroll = scrollRef.current;
    const bob = reduced ? 0 : Math.sin(t * 0.7) * 0.07 + Math.sin(t * 1.35) * 0.018;
    const breath = reduced ? 1 : 1 + Math.sin(t * 1.15) * 0.012;
    root.current.position.y = THREE.MathUtils.damp(root.current.position.y, 0.18 + bob + scroll * 0.22, 3.2, dt);
    root.current.rotation.y = THREE.MathUtils.damp(root.current.rotation.y, spring.x * 0.42 + scroll * 0.18, 3.4, dt);
    root.current.rotation.x = THREE.MathUtils.damp(root.current.rotation.x, -spring.y * 0.22, 3.4, dt);
    root.current.rotation.z = THREE.MathUtils.damp(
      root.current.rotation.z,
      reduced ? 0 : Math.sin(t * 0.45) * 0.04,
      3.2,
      dt,
    );
    root.current.scale.setScalar(THREE.MathUtils.damp(root.current.scale.x, breath, 4, dt));
  });

  return (
    <group ref={root} position={[0, 0.18, 0]}>
      <Helmet kit={kit} />
      <Torso kit={kit} />
      <Arm kit={kit} side={-1} />
      <Arm kit={kit} side={1} />
      <Leg kit={kit} side={-1} />
      <Leg kit={kit} side={1} />
    </group>
  );
}

function posed(
  geometry: THREE.BufferGeometry,
  position: [number, number, number],
  rotation: [number, number, number] = [0, 0, 0],
  scale: [number, number, number] = [1, 1, 1],
) {
  const clone = geometry.clone();
  const matrix = new THREE.Matrix4();
  const quaternion = new THREE.Quaternion().setFromEuler(new THREE.Euler(...rotation));
  matrix.compose(new THREE.Vector3(...position), quaternion, new THREE.Vector3(...scale));
  clone.applyMatrix4(matrix);
  return clone;
}

export function createHologramAstronautGeometry() {
  const sphere = new THREE.SphereGeometry(1, 10, 8);
  const capsule = new THREE.CapsuleGeometry(1, 1, 4, 8);
  const torus = new THREE.TorusGeometry(1, 0.12, 6, 12);
  const parts = [
    posed(sphere, [0, 1.62, 0.02], [0, 0, 0], [0.35, 0.37, 0.34]),
    posed(sphere, [0, 1.64, 0.22], [0.18, 0, 0], [0.27, 0.2, 0.16]),
    posed(torus, [0, 1.36, 0], [Math.PI / 2, 0, 0], [0.2, 0.2, 0.2]),
    posed(capsule, [0, 1.08, 0], [0, 0, 0], [0.3, 0.42, 0.24]),
    posed(capsule, [0, 1.12, -0.28], [0, 0, 0], [0.2, 0.3, 0.14]),
    posed(sphere, [-0.34, 1.28, 0.02], [0, 0, 0], [0.11, 0.11, 0.11]),
    posed(sphere, [0.34, 1.28, 0.02], [0, 0, 0], [0.11, 0.11, 0.11]),
    posed(capsule, [-0.52, 1.18, 0.12], [-0.22, 0, -0.78], [0.07, 0.28, 0.07]),
    posed(capsule, [0.5, 1.2, 0.1], [-0.12, 0, 0.62], [0.07, 0.28, 0.07]),
    posed(sphere, [-0.68, 1.02, 0.28], [0, 0, 0], [0.07, 0.07, 0.08]),
    posed(sphere, [0.66, 1.06, 0.24], [0, 0, 0], [0.07, 0.07, 0.08]),
    posed(capsule, [-0.14, 0.48, 0.12], [0.58, 0, -0.1], [0.09, 0.32, 0.09]),
    posed(capsule, [0.14, 0.5, 0.1], [0.4, 0, 0.1], [0.09, 0.32, 0.09]),
    posed(capsule, [-0.16, 0.1, 0.32], [1.05, 0, 0], [0.085, 0.16, 0.1]),
    posed(capsule, [0.16, 0.14, 0.28], [0.9, 0, 0], [0.085, 0.16, 0.1]),
  ];
  const merged = mergeGeometries(parts, false);
  parts.forEach((part) => part.dispose());
  sphere.dispose();
  capsule.dispose();
  torus.dispose();
  if (!merged) {
    return new THREE.SphereGeometry(0.4, 10, 8);
  }
  merged.computeVertexNormals();
  return merged;
}

export function createHologramMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color("#00F0D0") },
      uOpacity: { value: 0 },
      uTime: { value: 0 },
    },
    vertexShader: `
      varying vec3 vNormal;
      varying vec3 vView;
      void main() {
        vec4 world = modelMatrix * vec4(position, 1.0);
        vNormal = normalize(normalMatrix * normal);
        vView = normalize(- (modelViewMatrix * vec4(position, 1.0)).xyz);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      uniform float uOpacity;
      uniform float uTime;
      varying vec3 vNormal;
      varying vec3 vView;
      void main() {
        float fresnel = pow(1.0 - abs(dot(normalize(vNormal), normalize(vView))), 2.1);
        float pulse = 0.72 + 0.28 * sin(uTime * 2.4);
        vec3 color = uColor * (0.22 + fresnel * 1.35) * pulse;
        gl_FragColor = vec4(color, (0.18 + fresnel * 0.82) * uOpacity);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    toneMapped: false,
  });
}
