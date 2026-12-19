import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/** Full 2x Retina on phone and desktop. Never drop to a blurry 1x cap. */
export function retinaPixelRatio() {
  if (typeof window === "undefined") return 1;
  return Math.min(window.devicePixelRatio || 1, 2);
}

export const RETINA_DPR: [number, number] = [1, 2];

export function applyStudioRenderer(
  gl: THREE.WebGLRenderer,
  clear: string,
  alpha = false,
  exposure = 1.08,
) {
  gl.setPixelRatio(retinaPixelRatio());
  gl.toneMapping = THREE.ACESFilmicToneMapping;
  gl.toneMappingExposure = exposure;
  gl.outputColorSpace = THREE.SRGBColorSpace;
  gl.setClearColor(clear, alpha ? 0 : 1);
}

export function createStudioEnvironment(gl: THREE.WebGLRenderer) {
  const pmrem = new THREE.PMREMGenerator(gl);
  pmrem.compileEquirectangularShader();
  const room = new RoomEnvironment();
  const texture = pmrem.fromScene(room, 0.04).texture;
  room.traverse((object) => {
    const mesh = object as THREE.Mesh;
    if (mesh.isMesh) {
      mesh.geometry?.dispose();
      const material = mesh.material;
      if (Array.isArray(material)) material.forEach((item) => item.dispose());
      else material?.dispose();
    }
  });
  return {
    texture,
    dispose() {
      texture.dispose();
      pmrem.dispose();
    },
  };
}

export function zeroTransmission(material: THREE.Material) {
  const physical = material as THREE.MeshPhysicalMaterial;
  if ("transmission" in physical) physical.transmission = 0;
}
