"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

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
    vec3 horizon = vec3(0.028, 0.036, 0.062);
    vec3 mid = vec3(0.012, 0.016, 0.030);
    vec3 zenith = vec3(0.005, 0.007, 0.014);
    vec3 col = mix(horizon, mid, smoothstep(-0.04, 0.22, h));
    col = mix(col, zenith, smoothstep(0.22, 0.72, h));
    gl_FragColor = vec4(col, 1.0);
  }
`;

const streetVertex = /* glsl */ `
  varying vec3 vWorldPos;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const streetFragment = /* glsl */ `
  uniform float uTime;
  varying vec3 vWorldPos;

  // Fine asphalt micro-roughness noise
  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  void main() {
    vec2 p = vWorldPos.xz;
    float grain = noise(p * 3.5) * 0.5 + noise(p * 9.5) * 0.25;
    float puddle = smoothstep(0.32, 0.74, noise(p * 0.42 + vec2(1.4, 2.7)));

    // Deep midnight damp asphalt
    vec3 base = vec3(0.014, 0.017, 0.026) + vec3(0.008) * grain;

    // Subtle crisp street lane dashes in the far foreground
    float laneBand = smoothstep(0.07, 0.02, abs(vWorldPos.z - 8.6));
    float laneDash = step(0.45, fract(vWorldPos.x * 0.22));
    base += vec3(0.055, 0.058, 0.068) * laneBand * laneDash;

    // Soft vertical reflections of the grand lobby & amber window columns on damp pavement
    float zDist = max(vWorldPos.z - 4.4, 0.0);
    float falloff = exp(-zDist * 0.16);

    float lobbyRefl = exp(-pow(vWorldPos.x, 2.0) * 0.35);
    float colL = exp(-pow(vWorldPos.x + 3.0, 2.0) * 0.55);
    float colR = exp(-pow(vWorldPos.x - 3.0, 2.0) * 0.55);
    float lampL = exp(-pow(vWorldPos.x + 6.4, 2.0) * 0.85);
    float lampR = exp(-pow(vWorldPos.x - 6.4, 2.0) * 0.85);

    float wetMask = 0.22 + 0.78 * puddle;
    vec3 amber = vec3(0.95, 0.52, 0.14);
    vec3 warmWhite = vec3(1.0, 0.76, 0.44);

    vec3 col = base;
    col += amber * (colL + colR) * falloff * wetMask * 0.16;
    col += warmWhite * lobbyRefl * falloff * wetMask * 0.19;
    col += warmWhite * (lampL + lampR) * falloff * wetMask * 0.18;

    // Subtle curb contact shadow
    float curbShadow = smoothstep(4.2, 5.1, vWorldPos.z);
    col *= mix(0.4, 1.0, curbShadow);

    // Blend seamlessly into midnight fog at edges
    float edgeFade = smoothstep(18.0, 44.0, length(vWorldPos.xz));
    col = mix(col, vec3(0.01, 0.013, 0.024), edgeFade);

    gl_FragColor = vec4(col, 1.0);
  }
`;

interface TowerDef {
  x: number;
  z: number;
  w: number;
  h: number;
  d: number;
  windows: Array<{ x: number; y: number; opacity: number }>;
}

export function NightCityBackdrop() {
  const streetMatRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
    }),
    []
  );

  // Clean, dark distant metropolitan towers framing the main building
  const distantTowers = useMemo<TowerDef[]>(() => {
    const defs = [
      { x: -16.5, z: -10, w: 4.8, h: 17.5, d: 4.0 },
      { x: -11.4, z: -7.5, w: 4.6, h: 14.2, d: 3.6 },
      { x: -22.0, z: -15, w: 5.5, h: 21.0, d: 4.5 },
      { x: 11.6, z: -7.8, w: 4.8, h: 15.0, d: 3.6 },
      { x: 16.8, z: -10.5, w: 5.2, h: 19.2, d: 4.2 },
      { x: 22.5, z: -15.5, w: 5.6, h: 22.5, d: 4.5 },
      { x: -5.5, z: -18, w: 6.2, h: 26.0, d: 5.0 },
      { x: 5.8, z: -19, w: 6.4, h: 28.0, d: 5.0 },
    ];
    return defs.map((t, idx) => {
      const windows: Array<{ x: number; y: number; opacity: number }> = [];
      for (let r = 0; r < 5; r++) {
        const seed = (idx * 17 + r * 31) % 10;
        if (seed < 4) {
          windows.push({
            x: ((seed - 1.5) * 0.65) % (t.w * 0.35),
            y: (r - 1.5) * 2.1,
            opacity: 0.12 + (seed % 3) * 0.08,
          });
        }
      }
      return { ...t, windows };
    });
  }, []);

  useFrame((_, delta) => {
    if (streetMatRef.current) {
      streetMatRef.current.uniforms.uTime.value += delta;
    }
  });

  return (
    <group>
      {/* Deep midnight nocturnal sky dome (no moon) */}
      <mesh>
        <sphereGeometry args={[68, 32, 24]} />
        <shaderMaterial
          vertexShader={skyVertex}
          fragmentShader={skyFragment}
          side={THREE.BackSide}
          depthWrite={false}
        />
      </mesh>

      {/* Distant dark city skyline */}
      {distantTowers.map((t, i) => (
        <group key={i} position={[t.x, t.h / 2 - 0.5, t.z]}>
          <mesh>
            <boxGeometry args={[t.w, t.h, t.d]} />
            <meshStandardMaterial color="#070a12" roughness={0.95} metalness={0.05} />
          </mesh>
          {/* Subtle architectural roof lip */}
          <mesh position={[0, t.h / 2 + 0.1, 0]}>
            <boxGeometry args={[t.w + 0.15, 0.2, t.d + 0.15]} />
            <meshStandardMaterial color="#0b0f1b" roughness={0.9} />
          </mesh>
          {t.windows.map((w, wi) => (
            <mesh key={wi} position={[w.x, w.y, t.d / 2 + 0.02]}>
              <planeGeometry args={[0.42, 0.28]} />
              <meshBasicMaterial color="#d89048" transparent opacity={w.opacity} />
            </mesh>
          ))}
        </group>
      ))}

      {/* Sleek damp midnight asphalt street */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.18, 15]} receiveShadow>
        <planeGeometry args={[120, 48, 1, 1]} />
        <shaderMaterial
          ref={streetMatRef}
          vertexShader={streetVertex}
          fragmentShader={streetFragment}
          uniforms={uniforms}
        />
      </mesh>
    </group>
  );
}
