"use client";

import { useMemo } from "react";
import { RoundedBox } from "@react-three/drei";
import { createOakDeskTexture } from "./roomTextures";

/**
 * Small terracotta potted plant resting on the floating oak wall shelf.
 */
function ShelfPlant({ position }: { position: [number, number, number] }) {
  const leaves: Array<{
    rot: [number, number, number];
    pos: [number, number, number];
    scale: [number, number, number];
  }> = [
    { pos: [0, 0.27, 0], rot: [0.22, 0.3, 0.14], scale: [0.12, 0.2, 0.028] },
    { pos: [-0.08, 0.24, 0.03], rot: [0.35, -0.8, 0.45], scale: [0.11, 0.18, 0.028] },
    { pos: [0.09, 0.25, 0.02], rot: [0.3, 0.9, -0.45], scale: [0.11, 0.18, 0.028] },
    { pos: [-0.05, 0.23, -0.06], rot: [-0.4, -0.4, 0.25], scale: [0.1, 0.17, 0.028] },
    { pos: [0.06, 0.25, -0.05], rot: [-0.35, 0.6, -0.3], scale: [0.1, 0.17, 0.028] },
    { pos: [0, 0.31, 0.02], rot: [0.08, 0.1, 0], scale: [0.095, 0.17, 0.028] },
  ];

  return (
    <group position={position}>
      <mesh position={[0, 0.1, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.125, 0.095, 0.2, 28]} />
        <meshStandardMaterial color="#c96b4b" roughness={0.76} />
      </mesh>
      <mesh position={[0, 0.195, 0]} castShadow>
        <cylinderGeometry args={[0.138, 0.13, 0.035, 28]} />
        <meshStandardMaterial color="#d47656" roughness={0.74} />
      </mesh>
      <mesh position={[0, 0.195, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.115, 22]} />
        <meshStandardMaterial color="#3b2b20" roughness={0.95} />
      </mesh>
      {leaves.map((leaf, i) => (
        <mesh key={i} position={leaf.pos} rotation={leaf.rot} scale={leaf.scale} castShadow>
          <sphereGeometry args={[1, 16, 16]} />
          <meshStandardMaterial
            color={i % 2 === 0 ? "#387c53" : "#4e996b"}
            roughness={0.44}
          />
        </mesh>
      ))}
    </group>
  );
}

/**
 * Serene, minimalist studio desk facing a warm ivory plaster wall
 * with a floating honey-oak bookshelf mounted above the desk.
 */
export function StudyRoomEnvironment() {
  const oakTex = useMemo(() => createOakDeskTexture(), []);

  return (
    <group>
      {/* ── WARM IVORY-PLASTER STUDIO WALL ── */}
      <mesh position={[0, 2.1, -1.45]} receiveShadow>
        <planeGeometry args={[18, 10]} />
        <meshStandardMaterial color="#ece5d8" roughness={0.92} />
      </mesh>

      {/* Subtle architectural sage-cream lower wainscot / dado rail */}
      <mesh position={[0, -0.45, -1.43]} receiveShadow>
        <planeGeometry args={[18, 3.2]} />
        <meshStandardMaterial color="#e0d8c8" roughness={0.92} />
      </mesh>

      {/* Side walls for clean peripheral bounce */}
      <mesh position={[-6.8, 2.1, 2.0]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[9, 10]} />
        <meshStandardMaterial color="#e5ddd0" roughness={0.92} />
      </mesh>
      <mesh position={[6.8, 2.1, 2.0]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[9, 10]} />
        <meshStandardMaterial color="#e5ddd0" roughness={0.92} />
      </mesh>

      {/* ── FLOATING HONEY-OAK WALL BOOKSHELF ── */}
      <group position={[0, 1.56, -1.16]}>
        <RoundedBox
          args={[3.6, 0.085, 0.56]}
          radius={0.02}
          smoothness={4}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial map={oakTex} roughness={0.46} metalness={0.04} />
        </RoundedBox>

        {/* Minimalist matte-brass wall brackets underneath */}
        {[-1.25, 1.25].map((bx, i) => (
          <group key={i} position={[bx, -0.1, -0.16]}>
            <mesh castShadow>
              <boxGeometry args={[0.045, 0.16, 0.04]} />
              <meshStandardMaterial color="#c9a058" roughness={0.3} metalness={0.82} />
            </mesh>
            <mesh position={[0, 0.055, 0.09]} castShadow>
              <boxGeometry args={[0.045, 0.032, 0.2]} />
              <meshStandardMaterial color="#c9a058" roughness={0.3} metalness={0.82} />
            </mesh>
          </group>
        ))}

        {/* Terracotta potted plant on the right side of the shelf */}
        <ShelfPlant position={[1.18, 0.042, 0.02]} />

        {/* Small matte sage-cream ceramic vase next to the plant */}
        <mesh position={[0.72, 0.16, -0.04]} castShadow receiveShadow>
          <cylinderGeometry args={[0.06, 0.085, 0.24, 24]} />
          <meshStandardMaterial color="#d8dfd4" roughness={0.28} />
        </mesh>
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

        {/* Clean matte-slate steel desk legs */}
        {[-2.75, 2.75].map((lx, i) => (
          <mesh key={i} position={[lx, -1.1, 0.05]} castShadow>
            <boxGeometry args={[0.1, 2.0, 2.1]} />
            <meshStandardMaterial color="#2f353f" roughness={0.45} metalness={0.6} />
          </mesh>
        ))}

        {/* Soft oatmeal-linen desk mat */}
        <RoundedBox
          args={[3.55, 0.014, 1.38]}
          radius={0.01}
          smoothness={3}
          position={[0.06, 0.008, 0.16]}
          receiveShadow
        >
          <meshStandardMaterial color="#eae4d8" roughness={0.92} />
        </RoundedBox>
      </group>
    </group>
  );
}
