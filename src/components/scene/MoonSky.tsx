"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { createMoonTexture } from "./proceduralTextures";

const skyVertex = /* glsl */ `
  varying vec3 vPos;
  void main() {
    vPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const skyFragment = /* glsl */ `
  varying vec3 vPos;
  void main() {
    float h = normalize(vPos).y;
    vec3 horizon = vec3(0.068, 0.102, 0.185);
    vec3 mid = vec3(0.032, 0.052, 0.112);
    vec3 zenith = vec3(0.014, 0.022, 0.052);
    vec3 col = mix(horizon, mid, smoothstep(-0.05, 0.25, h));
    col = mix(col, zenith, smoothstep(0.25, 0.78, h));
    gl_FragColor = vec4(col, 1.0);
  }
`;

export function MoonSky() {
  const starsRef = useRef<THREE.Points>(null);
  const moonTex = useMemo(() => createMoonTexture(), []);

  // Sparse, quiet starfield
  const starGeo = useMemo(() => {
    const count = 240;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(0.15 + Math.random() * 0.85);
      const r = 46;
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.cos(phi);
      positions[i * 3 + 2] = -Math.abs(r * Math.sin(phi) * Math.sin(theta)) - 6;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geo;
  }, []);

  // Quiet distant waterfront skyline silhouettes on the left & right horizon
  const skyline = useMemo(
    () => [
      { x: -16, w: 3.4, h: 7.2, z: -13 },
      { x: -12.4, w: 2.8, h: 9.8, z: -15 },
      { x: -9.5, w: 3.2, h: 6.1, z: -12 },
      { x: 10.2, w: 3.0, h: 6.8, z: -13 },
      { x: 13.6, w: 3.6, h: 10.4, z: -16 },
      { x: 17.5, w: 3.2, h: 7.5, z: -14 },
      { x: -20.5, w: 4.0, h: 5.5, z: -16 },
      { x: 21.5, w: 4.2, h: 6.2, z: -17 },
    ],
    []
  );

  useFrame(({ clock }) => {
    if (starsRef.current) {
      starsRef.current.rotation.y = clock.getElapsedTime() * 0.003;
    }
  });

  return (
    <group>
      {/* Clean gradient night dome */}
      <mesh>
        <sphereGeometry args={[58, 32, 24]} />
        <shaderMaterial
          vertexShader={skyVertex}
          fragmentShader={skyFragment}
          side={THREE.BackSide}
          depthWrite={false}
        />
      </mesh>

      {/* Delicate starfield */}
      <points ref={starsRef} geometry={starGeo}>
        <pointsMaterial
          color="#e8eefc"
          size={0.14}
          sizeAttenuation
          transparent
          opacity={0.72}
        />
      </points>

      {/* Crisp luminous moon framed cleanly in upper-right sky */}
      <group position={[9.2, 10.6, -16]}>
        <mesh>
          <sphereGeometry args={[1.75, 48, 48]} />
          <meshBasicMaterial map={moonTex} color="#fff9eb" toneMapped={false} />
        </mesh>
        {/* Soft atmospheric moon halo */}
        <mesh position={[0, 0, -0.3]}>
          <circleGeometry args={[3.4, 48]} />
          <meshBasicMaterial
            color="#d9e5ff"
            transparent
            opacity={0.08}
            depthWrite={false}
          />
        </mesh>
        <mesh position={[0, 0, -0.35]}>
          <circleGeometry args={[5.5, 48]} />
          <meshBasicMaterial
            color="#9ab8f5"
            transparent
            opacity={0.035}
            depthWrite={false}
          />
        </mesh>
      </group>

      {/* Minimalist distant city silhouettes for depth */}
      {skyline.map((b, i) => (
        <group key={i} position={[b.x, b.h / 2 - 0.5, b.z]}>
          <mesh>
            <boxGeometry args={[b.w, b.h, 2.4]} />
            <meshStandardMaterial color="#0b1120" roughness={0.95} />
          </mesh>
          {/* Two tiny warm distant windows */}
          <mesh position={[-b.w * 0.2, b.h * 0.18, 1.22]}>
            <planeGeometry args={[0.28, 0.36]} />
            <meshBasicMaterial color="#e09f5a" transparent opacity={0.45} />
          </mesh>
          <mesh position={[b.w * 0.18, -b.h * 0.08, 1.22]}>
            <planeGeometry args={[0.28, 0.36]} />
            <meshBasicMaterial color="#d89b5e" transparent opacity={0.32} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
