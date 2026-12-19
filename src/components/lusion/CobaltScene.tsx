"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { sectionProgress } from "@/components/lusion/useNativeScroll";

const SHARD_VERT = `
varying vec3 vNormal;
varying vec3 vView;
void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vNormal = normalize(mat3(modelMatrix) * normal);
  vView = normalize(cameraPosition - world.xyz);
  gl_Position = projectionMatrix * viewMatrix * world;
}
`;

const SHARD_FRAG = `
varying vec3 vNormal;
varying vec3 vView;
uniform float uTime;
void main() {
  float fres = pow(1.0 - abs(dot(normalize(vNormal), normalize(vView))), 2.1);
  vec3 irid = 0.5 + 0.5 * cos(vec3(0.2, 2.1, 4.2) + fres * 6.4 + uTime);
  vec3 col = mix(vec3(0.82, 0.88, 1.0), irid, 0.58) + fres * 0.42;
  gl_FragColor = vec4(col, 0.78);
}
`;

function Rings() {
  const tunnel = useRef<THREE.Group>(null);
  const shards = useRef<THREE.Group>(null);
  const uniforms = useMemo(() => ({ uTime: { value: 0 } }), []);
  const shardMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms,
        vertexShader: SHARD_VERT,
        fragmentShader: SHARD_FRAG,
        transparent: true,
        side: THREE.DoubleSide,
      }),
    [uniforms],
  );

  const rings = useMemo(
    () =>
      Array.from({ length: 18 }, (_, index) => ({
        z: -index * 1.85,
        radius: 1.55 + (index % 5) * 0.42,
        oval: index % 2 === 0,
      })),
    [],
  );

  const shardSpecs = useMemo(
    () =>
      Array.from({ length: 16 }, (_, index) => ({
        angle: index * 0.72,
        radius: 1.15 + (index % 4) * 0.28,
        z: -index * 0.7,
        spin: 0.18 + (index % 5) * 0.04,
        scale: 0.26 + (index % 5) * 0.07,
      })),
    [],
  );

  useFrame(({ clock, camera }, dt) => {
    const progress = sectionProgress("cobalt");
    uniforms.uTime.value = clock.elapsedTime;
    const targetZ = 9.2 - progress * 24;
    camera.position.z = THREE.MathUtils.damp(camera.position.z, targetZ, 6.2, dt);
    camera.position.x = THREE.MathUtils.damp(camera.position.x, Math.sin(progress * Math.PI) * 0.28, 4, dt);
    camera.lookAt(0, 0, camera.position.z - 8);
    if (tunnel.current) {
      tunnel.current.rotation.z = progress * 0.85;
    }
    if (shards.current) {
      shards.current.children.forEach((child, index) => {
        const spec = shardSpecs[index];
        const orbit = spec.angle + clock.elapsedTime * spec.spin + progress * 1.8;
        const radius = spec.radius * (1 + progress * 1.85);
        child.position.x = Math.cos(orbit) * radius;
        child.position.y = Math.sin(orbit * 0.92) * radius * 0.62;
        child.position.z = camera.position.z - 4.2 + spec.z * 0.15;
        child.rotation.x += dt * 0.4;
        child.rotation.y += dt * 0.55;
      });
    }
  });

  return (
    <>
      <fog attach="fog" args={["#162BFF", 10, 32]} />
      <group ref={tunnel}>
        {rings.map((ring, index) => (
          <mesh
            key={`${ring.z}-${index}`}
            position={[0, 0, ring.z]}
            rotation={[0, 0, index * 0.12]}
            scale={ring.oval ? [1.38, 0.74, 1] : [1, 1, 1]}
          >
            <torusGeometry args={[ring.radius, ring.oval ? 0.028 : 0.04, 10, 84]} />
            <meshStandardMaterial
              color="#ffffff"
              emissive="#e8eeff"
              emissiveIntensity={0.55}
              roughness={0.22}
              metalness={0.08}
            />
          </mesh>
        ))}
      </group>
      <group ref={shards}>
        {shardSpecs.map((spec, index) => (
          <mesh key={index} material={shardMat} scale={spec.scale}>
            <octahedronGeometry args={[1, 0]} />
          </mesh>
        ))}
      </group>
      <pointLight position={[0, 0, 4]} intensity={26} color="#ffffff" />
      <pointLight position={[2.4, -1.2, -6]} intensity={12} color="#9eb6ff" />
      <ambientLight intensity={0.62} color="#9db0ff" />
    </>
  );
}

export function CobaltScene({ active }: { active: boolean }) {
  return (
    <Canvas
      className="cobalt-canvas"
      dpr={[1, 1.5]}
      frameloop={active ? "always" : "demand"}
      camera={{ fov: 48, near: 0.1, far: 50, position: [0, 0, 9.2] }}
      gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
      onCreated={({ gl }) => gl.setClearColor("#162BFF", 1)}
    >
      <Rings />
    </Canvas>
  );
}
