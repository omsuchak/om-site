"use client";

import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, RoundedBox } from "@react-three/drei";
import * as THREE from "three";

interface ParkedSegwayProps {
  onSelect: () => void;
  disabled?: boolean;
}

/**
 * Clean, tactile, Nintendo-charm 3D Segway parked on the waterfront promenade
 * right beneath the warm globe streetlamp.
 */
export function ParkedSegway({ onSelect, disabled }: ParkedSegwayProps) {
  const [hovered, setHovered] = useState(false);
  const groupRef = useRef<THREE.Group>(null);
  const ledRef = useRef<THREE.MeshBasicMaterial>(null);

  useFrame(({ clock }, delta) => {
    if (!groupRef.current) return;
    // Gentle hover lift & subtle life
    const targetY = hovered && !disabled ? 0.06 : 0.0;
    groupRef.current.position.y = THREE.MathUtils.lerp(
      groupRef.current.position.y,
      targetY,
      Math.min(1, delta * 8)
    );
    if (ledRef.current) {
      const pulse = 0.75 + 0.25 * Math.sin(clock.getElapsedTime() * 3.0);
      ledRef.current.color.setRGB(1.0 * pulse, 0.65 * pulse, 0.22 * pulse);
    }
  });

  return (
    <group
      position={[4.95, 0, 3.35]}
      rotation={[0, -0.58, 0]}
      scale={1.25}
      onPointerOver={(e) => {
        if (disabled) return;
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
        if (disabled) return;
        e.stopPropagation();
        onSelect();
      }}
    >
      <group ref={groupRef}>
        {/* Left & Right Wheels (thick clean rubber tires + brushed aluminum hubs) */}
        {[-0.36, 0.36].map((wx, idx) => (
          <group key={idx} position={[wx, 0.26, 0]}>
            {/* Tire */}
            <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
              <cylinderGeometry args={[0.26, 0.26, 0.13, 28]} />
              <meshStandardMaterial color="#181c24" roughness={0.85} metalness={0.08} />
            </mesh>
            {/* Outer aluminum rim */}
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.155, 0.155, 0.142, 24]} />
              <meshStandardMaterial
                color={hovered ? "#f5c47a" : "#c8d0dc"}
                roughness={0.28}
                metalness={0.82}
              />
            </mesh>
            {/* Hubcap center */}
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.055, 0.055, 0.152, 16]} />
              <meshStandardMaterial color="#e68a2e" roughness={0.35} metalness={0.6} />
            </mesh>
            {/* Sculpted fender arch */}
            <mesh position={[0, 0.15, 0]} rotation={[0, Math.PI / 2, 0]}>
              <torusGeometry args={[0.27, 0.032, 12, 24, Math.PI]} />
              <meshStandardMaterial color="#273042" roughness={0.4} metalness={0.5} />
            </mesh>
          </group>
        ))}

        {/* Base chassis & foot platform */}
        <RoundedBox args={[0.56, 0.12, 0.44]} radius={0.04} smoothness={4} position={[0, 0.22, 0]} castShadow>
          <meshStandardMaterial color="#232b3b" roughness={0.45} metalness={0.45} />
        </RoundedBox>

        {/* Foot grip mats */}
        {[-0.14, 0.14].map((fx, i) => (
          <RoundedBox key={i} args={[0.18, 0.025, 0.34]} radius={0.01} smoothness={2} position={[fx, 0.29, 0.02]}>
            <meshStandardMaterial color="#12161e" roughness={0.92} />
          </RoundedBox>
        ))}

        {/* Front amber bumper strip */}
        <RoundedBox args={[0.48, 0.045, 0.06]} radius={0.02} smoothness={3} position={[0, 0.22, 0.22]}>
          <meshStandardMaterial
            color="#f48a1d"
            emissive="#f48a1d"
            emissiveIntensity={hovered ? 1.4 : 0.45}
            roughness={0.35}
          />
        </RoundedBox>

        {/* Lean-steer central brushed-chrome column */}
        <mesh position={[0, 0.78, 0.1]} rotation={[-0.08, 0, 0]} castShadow>
          <cylinderGeometry args={[0.032, 0.042, 1.08, 20]} />
          <meshStandardMaterial color="#d4dbe6" roughness={0.22} metalness={0.88} />
        </mesh>

        {/* Upper dashboard console pod */}
        <RoundedBox
          args={[0.24, 0.09, 0.11]}
          radius={0.03}
          smoothness={4}
          position={[0, 1.32, 0.06]}
          rotation={[0.3, 0, 0]}
        >
          <meshStandardMaterial color="#1d2432" roughness={0.4} metalness={0.5} />
        </RoundedBox>

        {/* Glowing tiny amber status LED on dashboard */}
        <mesh position={[0, 1.35, 0.11]}>
          <sphereGeometry args={[0.024, 12, 12]} />
          <meshBasicMaterial ref={ledRef} color="#ffaa3d" toneMapped={false} />
        </mesh>

        {/* Ergonomic handlebar crossbar */}
        <mesh position={[0, 1.31, 0.06]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.022, 0.022, 0.62, 16]} />
          <meshStandardMaterial color="#c9d1de" roughness={0.25} metalness={0.85} />
        </mesh>

        {/* Matte rubber handlebar grips */}
        {[-0.27, 0.27].map((gx, i) => (
          <mesh key={i} position={[gx, 1.31, 0.06]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.03, 0.03, 0.15, 16]} />
            <meshStandardMaterial color="#161a22" roughness={0.85} />
          </mesh>
        ))}

        {/* Soft warm selection ring on the stone ground when hovered */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, 0]}>
          <ringGeometry args={[0.48, 0.56, 36]} />
          <meshBasicMaterial
            color="#ffaa44"
            transparent
            opacity={hovered && !disabled ? 0.7 : 0.18}
            depthWrite={false}
          />
        </mesh>
      </group>

      {/* Hover tooltip */}
      {hovered && !disabled && (
        <Html position={[0, 1.78, 0]} center distanceFactor={11} style={{ pointerEvents: "none" }}>
          <div className="whitespace-nowrap rounded-full border border-amber-300/40 bg-[#120b08]/90 px-3.5 py-1.5 shadow-2xl backdrop-blur-md">
            <div className="flex items-center gap-2 text-[11px] tracking-wide">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
              <span className="font-medium text-amber-50">Parked Segway</span>
              <span className="text-amber-200/60">· Watch video</span>
            </div>
          </div>
        </Html>
      )}
    </group>
  );
}
