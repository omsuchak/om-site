"use client";

import { useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { ROOMS, RoomId, RoomMeta } from "@/content/site";
import { createFacadeTexture, createPromenadeTexture } from "./proceduralTextures";

interface BuildingWindowProps {
  room: RoomMeta;
  isActive: boolean;
  onSelect: (id: RoomId) => void;
}

function BuildingWindow({ room, isActive, onSelect }: BuildingWindowProps) {
  const [hovered, setHovered] = useState(false);
  const glowMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const lightRef = useRef<THREE.PointLight>(null);

  useFrame((_, delta) => {
    const targetEmissive = hovered || isActive ? 2.15 : 1.35;
    if (glowMatRef.current) {
      glowMatRef.current.emissiveIntensity = THREE.MathUtils.lerp(
        glowMatRef.current.emissiveIntensity,
        targetEmissive,
        Math.min(1, delta * 7)
      );
    }
    if (lightRef.current) {
      const targetLight = hovered || isActive ? 2.6 : 1.25;
      lightRef.current.intensity = THREE.MathUtils.lerp(
        lightRef.current.intensity,
        targetLight,
        Math.min(1, delta * 7)
      );
    }
  });

  const [x, y, z] = room.windowPos;

  return (
    <group
      position={[x, y, z]}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={(e) => {
        e.stopPropagation();
        setHovered(false);
        document.body.style.cursor = "auto";
      }}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(room.id);
      }}
    >
      {/* Crisp outer stone frame */}
      <RoundedBox args={[2.16, 1.78, 0.24]} radius={0.04} smoothness={4} position={[0, 0, -0.02]}>
        <meshStandardMaterial color="#232c3d" roughness={0.78} metalness={0.08} />
      </RoundedBox>

      {/* Recessed warm Naked & Famous glowing interior */}
      <mesh position={[0, 0, 0.04]}>
        <planeGeometry args={[1.88, 1.48]} />
        <meshStandardMaterial
          ref={glowMatRef}
          color={room.windowColor}
          emissive={room.windowColor}
          emissiveIntensity={1.35}
          roughness={0.35}
          toneMapped={false}
        />
      </mesh>

      {/* Signature circular ceiling light motif glowing inside the top of the room */}
      <mesh position={[0, 0.42, 0.055]}>
        <circleGeometry args={[0.24, 32]} />
        <meshBasicMaterial color="#fff3d6" toneMapped={false} />
      </mesh>

      {/* Clean minimalist interior silhouette props unique to each room */}
      <group position={[0, -0.34, 0.06]}>
        {room.category === "essays" && (
          <>
            {/* Reading Lounge: velvet sofa & warm table lamp silhouette */}
            <mesh position={[-0.36, -0.14, 0]}>
              <boxGeometry args={[0.85, 0.34, 0.02]} />
              <meshBasicMaterial color="#4a1e0e" />
            </mesh>
            <mesh position={[0.42, -0.05, 0]}>
              <boxGeometry args={[0.06, 0.5, 0.02]} />
              <meshBasicMaterial color="#3c180c" />
            </mesh>
            <mesh position={[0.42, 0.22, 0]}>
              <coneGeometry args={[0.18, 0.16, 16]} />
              <meshBasicMaterial color="#3c180c" />
            </mesh>
          </>
        )}
        {room.category === "about" && (
          <>
            {/* The Bar: bottle shelves & coupe glass silhouette */}
            <mesh position={[0, -0.2, 0]}>
              <boxGeometry args={[1.35, 0.22, 0.02]} />
              <meshBasicMaterial color="#461d0e" />
            </mesh>
            {[-0.45, -0.28, -0.12, 0.14, 0.32].map((bx, i) => (
              <mesh key={i} position={[bx, 0.02 + (i % 2) * 0.04, 0]}>
                <boxGeometry args={[0.07, 0.22 + (i % 2) * 0.06, 0.02]} />
                <meshBasicMaterial color="#5c2511" />
              </mesh>
            ))}
          </>
        )}
        {room.category === "project" && (
          <>
            {/* Project Studio: sleek desk + sculptural object */}
            <mesh position={[0, -0.22, 0]}>
              <boxGeometry args={[1.25, 0.18, 0.02]} />
              <meshBasicMaterial color="#471d0e" />
            </mesh>
            <mesh position={[-0.28, 0.02, 0]}>
              <boxGeometry args={[0.44, 0.28, 0.02]} />
              <meshBasicMaterial color="#562311" />
            </mesh>
            <mesh position={[0.36, 0.02, 0]}>
              <circleGeometry args={[0.13, 24]} />
              <meshBasicMaterial color="#5c2612" />
            </mesh>
          </>
        )}
      </group>

      {/* Crisp dark-bronze mullions */}
      <mesh position={[0, 0, 0.095]}>
        <boxGeometry args={[0.045, 1.5, 0.04]} />
        <meshStandardMaterial color="#181c24" roughness={0.5} metalness={0.4} />
      </mesh>
      <mesh position={[0, 0.12, 0.095]}>
        <boxGeometry args={[1.9, 0.045, 0.04]} />
        <meshStandardMaterial color="#181c24" roughness={0.5} metalness={0.4} />
      </mesh>

      {/* Brushed brass windowsill */}
      <RoundedBox args={[2.28, 0.11, 0.34]} radius={0.025} smoothness={4} position={[0, -0.88, 0.06]}>
        <meshStandardMaterial
          color={hovered ? "#e5b263" : "#9c7a47"}
          roughness={0.35}
          metalness={0.75}
        />
      </RoundedBox>

      {/* Subtle warm point light spilling onto the facade */}
      <pointLight
        ref={lightRef}
        position={[0, 0, 0.75]}
        color="#ff9b3d"
        intensity={1.25}
        distance={4.8}
        decay={2}
      />

      {/* Minimal editorial hover label */}
      {hovered && !isActive && (
        <Html position={[0, 1.18, 0.2]} center distanceFactor={13} style={{ pointerEvents: "none" }}>
          <div className="whitespace-nowrap rounded-full border border-amber-300/35 bg-[#120b08]/90 px-3.5 py-1.5 shadow-2xl backdrop-blur-md">
            <div className="flex items-center gap-2 text-[11px] tracking-wide">
              <span className="font-mono text-amber-400/90">{room.roomNumber}</span>
              <span className="h-2.5 w-px bg-amber-200/20" />
              <span className="font-medium text-amber-50">{room.title}</span>
              <span className="text-amber-200/55">· {room.subtitle}</span>
            </div>
          </div>
        </Html>
      )}
    </group>
  );
}

interface WaterfrontBuildingProps {
  activeRoom: RoomId | null;
  onSelectRoom: (id: RoomId) => void;
}

export function WaterfrontBuilding({ activeRoom, onSelectRoom }: WaterfrontBuildingProps) {
  const facadeTex = useMemo(() => createFacadeTexture(), []);
  const promenadeTex = useMemo(() => createPromenadeTexture(), []);

  return (
    <group>
      {/* Main 3-story architectural building */}
      <group position={[0, 0, 0]}>
        {/* Primary facade mass */}
        <RoundedBox args={[8.6, 8.8, 3.1]} radius={0.08} smoothness={4} position={[0, 4.4, 0]} castShadow receiveShadow>
          <meshStandardMaterial
            map={facadeTex}
            roughness={0.84}
            metalness={0.06}
          />
        </RoundedBox>

        {/* Ground-level limestone plinth */}
        <RoundedBox args={[8.84, 1.15, 3.28]} radius={0.05} smoothness={4} position={[0, 0.575, 0]} receiveShadow>
          <meshStandardMaterial color="#1a2130" roughness={0.88} metalness={0.05} />
        </RoundedBox>

        {/* Clean architectural horizontal stringcourses between floors */}
        {[1.18, 3.58, 5.98, 8.38].map((y, i) => (
          <RoundedBox
            key={i}
            args={[8.88, 0.14, 3.34]}
            radius={0.03}
            smoothness={4}
            position={[0, y, 0.02]}
          >
            <meshStandardMaterial color="#273144" roughness={0.72} metalness={0.12} />
          </RoundedBox>
        ))}

        {/* Rooftop parapet & crisp cornice cap */}
        <RoundedBox args={[9.08, 0.28, 3.52]} radius={0.04} smoothness={4} position={[0, 8.85, 0.03]}>
          <meshStandardMaterial color="#2b364a" roughness={0.7} metalness={0.14} />
        </RoundedBox>
        {/* Minimalist rooftop greenhouse/skylight glow */}
        <RoundedBox args={[2.6, 0.42, 1.3]} radius={0.04} smoothness={4} position={[0, 9.15, -0.2]}>
          <meshStandardMaterial color="#182030" roughness={0.65} metalness={0.2} />
        </RoundedBox>

        {/* Ground-floor warm arched entrance doorway (center) */}
        <group position={[0, 0.85, 1.56]}>
          <RoundedBox args={[1.38, 1.66, 0.24]} radius={0.05} smoothness={4} position={[0, 0, -0.02]}>
            <meshStandardMaterial color="#242e40" roughness={0.75} />
          </RoundedBox>
          {/* Warm wooden door */}
          <mesh position={[0, -0.04, 0.05]}>
            <boxGeometry args={[1.08, 1.46, 0.08]} />
            <meshStandardMaterial color="#3b1d12" roughness={0.6} metalness={0.1} />
          </mesh>
          {/* Brass transom light above door */}
          <mesh position={[0, 0.56, 0.1]}>
            <planeGeometry args={[0.9, 0.22]} />
            <meshBasicMaterial color="#ffb869" toneMapped={false} />
          </mesh>
          {/* Subtle brass door handle */}
          <mesh position={[0.34, -0.08, 0.12]}>
            <sphereGeometry args={[0.045, 16, 16]} />
            <meshStandardMaterial color="#e0b063" roughness={0.28} metalness={0.85} />
          </mesh>
          {/* Crisp minimal canopy over entry */}
          <RoundedBox args={[1.7, 0.09, 0.62]} radius={0.02} smoothness={3} position={[0, 0.88, 0.28]}>
            <meshStandardMaterial color="#171d29" roughness={0.5} metalness={0.45} />
          </RoundedBox>
        </group>

        {/* Six interactive glowing windows */}
        {ROOMS.map((room) => (
          <BuildingWindow
            key={room.id}
            room={room}
            isActive={activeRoom === room.id}
            onSelect={onSelectRoom}
          />
        ))}
      </group>

      {/* Quiet neighboring flank buildings (subtle depth, keeping Perfect Days symmetry) */}
      <group position={[-7.6, 3.2, -1.2]}>
        <RoundedBox args={[5.2, 6.4, 2.8]} radius={0.06} smoothness={3}>
          <meshStandardMaterial color="#111724" roughness={0.9} />
        </RoundedBox>
        {/* One quiet dim window */}
        <mesh position={[0.4, 0.8, 1.41]}>
          <planeGeometry args={[1.1, 1.0]} />
          <meshBasicMaterial color="#b0703a" transparent opacity={0.35} />
        </mesh>
      </group>

      <group position={[7.8, 3.6, -1.4]}>
        <RoundedBox args={[5.6, 7.2, 2.8]} radius={0.06} smoothness={3}>
          <meshStandardMaterial color="#101622" roughness={0.9} />
        </RoundedBox>
        <mesh position={[-0.6, 1.1, 1.41]}>
          <planeGeometry args={[1.1, 1.0]} />
          <meshBasicMaterial color="#a86d3c" transparent opacity={0.28} />
        </mesh>
      </group>

      {/* Waterfront Stone Promenade & Quay Wall */}
      <group position={[0, 0, 0]}>
        {/* Main granite promenade deck */}
        <RoundedBox args={[28, 0.65, 4.6]} radius={0.05} smoothness={4} position={[0, -0.32, 2.15]} receiveShadow>
          <meshStandardMaterial map={promenadeTex} roughness={0.82} metalness={0.06} />
        </RoundedBox>

        {/* Crisp stone quay coping edge */}
        <RoundedBox args={[28, 0.14, 0.34]} radius={0.03} smoothness={4} position={[0, 0.04, 4.35]}>
          <meshStandardMaterial color="#2a3345" roughness={0.76} metalness={0.08} />
        </RoundedBox>

        {/* Minimalist waterfront iron railing posts + top rail */}
        <mesh position={[0, 0.68, 4.32]}>
          <boxGeometry args={[26, 0.045, 0.045]} />
          <meshStandardMaterial color="#1c2330" roughness={0.45} metalness={0.65} />
        </mesh>
        <mesh position={[0, 0.38, 4.32]}>
          <boxGeometry args={[26, 0.025, 0.025]} />
          <meshStandardMaterial color="#1c2330" roughness={0.5} metalness={0.6} />
        </mesh>
        {Array.from({ length: 15 }).map((_, i) => {
          const px = -11.2 + i * 1.6;
          return (
            <mesh key={i} position={[px, 0.36, 4.32]}>
              <cylinderGeometry args={[0.024, 0.028, 0.68, 12]} />
              <meshStandardMaterial color="#1c2330" roughness={0.45} metalness={0.65} />
            </mesh>
          );
        })}

        {/* Quiet minimalist wooden bench on the left promenade (Perfect Days stillness) */}
        <group position={[-4.6, 0, 3.15]}>
          <RoundedBox args={[1.65, 0.08, 0.48]} radius={0.02} smoothness={3} position={[0, 0.36, 0]}>
            <meshStandardMaterial color="#4f3322" roughness={0.72} />
          </RoundedBox>
          <RoundedBox args={[1.65, 0.32, 0.07]} radius={0.02} smoothness={3} position={[0, 0.62, -0.22]}>
            <meshStandardMaterial color="#4f3322" roughness={0.72} />
          </RoundedBox>
          {[-0.68, 0.68].map((bx, i) => (
            <mesh key={i} position={[bx, 0.18, 0]}>
              <boxGeometry args={[0.07, 0.36, 0.42]} />
              <meshStandardMaterial color="#1c222e" roughness={0.5} metalness={0.6} />
            </mesh>
          ))}
        </group>

        {/* Iconic warm globe streetlamp on the right promenade illuminating the Segway */}
        <group position={[4.75, 0, 3.25]}>
          <mesh position={[0, 0.15, 0]}>
            <cylinderGeometry args={[0.1, 0.14, 0.3, 16]} />
            <meshStandardMaterial color="#1b2230" roughness={0.45} metalness={0.65} />
          </mesh>
          <mesh position={[0, 1.55, 0]}>
            <cylinderGeometry args={[0.045, 0.065, 2.8, 16]} />
            <meshStandardMaterial color="#1b2230" roughness={0.45} metalness={0.65} />
          </mesh>
          {/* Warm frosted glass globe */}
          <mesh position={[0, 3.05, 0]}>
            <sphereGeometry args={[0.24, 28, 28]} />
            <meshBasicMaterial color="#ffe4b5" toneMapped={false} />
          </mesh>
          <pointLight
            position={[0, 2.85, 0.1]}
            color="#ffb45c"
            intensity={4.2}
            distance={8.5}
            decay={2}
          />
        </group>
      </group>
    </group>
  );
}
