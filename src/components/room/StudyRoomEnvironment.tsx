"use client";

import { useMemo, useState } from "react";
import { RoundedBox } from "@react-three/drei";
import {
  createOakDeskTexture,
  createSkylinePanoramaTexture,
} from "./roomTextures";

/**
 * Small terracotta potted plant on the windowsill for a lively Perfect Days touch.
 */
function WindowsillPlant({ position }: { position: [number, number, number] }) {
  const leaves: Array<{ rot: [number, number, number]; pos: [number, number, number]; scale: [number, number, number] }> = [
    { pos: [0, 0.24, 0], rot: [0.25, 0.3, 0.15], scale: [0.11, 0.18, 0.025] },
    { pos: [-0.07, 0.22, 0.03], rot: [0.35, -0.8, 0.45], scale: [0.1, 0.16, 0.025] },
    { pos: [0.08, 0.22, 0.02], rot: [0.3, 0.9, -0.45], scale: [0.1, 0.16, 0.025] },
    { pos: [-0.04, 0.21, -0.06], rot: [-0.4, -0.4, 0.25], scale: [0.09, 0.15, 0.025] },
    { pos: [0.05, 0.23, -0.05], rot: [-0.35, 0.6, -0.3], scale: [0.095, 0.15, 0.025] },
    { pos: [0, 0.28, 0.02], rot: [0.1, 0.1, 0], scale: [0.085, 0.15, 0.025] },
  ];

  return (
    <group position={position}>
      {/* Matte terracotta pot */}
      <mesh position={[0, 0.09, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.11, 0.085, 0.18, 24]} />
        <meshStandardMaterial color="#c96b4b" roughness={0.78} />
      </mesh>
      {/* Pot lip */}
      <mesh position={[0, 0.175, 0]} castShadow>
        <cylinderGeometry args={[0.122, 0.115, 0.032, 24]} />
        <meshStandardMaterial color="#d47656" roughness={0.75} />
      </mesh>
      {/* Rich soil */}
      <mesh position={[0, 0.175, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.1, 20]} />
        <meshStandardMaterial color="#3b2b20" roughness={0.95} />
      </mesh>
      {/* Lush emerald/sage leaves */}
      {leaves.map((leaf, i) => (
        <mesh key={i} position={leaf.pos} rotation={leaf.rot} scale={leaf.scale} castShadow>
          <sphereGeometry args={[1, 14, 14]} />
          <meshStandardMaterial
            color={i % 2 === 0 ? "#3f8259" : "#51996c"}
            roughness={0.48}
          />
        </mesh>
      ))}
    </group>
  );
}

/**
 * Clean, luminous Nintendo / Perfect Days study room:
 * - Warm ivory-plaster walls & sleek charcoal-slate window frame
 * - Distant atmospheric twilight skyline panorama (subtle, far away)
 * - Bright satin honey-oak desk with a soft oatmeal-linen desk mat
 * - Cream & satin-brass clickable mid-century mushroom desk lamp
 * - Potted terracotta plant on the windowsill
 */
export function StudyRoomEnvironment() {
  const [lampBright, setLampBright] = useState(true);
  const [lampHovered, setLampHovered] = useState(false);

  const oakTex = useMemo(() => createOakDeskTexture(), []);
  const skylineTex = useMemo(() => createSkylinePanoramaTexture(), []);

  return (
    <group>
      {/* ── DISTANT ATMOSPHERIC TWILIGHT SKYLINE PANORAMA ── */}
      <mesh position={[0, 2.35, -24]}>
        <planeGeometry args={[48, 22]} />
        <meshBasicMaterial map={skylineTex} toneMapped={false} />
      </mesh>

      {/* ── ARCHITECTURAL ROOM WALLS & PANORAMIC WINDOW ── */}
      <group>
        {/* Warm cream/linen interior plaster walls */}
        <mesh position={[-5.9, 2.1, -1.65]} receiveShadow>
          <boxGeometry args={[3.4, 7.6, 0.45]} />
          <meshStandardMaterial color="#d8d0c3" roughness={0.9} />
        </mesh>
        <mesh position={[5.9, 2.1, -1.65]} receiveShadow>
          <boxGeometry args={[3.4, 7.6, 0.45]} />
          <meshStandardMaterial color="#d8d0c3" roughness={0.9} />
        </mesh>
        {/* Wall above window */}
        <mesh position={[0, 4.95, -1.65]} receiveShadow>
          <boxGeometry args={[14, 2.2, 0.45]} />
          <meshStandardMaterial color="#d8d0c3" roughness={0.9} />
        </mesh>
        {/* Wall below window */}
        <mesh position={[0, -1.05, -1.65]} receiveShadow>
          <boxGeometry args={[14, 2.8, 0.45]} />
          <meshStandardMaterial color="#c8bfb0" roughness={0.92} />
        </mesh>

        {/* Side walls */}
        <mesh position={[-6.8, 2.1, 2.0]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
          <planeGeometry args={[9, 7.6]} />
          <meshStandardMaterial color="#cfc6b8" roughness={0.9} />
        </mesh>
        <mesh position={[6.8, 2.1, 2.0]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
          <planeGeometry args={[9, 7.6]} />
          <meshStandardMaterial color="#cfc6b8" roughness={0.9} />
        </mesh>

        {/* Clean warm oak windowsill */}
        <RoundedBox args={[8.6, 0.1, 0.56]} radius={0.02} smoothness={3} position={[0, 0.36, -1.48]} receiveShadow castShadow>
          <meshStandardMaterial map={oakTex} roughness={0.5} />
        </RoundedBox>

        {/* Sleek dark-slate architectural window frame & slim mullions */}
        <mesh position={[0, 3.88, -1.58]}>
          <boxGeometry args={[8.5, 0.09, 0.14]} />
          <meshStandardMaterial color="#252a34" roughness={0.45} metalness={0.45} />
        </mesh>
        {[-4.2, -1.55, 1.55, 4.2].map((mx, i) => (
          <mesh key={i} position={[mx, 2.12, -1.58]}>
            <boxGeometry args={[0.075, 3.55, 0.11]} />
            <meshStandardMaterial color="#252a34" roughness={0.45} metalness={0.45} />
          </mesh>
        ))}

        {/* Potted terracotta plant on the right windowsill */}
        <WindowsillPlant position={[2.85, 0.41, -1.42]} />
      </group>

      {/* ── BRIGHT SATIN HONEY-OAK DESK ── */}
      <group position={[0, 0, 0]}>
        <RoundedBox
          args={[6.2, 0.14, 2.6]}
          radius={0.035}
          smoothness={4}
          position={[0, -0.07, 0.05]}
          receiveShadow
          castShadow
        >
          <meshStandardMaterial map={oakTex} roughness={0.46} metalness={0.04} />
        </RoundedBox>

        {/* Clean white/slate minimalist steel desk legs */}
        {[-2.75, 2.75].map((lx, i) => (
          <mesh key={i} position={[lx, -1.1, 0.05]} castShadow>
            <boxGeometry args={[0.1, 2.0, 2.1]} />
            <meshStandardMaterial color="#2c313a" roughness={0.45} metalness={0.6} />
          </mesh>
        ))}

        {/* Soft oatmeal-linen desk mat — bright, tactile, high contrast for all objects */}
        <RoundedBox
          args={[3.95, 0.014, 1.48]}
          radius={0.01}
          smoothness={3}
          position={[0.02, 0.008, 0.16]}
          receiveShadow
        >
          <meshStandardMaterial color="#e5dfd3" roughness={0.92} />
        </RoundedBox>
      </group>

      {/* ── CLICKABLE MID-CENTURY CREAM & BRASS MUSHROOM LAMP ── */}
      <group
        position={[-2.42, 0, -0.68]}
        onPointerOver={(e) => {
          e.stopPropagation();
          setLampHovered(true);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          setLampHovered(false);
          document.body.style.cursor = "auto";
        }}
        onClick={(e) => {
          e.stopPropagation();
          setLampBright((b) => !b);
        }}
      >
        {/* Heavy satin brass base */}
        <mesh position={[0, 0.035, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.24, 0.27, 0.07, 32]} />
          <meshStandardMaterial color="#d4a65a" roughness={0.26} metalness={0.86} />
        </mesh>
        {/* Slim brass stem */}
        <mesh position={[0, 0.56, 0]} castShadow>
          <cylinderGeometry args={[0.026, 0.03, 1.05, 20]} />
          <meshStandardMaterial color="#d9ae64" roughness={0.24} metalness={0.88} />
        </mesh>
        {/* Sculpted matte-cream ceramic mushroom shade */}
        <mesh position={[0, 1.06, 0]} castShadow>
          <sphereGeometry args={[0.42, 36, 22, 0, Math.PI * 2, 0, Math.PI * 0.56]} />
          <meshStandardMaterial
            color={lampHovered ? "#fffbf2" : "#f4ece0"}
            roughness={0.34}
            metalness={0.05}
          />
        </mesh>
        {/* Brass finial on top of shade */}
        <mesh position={[0, 1.48, 0]}>
          <sphereGeometry args={[0.036, 16, 16]} />
          <meshStandardMaterial color="#d9ae64" roughness={0.22} metalness={0.9} />
        </mesh>
        {/* Warm glowing bulb diffuser */}
        <mesh position={[0, 0.99, 0]}>
          <sphereGeometry args={[0.11, 20, 20]} />
          <meshStandardMaterial
            color="#fff6e0"
            emissive="#ffca7a"
            emissiveIntensity={lampBright ? 2.4 : 0.7}
            toneMapped={false}
          />
        </mesh>
        {/* Warm golden lamp pool */}
        <pointLight
          position={[0.1, 0.85, 0.15]}
          color="#ffd79a"
          intensity={lampBright ? 4.2 : 1.2}
          distance={6.5}
          decay={1.8}
        />
      </group>
    </group>
  );
}
