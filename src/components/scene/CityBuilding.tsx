"use client";

import { useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { ROOMS, RoomId, RoomMeta } from "@/content/site";
import { createFacadeTexture, createSidewalkTexture } from "./proceduralTextures";

interface InteractiveRoomWindowProps {
  room: RoomMeta;
  isActive: boolean;
  onSelect: (id: RoomId) => void;
}

/**
 * A true 3D recessed architectural window with a Naked & Famous inspired
 * miniature 3D room interior, glowing circular ceiling light, brass sill,
 * and delicate Juliet balcony ironwork.
 */
function InteractiveRoomWindow({ room, isActive, onSelect }: InteractiveRoomWindowProps) {
  const [hovered, setHovered] = useState(false);
  const backWallRef = useRef<THREE.MeshStandardMaterial>(null);
  const lightRef = useRef<THREE.PointLight>(null);

  useFrame((_, delta) => {
    const t = Math.min(1, delta * 7);
    if (backWallRef.current) {
      backWallRef.current.emissiveIntensity = THREE.MathUtils.lerp(
        backWallRef.current.emissiveIntensity,
        hovered || isActive ? 1.55 : 0.92,
        t
      );
    }
    if (lightRef.current) {
      lightRef.current.intensity = THREE.MathUtils.lerp(
        lightRef.current.intensity,
        hovered || isActive ? 3.8 : 2.1,
        t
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
      {/* Architectural stone lintel & deep beveled surround */}
      <RoundedBox args={[2.76, 0.2, 0.36]} radius={0.03} smoothness={4} position={[0, 1.06, 0.06]}>
        <meshStandardMaterial color="#1f2431" roughness={0.72} metalness={0.12} />
      </RoundedBox>
      {/* Left & Right stone jambs */}
      {[-1.26, 1.26].map((jx, i) => (
        <RoundedBox key={i} args={[0.18, 2.02, 0.28]} radius={0.025} smoothness={3} position={[jx, 0, 0.03]}>
          <meshStandardMaterial color="#1b202c" roughness={0.76} metalness={0.1} />
        </RoundedBox>
      ))}

      {/* True 3D recessed room enclosure behind the window plane */}
      <group position={[0, 0, -0.02]}>
        {/* Back wall glowing with warm marigold/amber Naked & Famous wash */}
        <mesh position={[0, 0, -0.78]}>
          <planeGeometry args={[2.38, 1.88]} />
          <meshStandardMaterial
            ref={backWallRef}
            color="#d9721e"
            emissive={room.windowColor}
            emissiveIntensity={0.92}
            roughness={0.65}
            toneMapped={false}
          />
        </mesh>
        {/* Warm timber floor */}
        <mesh position={[0, -0.92, -0.38]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[2.38, 0.84]} />
          <meshStandardMaterial color="#3b1a0c" emissive="#5c240c" emissiveIntensity={0.4} roughness={0.55} />
        </mesh>
        {/* Warm ceiling with Naked & Famous circular glowing light recess */}
        <mesh position={[0, 0.92, -0.38]} rotation={[Math.PI / 2, 0, 0]}>
          <planeGeometry args={[2.38, 0.84]} />
          <meshStandardMaterial color="#5c2910" emissive="#c45f16" emissiveIntensity={0.55} roughness={0.7} />
        </mesh>
        {/* Circular glowing ceiling fixture */}
        <mesh position={[0, 0.88, -0.38]} rotation={[Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.3, 28]} />
          <meshBasicMaterial color="#fff3d6" toneMapped={false} />
        </mesh>
        {/* Left & Right side interior walls */}
        <mesh position={[-1.18, 0, -0.38]} rotation={[0, Math.PI / 2, 0]}>
          <planeGeometry args={[0.84, 1.88]} />
          <meshStandardMaterial color="#58230e" emissive="#9e4312" emissiveIntensity={0.45} roughness={0.75} />
        </mesh>
        <mesh position={[1.18, 0, -0.38]} rotation={[0, -Math.PI / 2, 0]}>
          <planeGeometry args={[0.84, 1.88]} />
          <meshStandardMaterial color="#58230e" emissive="#9e4312" emissiveIntensity={0.45} roughness={0.75} />
        </mesh>

        {/* Real 3D miniature room furniture inside each room */}
        {room.category === "essays" && (
          <group position={[0, -0.9, -0.45]}>
            {/* Rust-velvet banquette lounge sofa */}
            <RoundedBox args={[1.18, 0.34, 0.42]} radius={0.06} smoothness={3} position={[-0.28, 0.19, -0.05]}>
              <meshStandardMaterial color="#591c12" roughness={0.85} />
            </RoundedBox>
            <RoundedBox args={[1.18, 0.34, 0.12]} radius={0.05} smoothness={3} position={[-0.28, 0.42, -0.22]}>
              <meshStandardMaterial color="#6b2316" roughness={0.85} />
            </RoundedBox>
            {/* Round chrome side table */}
            <mesh position={[0.56, 0.24, 0.04]}>
              <cylinderGeometry args={[0.22, 0.22, 0.035, 24]} />
              <meshStandardMaterial color="#d8dde6" roughness={0.2} metalness={0.9} />
            </mesh>
            <mesh position={[0.56, 0.12, 0.04]}>
              <cylinderGeometry args={[0.025, 0.04, 0.24, 12]} />
              <meshStandardMaterial color="#c4cbd6" roughness={0.25} metalness={0.88} />
            </mesh>
            {/* Glowing globe floor lamp */}
            <mesh position={[0.82, 0.56, -0.14]}>
              <cylinderGeometry args={[0.018, 0.025, 1.12, 12]} />
              <meshStandardMaterial color="#d1a054" roughness={0.3} metalness={0.85} />
            </mesh>
            <mesh position={[0.82, 1.14, -0.14]}>
              <sphereGeometry args={[0.13, 20, 20]} />
              <meshBasicMaterial color="#fff1cf" toneMapped={false} />
            </mesh>
          </group>
        )}

        {room.category === "about" && (
          <group position={[0, -0.9, -0.45]}>
            {/* Dark timber bar counter with brass rail */}
            <RoundedBox args={[1.82, 0.52, 0.32]} radius={0.03} smoothness={3} position={[0, 0.26, 0.06]}>
              <meshStandardMaterial color="#34150a" roughness={0.55} />
            </RoundedBox>
            <mesh position={[0, 0.53, 0.06]}>
              <boxGeometry args={[1.88, 0.04, 0.38]} />
              <meshStandardMaterial color="#d8a254" roughness={0.3} metalness={0.75} />
            </mesh>
            {/* Back-bar bottle silhouettes */}
            {[-0.65, -0.46, -0.26, -0.05, 0.15, 0.36, 0.56].map((bx, i) => (
              <mesh key={i} position={[bx, 0.72 + (i % 2) * 0.04, -0.22]}>
                <cylinderGeometry args={[0.035, 0.04, 0.26 + (i % 3) * 0.04, 12]} />
                <meshStandardMaterial color="#2a1108" roughness={0.25} metalness={0.3} />
              </mesh>
            ))}
            {/* Twin hanging warm brass bar pendants */}
            {[-0.45, 0.45].map((px, i) => (
              <group key={i} position={[px, 1.48, 0.02]}>
                <mesh position={[0, 0.18, 0]}>
                  <cylinderGeometry args={[0.01, 0.01, 0.36, 8]} />
                  <meshStandardMaterial color="#d8a254" metalness={0.85} roughness={0.3} />
                </mesh>
                <mesh>
                  <sphereGeometry args={[0.1, 18, 18]} />
                  <meshBasicMaterial color="#ffecc4" toneMapped={false} />
                </mesh>
              </group>
            ))}
          </group>
        )}

        {room.category === "project" && (
          <group position={[0, -0.9, -0.45]}>
            {/* Architect's studio desk */}
            <RoundedBox args={[1.55, 0.06, 0.42]} radius={0.015} smoothness={2} position={[0, 0.48, -0.02]}>
              <meshStandardMaterial color="#3c1a0c" roughness={0.5} />
            </RoundedBox>
            {[-0.68, 0.68].map((lx, i) => (
              <mesh key={i} position={[lx, 0.24, -0.02]}>
                <boxGeometry args={[0.05, 0.48, 0.36]} />
                <meshStandardMaterial color="#1d181a" roughness={0.4} metalness={0.6} />
              </mesh>
            ))}
            {/* Sleek display / canvas frame on desk */}
            <RoundedBox args={[0.56, 0.36, 0.04]} radius={0.02} smoothness={3} position={[-0.22, 0.76, -0.06]}>
              <meshStandardMaterial color="#191b22" roughness={0.3} metalness={0.6} />
            </RoundedBox>
            <mesh position={[-0.22, 0.76, -0.035]}>
              <planeGeometry args={[0.5, 0.3]} />
              <meshBasicMaterial color="#ffd99c" toneMapped={false} />
            </mesh>
            {/* Warm brass desk dome lamp */}
            <mesh position={[0.45, 0.66, -0.02]}>
              <cylinderGeometry args={[0.018, 0.024, 0.32, 12]} />
              <meshStandardMaterial color="#dca552" roughness={0.28} metalness={0.85} />
            </mesh>
            <mesh position={[0.45, 0.84, -0.02]}>
              <sphereGeometry args={[0.13, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
              <meshStandardMaterial color="#e0aa58" roughness={0.28} metalness={0.82} />
            </mesh>
          </group>
        )}
      </group>

      {/* Crisp slim dark-bronze architectural window mullions */}
      <mesh position={[0, 0, 0.08]}>
        <boxGeometry args={[0.045, 1.92, 0.05]} />
        <meshStandardMaterial color="#12151d" roughness={0.4} metalness={0.6} />
      </mesh>
      <mesh position={[0, 0.34, 0.08]}>
        <boxGeometry args={[2.38, 0.045, 0.05]} />
        <meshStandardMaterial color="#12151d" roughness={0.4} metalness={0.6} />
      </mesh>

      {/* Subtle architectural glass reflection plane */}
      <mesh position={[0, 0, 0.065]}>
        <planeGeometry args={[2.36, 1.88]} />
        <meshPhysicalMaterial
          color="#ffe3b8"
          transparent
          opacity={0.08}
          roughness={0.08}
          metalness={0.1}
          reflectivity={0.9}
        />
      </mesh>

      {/* Brushed brass windowsill + delicate Juliet balcony rail */}
      <RoundedBox args={[2.68, 0.12, 0.38]} radius={0.025} smoothness={4} position={[0, -0.98, 0.12]}>
        <meshStandardMaterial
          color={hovered ? "#f0be6e" : "#9c7a47"}
          roughness={0.32}
          metalness={0.78}
        />
      </RoundedBox>
      {/* Juliet balcony top bar & slim vertical pickets */}
      <mesh position={[0, -0.56, 0.28]}>
        <boxGeometry args={[2.56, 0.032, 0.032]} />
        <meshStandardMaterial color="#171b24" roughness={0.4} metalness={0.72} />
      </mesh>
      {[-1.15, -0.76, -0.38, 0, 0.38, 0.76, 1.15].map((bx, i) => (
        <mesh key={i} position={[bx, -0.77, 0.28]}>
          <cylinderGeometry args={[0.014, 0.014, 0.42, 8]} />
          <meshStandardMaterial color="#171b24" roughness={0.4} metalness={0.72} />
        </mesh>
      ))}

      {/* Warm interior room light spilling subtly onto the stone facade */}
      <pointLight
        ref={lightRef}
        position={[0, 0.1, 0.65]}
        color="#ff9b3d"
        intensity={2.1}
        distance={6.2}
        decay={2}
      />

      {/* Minimal hover pill */}
      {hovered && !isActive && (
        <Html position={[0, 1.38, 0.22]} center distanceFactor={15} style={{ pointerEvents: "none" }}>
          <div className="whitespace-nowrap rounded-full border border-amber-300/35 bg-[#120b08]/92 px-3.5 py-1.5 shadow-2xl backdrop-blur-md">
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

/**
 * Quiet, architectural non-interactive window (dark glass with subtle interior
 * depth or dim curtain) so the grand building feels authentic and monumental.
 */
function AmbientWindow({
  position,
  width = 2.1,
  height = 1.88,
  dimGlow = false,
}: {
  position: [number, number, number];
  width?: number;
  height?: number;
  dimGlow?: boolean;
}) {
  return (
    <group position={position}>
      <RoundedBox args={[width + 0.28, 0.16, 0.26]} radius={0.025} smoothness={3} position={[0, height / 2 + 0.08, 0.02]}>
        <meshStandardMaterial color="#1d222e" roughness={0.75} metalness={0.1} />
      </RoundedBox>
      <RoundedBox args={[width + 0.22, 0.1, 0.28]} radius={0.02} smoothness={3} position={[0, -height / 2 - 0.05, 0.04]}>
        <meshStandardMaterial color="#1e2330" roughness={0.72} metalness={0.15} />
      </RoundedBox>
      {/* Recessed dark architectural glass */}
      <mesh position={[0, 0, -0.04]}>
        <planeGeometry args={[width, height]} />
        <meshStandardMaterial
          color={dimGlow ? "#2a1b12" : "#0b0f1a"}
          emissive={dimGlow ? "#7a4116" : "#0c1324"}
          emissiveIntensity={dimGlow ? 0.32 : 0.15}
          roughness={0.18}
          metalness={0.65}
        />
      </mesh>
      {/* Crisp mullion cross */}
      <mesh position={[0, 0, 0.01]}>
        <boxGeometry args={[0.04, height, 0.04]} />
        <meshStandardMaterial color="#131722" roughness={0.45} metalness={0.55} />
      </mesh>
      <mesh position={[0, 0.28, 0.01]}>
        <boxGeometry args={[width, 0.04, 0.04]} />
        <meshStandardMaterial color="#131722" roughness={0.45} metalness={0.55} />
      </mesh>
    </group>
  );
}

interface CityBuildingProps {
  activeRoom: RoomId | null;
  onSelectRoom: (id: RoomId) => void;
}

export function CityBuilding({ activeRoom, onSelectRoom }: CityBuildingProps) {
  const facadeTex = useMemo(() => createFacadeTexture(), []);
  const sidewalkTex = useMemo(() => createSidewalkTexture(), []);

  return (
    <group>
      {/* Grand 5-story modernist / art-deco nighttime city building */}
      <group position={[0, 0, 0]}>
        {/* Recessed dark structural core (behind the true 3D window room cavities) */}
        <RoundedBox
          args={[12.8, 13.8, 3.2]}
          radius={0.08}
          smoothness={4}
          position={[0, 6.9, -0.45]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial map={facadeTex} roughness={0.82} metalness={0.08} />
        </RoundedBox>

        {/* Ground-floor double-height dark granite base (recessed behind lobby) */}
        <RoundedBox args={[13.08, 2.95, 3.9]} radius={0.06} smoothness={4} position={[0, 1.475, 0.1]} receiveShadow>
          <meshStandardMaterial color="#121620" roughness={0.78} metalness={0.14} />
        </RoundedBox>

        {/* Solid facade stone piers framing the 3 bays (leaving open 3D cavities for every room window!) */}
        {[-5.85, -1.9, 1.9, 5.85].map((px, i) => (
          <RoundedBox
            key={i}
            args={[i === 0 || i === 3 ? 1.45 : 1.38, 10.9, 1.05]}
            radius={0.03}
            smoothness={3}
            position={[px, 8.4, 1.62]}
          >
            <meshStandardMaterial map={facadeTex} roughness={0.78} metalness={0.1} />
          </RoundedBox>
        ))}

        {/* Horizontal solid stone spandrel walls between window rows */}
        {[3.22, 5.92, 8.77, 11.62, 13.56].map((sy, i) => (
          <RoundedBox
            key={i}
            args={[12.86, i === 4 ? 0.65 : 0.92, 1.05]}
            radius={0.025}
            smoothness={3}
            position={[0, sy, 1.62]}
          >
            <meshStandardMaterial map={facadeTex} roughness={0.8} metalness={0.1} />
          </RoundedBox>
        ))}

        {/* Vertical fluted architectural pilasters protruding crisply on the front face */}
        {[-6.25, -1.9, 1.9, 6.25].map((px, i) => (
          <RoundedBox
            key={i}
            args={[0.42, 13.9, 0.28]}
            radius={0.04}
            smoothness={3}
            position={[px, 6.95, 2.12]}
          >
            <meshStandardMaterial color="#1b202d" roughness={0.72} metalness={0.14} />
          </RoundedBox>
        ))}

        {/* Horizontal stone belt courses & deep cornices */}
        {[2.98, 5.9, 8.75, 11.6].map((y, i) => (
          <RoundedBox
            key={i}
            args={[13.24, 0.18, 4.46]}
            radius={0.03}
            smoothness={4}
            position={[0, y, 0.06]}
          >
            <meshStandardMaterial color="#1f2534" roughness={0.68} metalness={0.16} />
          </RoundedBox>
        ))}

        {/* Stepped monumental art-deco roofline crown */}
        <RoundedBox args={[13.5, 0.36, 4.58]} radius={0.04} smoothness={4} position={[0, 13.92, 0.05]}>
          <meshStandardMaterial color="#232a3a" roughness={0.65} metalness={0.18} />
        </RoundedBox>
        <RoundedBox args={[10.4, 0.95, 3.4]} radius={0.06} smoothness={4} position={[0, 14.55, -0.1]}>
          <meshStandardMaterial color="#161b26" roughness={0.78} metalness={0.12} />
        </RoundedBox>
        <RoundedBox args={[6.4, 0.72, 2.4]} radius={0.05} smoothness={3} position={[0, 15.32, -0.25]}>
          <meshStandardMaterial color="#121622" roughness={0.8} metalness={0.14} />
        </RoundedBox>
        {/* Subtle warm architectural crown uplight bar */}
        <mesh position={[0, 14.12, 1.62]}>
          <boxGeometry args={[9.8, 0.045, 0.05]} />
          <meshBasicMaterial color="#ffb868" toneMapped={false} />
        </mesh>

        {/* Grand Ground-Floor Glass & Brass Lobby Entrance */}
        <group position={[0, 1.38, 2.12]}>
          {/* Outer bronze portal frame */}
          <RoundedBox args={[3.35, 2.74, 0.28]} radius={0.04} smoothness={4} position={[0, 0, -0.02]}>
            <meshStandardMaterial color="#1d2330" roughness={0.55} metalness={0.45} />
          </RoundedBox>
          {/* Warm amber marble vestibule glow */}
          <mesh position={[0, -0.04, 0.06]}>
            <planeGeometry args={[2.86, 2.42]} />
            <meshStandardMaterial
              color="#d6782a"
              emissive="#ff9c3e"
              emissiveIntensity={0.85}
              roughness={0.4}
              toneMapped={false}
            />
          </mesh>
          {/* Brass double-door frame mullions */}
          {[-0.95, 0, 0.95].map((dx, i) => (
            <mesh key={i} position={[dx, -0.04, 0.1]}>
              <boxGeometry args={[0.06, 2.42, 0.05]} />
              <meshStandardMaterial color="#b08749" roughness={0.32} metalness={0.82} />
            </mesh>
          ))}
          <mesh position={[0, 0.62, 0.1]}>
            <boxGeometry args={[2.9, 0.06, 0.05]} />
            <meshStandardMaterial color="#b08749" roughness={0.32} metalness={0.82} />
          </mesh>
          {/* Brass vertical door pull handles */}
          {[-0.14, 0.14].map((hx, i) => (
            <mesh key={i} position={[hx, -0.22, 0.16]}>
              <cylinderGeometry args={[0.018, 0.018, 0.56, 12]} />
              <meshStandardMaterial color="#e8ba6b" roughness={0.22} metalness={0.9} />
            </mesh>
          ))}
          {/* Sleek cantilevered marquee canopy */}
          <RoundedBox args={[3.9, 0.18, 1.15]} radius={0.03} smoothness={4} position={[0, 1.44, 0.54]}>
            <meshStandardMaterial color="#151a24" roughness={0.45} metalness={0.62} />
          </RoundedBox>
          {/* Brass trim strip along canopy edge */}
          <mesh position={[0, 1.44, 1.12]}>
            <boxGeometry args={[3.92, 0.04, 0.03]} />
            <meshStandardMaterial color="#d4a153" roughness={0.28} metalness={0.86} />
          </mesh>
          {/* Warm lobby downlight */}
          <pointLight position={[0, 1.1, 0.9]} color="#ffb35c" intensity={3.2} distance={7.5} decay={2} />
        </group>

        {/* Ground-floor flanking architectural windows (dark & quiet) */}
        <AmbientWindow position={[-3.8, 1.48, 2.15]} width={2.4} height={1.95} dimGlow />
        <AmbientWindow position={[3.8, 1.48, 2.15]} width={2.4} height={1.95} />

        {/* Center bay architectural windows on Floors 2–4 (balanced negative space) */}
        <AmbientWindow position={[0, 4.5, 2.08]} width={2.2} height={1.88} />
        <AmbientWindow position={[0, 7.35, 2.08]} width={2.2} height={1.88} dimGlow />
        <AmbientWindow position={[0, 10.2, 2.08]} width={2.2} height={1.88} />

        {/* Floor 5 quiet attic/studio windows */}
        <AmbientWindow position={[-3.8, 12.68, 2.08]} width={2.2} height={1.25} />
        <AmbientWindow position={[0, 12.68, 2.08]} width={2.2} height={1.25} dimGlow />
        <AmbientWindow position={[3.8, 12.68, 2.08]} width={2.2} height={1.25} />

        {/* Six Interactive Glowing 3D Room Windows */}
        {ROOMS.map((room) => (
          <InteractiveRoomWindow
            key={room.id}
            room={room}
            isActive={activeRoom === room.id}
            onSelect={onSelectRoom}
          />
        ))}
      </group>

      {/* Neighboring dark metropolitan buildings (tight urban streetwall) */}
      <group position={[-10.4, 5.2, -1.3]}>
        <RoundedBox args={[7.4, 10.4, 3.8]} radius={0.06} smoothness={3}>
          <meshStandardMaterial color="#0c0f18" roughness={0.9} metalness={0.08} />
        </RoundedBox>
        <AmbientWindow position={[1.1, 1.2, 1.92]} width={1.6} height={1.4} dimGlow />
        <AmbientWindow position={[-1.4, -0.8, 1.92]} width={1.6} height={1.4} />
      </group>

      <group position={[10.5, 5.8, -1.4]}>
        <RoundedBox args={[7.6, 11.6, 3.8]} radius={0.06} smoothness={3}>
          <meshStandardMaterial color="#0b0e17" roughness={0.9} metalness={0.08} />
        </RoundedBox>
        <AmbientWindow position={[-1.2, 1.6, 1.92]} width={1.6} height={1.4} />
        <AmbientWindow position={[1.3, -0.6, 1.92]} width={1.6} height={1.4} dimGlow />
      </group>

      {/* Clean Curbed Granite City Sidewalk */}
      <group position={[0, 0, 0]}>
        <RoundedBox
          args={[34, 0.38, 4.8]}
          radius={0.03}
          smoothness={4}
          position={[0, -0.19, 2.15]}
          receiveShadow
        >
          <meshStandardMaterial map={sidewalkTex} roughness={0.78} metalness={0.08} />
        </RoundedBox>

        {/* Crisp beveled granite curbstone along the street */}
        <RoundedBox args={[34, 0.16, 0.28]} radius={0.025} smoothness={3} position={[0, -0.06, 4.48]}>
          <meshStandardMaterial color="#1f2431" roughness={0.72} metalness={0.1} />
        </RoundedBox>

        {/* Two sleek architectural streetlamps framing the building */}
        {[-6.4, 6.4].map((lx, idx) => (
          <group key={idx} position={[lx, 0, 3.9]}>
            <mesh position={[0, 0.18, 0]}>
              <cylinderGeometry args={[0.1, 0.14, 0.36, 16]} />
              <meshStandardMaterial color="#141822" roughness={0.4} metalness={0.72} />
            </mesh>
            <mesh position={[0, 2.05, 0]}>
              <cylinderGeometry args={[0.045, 0.065, 3.6, 16]} />
              <meshStandardMaterial color="#141822" roughness={0.4} metalness={0.72} />
            </mesh>
            {/* Warm frosted globe */}
            <mesh position={[0, 3.98, 0]}>
              <sphereGeometry args={[0.26, 28, 28]} />
              <meshBasicMaterial color="#ffe4b5" toneMapped={false} />
            </mesh>
            <pointLight
              position={[0, 3.7, 0.1]}
              color="#ffb45c"
              intensity={4.5}
              distance={10.5}
              decay={2}
            />
          </group>
        ))}
      </group>
    </group>
  );
}
