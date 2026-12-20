"use client";

import { useMemo, useState } from "react";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { createCityTowerTexture, createWalnutTexture } from "./roomTextures";

const nightSkyVertex = /* glsl */ `
  varying vec3 vPos;
  void main() {
    vPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const nightSkyFragment = /* glsl */ `
  varying vec3 vPos;
  void main() {
    float h = clamp((vPos.y + 4.0) / 18.0, 0.0, 1.0);
    vec3 horizon = vec3(0.032, 0.045, 0.088);
    vec3 top = vec3(0.006, 0.009, 0.020);
    vec3 col = mix(horizon, top, smoothstep(0.0, 1.0, h));
    gl_FragColor = vec4(col, 1.0);
  }
`;

export function StudyRoomEnvironment() {
  const [lampBright, setLampBright] = useState(true);
  const walnutTex = useMemo(() => createWalnutTexture(), []);

  // Distant lit-up city skyline visible cleanly through the window
  const towers = useMemo(
    () => [
      { x: -11.5, y: 0.6, z: -20.0, w: 2.0, h: 6.0, seed: 1 },
      { x: -9.1, y: 1.0, z: -22.5, w: 2.2, h: 7.4, seed: 2 },
      { x: -6.8, y: 0.4, z: -19.0, w: 1.8, h: 5.2, seed: 3 },
      { x: -4.4, y: 1.3, z: -23.0, w: 2.3, h: 8.4, seed: 4 },
      { x: -1.8, y: 0.7, z: -20.5, w: 2.0, h: 6.2, seed: 5 },
      { x: 0.8, y: 1.4, z: -23.5, w: 2.4, h: 8.8, seed: 6 },
      { x: 3.5, y: 0.6, z: -19.5, w: 1.9, h: 5.8, seed: 7 },
      { x: 6.1, y: 1.1, z: -22.0, w: 2.2, h: 7.6, seed: 8 },
      { x: 8.9, y: 0.7, z: -20.5, w: 2.1, h: 6.4, seed: 9 },
      { x: 11.4, y: 1.2, z: -23.0, w: 2.3, h: 8.0, seed: 10 },
      // Farther silhouette layer
      { x: -6.2, y: 1.6, z: -28.0, w: 2.8, h: 9.8, seed: 11 },
      { x: 2.4, y: 1.8, z: -29.0, w: 3.0, h: 10.6, seed: 12 },
      { x: 8.2, y: 1.5, z: -28.5, w: 2.6, h: 9.2, seed: 13 },
    ],
    []
  );

  const towerTextures = useMemo(
    () => towers.map((t) => createCityTowerTexture(t.seed)),
    [towers]
  );

  return (
    <group>
      {/* Distant midnight sky backdrop outside the window */}
      <mesh position={[0, 3.0, -34]}>
        <planeGeometry args={[72, 34]} />
        <shaderMaterial
          vertexShader={nightSkyVertex}
          fragmentShader={nightSkyFragment}
          depthWrite={false}
        />
      </mesh>

      {/* Lit-up nighttime city skyline visible through the large window */}
      <group>
        {towers.map((t, i) => (
          <group key={i} position={[t.x, t.y - 1.2, t.z]}>
            <mesh>
              <boxGeometry args={[t.w, t.h, 1.4]} />
              <meshStandardMaterial
                map={towerTextures[i]}
                emissiveMap={towerTextures[i]}
                emissive="#ffffff"
                emissiveIntensity={0.58}
                roughness={0.88}
              />
            </mesh>
            {/* Subtle glowing red/amber rooftop aviation beacon on tallest towers */}
            {t.h > 8.5 && (
              <mesh position={[0, t.h / 2 + 0.12, 0]}>
                <sphereGeometry args={[0.045, 10, 10]} />
                <meshBasicMaterial color="#ff5c3d" toneMapped={false} />
              </mesh>
            )}
          </group>
        ))}
      </group>

      {/* Room Walls surrounding the panoramic picture window (z = -1.75) */}
      <group position={[0, 0, -1.75]}>
        {/* Lower wall below windowsill */}
        <mesh position={[0, -0.95, 0]} receiveShadow>
          <boxGeometry args={[16, 2.4, 0.35]} />
          <meshStandardMaterial color="#160f0d" roughness={0.88} />
        </mesh>
        {/* Upper lintel wall above window */}
        <mesh position={[0, 4.9, 0]}>
          <boxGeometry args={[16, 2.4, 0.35]} />
          <meshStandardMaterial color="#160f0d" roughness={0.88} />
        </mesh>
        {/* Left & Right framing room walls */}
        <mesh position={[-5.75, 2.0, 0]} receiveShadow>
          <boxGeometry args={[4.6, 5.8, 0.35]} />
          <meshStandardMaterial color="#18100d" roughness={0.88} />
        </mesh>
        <mesh position={[5.75, 2.0, 0]} receiveShadow>
          <boxGeometry args={[4.6, 5.8, 0.35]} />
          <meshStandardMaterial color="#18100d" roughness={0.88} />
        </mesh>

        {/* Crisp walnut windowsill ledge */}
        <RoundedBox args={[7.25, 0.1, 0.56]} radius={0.02} smoothness={3} position={[0, 0.28, 0.12]}>
          <meshStandardMaterial map={walnutTex} roughness={0.55} />
        </RoundedBox>

        {/* Clean dark matte-steel architectural window frame & slim mullions */}
        {/* Top, Bottom, Left, Right frame */}
        <mesh position={[0, 3.72, 0.04]}>
          <boxGeometry args={[7.0, 0.08, 0.16]} />
          <meshStandardMaterial color="#12141a" roughness={0.45} metalness={0.55} />
        </mesh>
        <mesh position={[-3.46, 2.0, 0.04]}>
          <boxGeometry args={[0.08, 3.5, 0.16]} />
          <meshStandardMaterial color="#12141a" roughness={0.45} metalness={0.55} />
        </mesh>
        <mesh position={[3.46, 2.0, 0.04]}>
          <boxGeometry args={[0.08, 3.5, 0.16]} />
          <meshStandardMaterial color="#12141a" roughness={0.45} metalness={0.55} />
        </mesh>
        {/* Two slim vertical mullions dividing the city view cleanly */}
        {[-1.25, 1.25].map((mx, i) => (
          <mesh key={i} position={[mx, 2.0, 0.04]}>
            <boxGeometry args={[0.045, 3.44, 0.12]} />
            <meshStandardMaterial color="#12141a" roughness={0.45} metalness={0.55} />
          </mesh>
        ))}
      </group>

      {/* Side room walls for cozy Naked & Famous architectural enclosure */}
      <mesh position={[-7.6, 2.0, 1.5]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[8, 9]} />
        <meshStandardMaterial color="#140c0a" roughness={0.92} />
      </mesh>
      <mesh position={[7.6, 2.0, 1.5]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[8, 9]} />
        <meshStandardMaterial color="#140c0a" roughness={0.92} />
      </mesh>

      {/* Main Dark Walnut Desk (top surface cleanly at y = 0) */}
      <group position={[0, 0, 0]}>
        <RoundedBox
          args={[6.2, 0.16, 2.65]}
          radius={0.035}
          smoothness={4}
          position={[0, -0.08, 0.05]}
          receiveShadow
          castShadow
        >
          <meshStandardMaterial map={walnutTex} roughness={0.48} metalness={0.06} />
        </RoundedBox>

        {/* Sleek dark-steel desk legs */}
        {[
          [-2.85, -1.1, -1.0],
          [2.85, -1.1, -1.0],
          [-2.85, -1.1, 1.1],
          [2.85, -1.1, 1.1],
        ].map(([lx, ly, lz], i) => (
          <mesh key={i} position={[lx, ly, lz]}>
            <cylinderGeometry args={[0.045, 0.038, 2.05, 16]} />
            <meshStandardMaterial color="#181a20" roughness={0.4} metalness={0.75} />
          </mesh>
        ))}

        {/* Soft dark espresso leather desk mat */}
        <RoundedBox
          args={[3.35, 0.016, 1.48]}
          radius={0.008}
          smoothness={3}
          position={[-0.1, 0.008, 0.22]}
          receiveShadow
        >
          <meshStandardMaterial color="#19110e" roughness={0.86} metalness={0.04} />
        </RoundedBox>
      </group>

      {/* Iconic Warm Brass & Amber Dome Desk Lamp (back-left, clickable to dim/brighten) */}
      <group
        position={[-2.42, 0, -0.68]}
        rotation={[0, 0.42, 0]}
        onClick={(e) => {
          e.stopPropagation();
          setLampBright((prev) => !prev);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          document.body.style.cursor = "auto";
        }}
      >
        {/* Weighted brass base */}
        <mesh position={[0, 0.035, 0]} castShadow>
          <cylinderGeometry args={[0.24, 0.27, 0.07, 32]} />
          <meshStandardMaterial color="#c89448" roughness={0.28} metalness={0.86} />
        </mesh>
        {/* Brushed brass stem */}
        <mesh position={[0, 0.56, 0]} castShadow>
          <cylinderGeometry args={[0.024, 0.028, 1.05, 20]} />
          <meshStandardMaterial color="#d4a052" roughness={0.26} metalness={0.88} />
        </mesh>
        {/* Top brass finial */}
        <mesh position={[0, 1.15, 0]}>
          <sphereGeometry args={[0.042, 16, 16]} />
          <meshStandardMaterial color="#e0ae60" roughness={0.24} metalness={0.9} />
        </mesh>
        {/* Sculpted Naked & Famous marigold-bronze dome shade */}
        <mesh position={[0, 0.94, 0]} castShadow>
          <sphereGeometry args={[0.36, 36, 20, 0, Math.PI * 2, 0, Math.PI * 0.52]} />
          <meshStandardMaterial
            color="#d9721e"
            roughness={0.32}
            metalness={0.55}
            side={THREE.DoubleSide}
          />
        </mesh>
        {/* Glowing warm frosted bulb diffuser inside dome */}
        <mesh position={[0, 0.92, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.33, 32]} />
          <meshBasicMaterial
            color={lampBright ? "#ffe3b0" : "#b86b28"}
            toneMapped={false}
          />
        </mesh>
        {/* Warm golden lamp pool illuminating the walnut desk */}
        <pointLight
          position={[0.15, 0.82, 0.2]}
          color="#ffaa4c"
          intensity={lampBright ? 4.8 : 1.6}
          distance={7.5}
          decay={2}
          castShadow
        />
      </group>
    </group>
  );
}
