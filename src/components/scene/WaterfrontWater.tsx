"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vWorldPos;

  void main() {
    vUv = uv;
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPosition.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

const fragmentShader = /* glsl */ `
  uniform float uTime;
  varying vec2 vUv;
  varying vec3 vWorldPos;

  // Gentle layered water ripples
  float wave(vec2 p, float t) {
    float w = 0.0;
    w += sin(p.x * 1.6 + t * 0.65) * 0.45;
    w += sin(p.y * 2.8 - t * 0.85) * 0.35;
    w += sin((p.x * 2.4 + p.y * 3.1) + t * 0.5) * 0.25;
    w += cos((p.x * 4.2 - p.y * 5.0) - t * 1.1) * 0.12;
    return w;
  }

  void main() {
    vec2 p = vWorldPos.xz;
    float w = wave(p * 0.55, uTime);
    float wFine = wave(p * 1.35 + vec2(3.1, 1.7), uTime * 1.25);

    // Deep calm night-water base gradient (darker near quay, indigo toward horizon)
    float distZ = clamp((vWorldPos.z - 2.0) / 28.0, 0.0, 1.0);
    vec3 deepWater = vec3(0.022, 0.038, 0.075);
    vec3 midWater = vec3(0.042, 0.072, 0.135);
    vec3 color = mix(deepWater, midWater, distZ);

    // Crisp silver-ivory moonlight path shimmering across the water
    float moonX = 5.8;
    float dxMoon = abs(vWorldPos.x - moonX + w * 0.42);
    float moonColumn = exp(-dxMoon * dxMoon * 0.16);
    float shimmer = smoothstep(0.28, 0.92, 0.5 + 0.5 * sin(vWorldPos.z * 3.8 - uTime * 1.4 + wFine * 2.1));
    vec3 moonColor = vec3(0.95, 0.93, 0.86);
    color += moonColor * moonColumn * (0.14 + 0.28 * shimmer) * (0.45 + 0.55 * distZ);

    // Warm marigold/amber reflections from the two window columns of the building
    float leftCol = exp(-pow(vWorldPos.x + 2.15 + w * 0.24, 2.0) * 0.72);
    float rightCol = exp(-pow(vWorldPos.x - 2.15 + w * 0.24, 2.0) * 0.72);
    float lampCol = exp(-pow(vWorldPos.x - 4.75 + w * 0.18, 2.0) * 1.15);

    float nearQuay = exp(-max(vWorldPos.z - 3.6, 0.0) * 0.18);
    float amberRipple = 0.55 + 0.45 * sin(vWorldPos.z * 4.5 + uTime * 1.3 + w * 2.4);

    vec3 amberGlow = vec3(0.98, 0.56, 0.16);
    color += amberGlow * (leftCol + rightCol) * nearQuay * (0.16 + 0.14 * amberRipple);
    color += vec3(1.0, 0.72, 0.34) * lampCol * nearQuay * (0.20 + 0.16 * amberRipple);

    // Subtle quay-wall contact shadow right along the stone edge
    float edgeShadow = smoothstep(3.3, 4.7, vWorldPos.z);
    color *= mix(0.45, 1.0, edgeShadow);

    // Soft distant horizon mist blend
    float horizonFade = smoothstep(18.0, 42.0, length(vWorldPos.xz));
    color = mix(color, vec3(0.032, 0.052, 0.102), horizonFade * 0.85);

    gl_FragColor = vec4(color, 1.0);
  }
`;

export function WaterfrontWater() {
  const matRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
    }),
    []
  );

  useFrame((_, delta) => {
    if (matRef.current) {
      matRef.current.uniforms.uTime.value += delta;
    }
  });

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.38, 12]} receiveShadow>
      <planeGeometry args={[120, 64, 1, 1]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
      />
    </mesh>
  );
}
