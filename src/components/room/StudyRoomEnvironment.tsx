"use client";

import { useMemo } from "react";
import { RoundedBox } from "@react-three/drei";
import {
  createEaglesEmblemTexture,
  createFramedPhotoTexture,
  createLeatherMatTexture,
  createLimewashWallTextures,
  createOiledWalnutTextures,
} from "./roomTextures";

/**
 * Midnight-green Philadelphia Eagles baseball cap sitting on the floating shelf.
 */
function EaglesCap({ position }: { position: [number, number, number] }) {
  const emblemTex = useMemo(() => createEaglesEmblemTexture(), []);

  return (
    <group position={position} rotation={[0, -0.32, 0]}>
      {/* Structured midnight-green crown dome */}
      <mesh position={[0, 0.02, 0]} scale={[1.0, 0.78, 1.06]} castShadow receiveShadow>
        <sphereGeometry args={[0.19, 32, 20, 0, Math.PI * 2, 0, Math.PI * 0.54]} />
        <meshStandardMaterial color="#004c54" roughness={0.78} />
      </mesh>

      {/* Subtle panel seam ribs */}
      {[0, Math.PI / 3, (2 * Math.PI) / 3].map((ang, i) => (
        <mesh key={i} position={[0, 0.025, 0]} rotation={[0, ang, 0]} scale={[1.005, 0.785, 1.065]}>
          <torusGeometry args={[0.19, 0.003, 8, 32, Math.PI]} />
          <meshStandardMaterial color="#003940" roughness={0.85} />
        </mesh>
      ))}

      {/* Top crown button (squatchee) */}
      <mesh position={[0, 0.172, 0]} castShadow>
        <cylinderGeometry args={[0.018, 0.018, 0.012, 16]} />
        <meshStandardMaterial color="#a5acaf" roughness={0.45} metalness={0.3} />
      </mesh>

      {/* Curved black-underside midnight-green brim / visor */}
      <mesh
        position={[0, 0.024, 0.21]}
        rotation={[0.08, 0, 0]}
        scale={[1.08, 0.14, 1.15]}
        castShadow
        receiveShadow
      >
        <cylinderGeometry args={[0.165, 0.17, 0.08, 28, 1, false, -Math.PI * 0.55, Math.PI * 1.1]} />
        <meshStandardMaterial color="#003c43" roughness={0.76} />
      </mesh>

      {/* Silver-white Eagles wing emblem on the front crown */}
      <mesh position={[0, 0.095, 0.195]} rotation={[-0.28, 0, 0]}>
        <planeGeometry args={[0.145, 0.12]} />
        <meshStandardMaterial
          map={emblemTex}
          transparent
          roughness={0.4}
          alphaTest={0.05}
        />
      </mesh>
    </group>
  );
}

/**
 * Brushed-brass & walnut leaning photo frame on the floating shelf.
 * Ready to swap in any photo from Om.
 */
function ShelfPhotoFrame({ position }: { position: [number, number, number] }) {
  const photoTex = useMemo(() => createFramedPhotoTexture(), []);

  return (
    <group position={position} rotation={[-0.12, -0.08, 0]}>
      {/* Slim brushed dark-walnut & brass frame */}
      <RoundedBox args={[0.42, 0.52, 0.026]} radius={0.008} smoothness={3} position={[0, 0.26, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#2b211a" roughness={0.42} metalness={0.25} />
      </RoundedBox>
      {/* Inner satin brass bevel */}
      <mesh position={[0, 0.26, 0.011]}>
        <boxGeometry args={[0.388, 0.488, 0.008]} />
        <meshStandardMaterial color="#c89d54" roughness={0.28} metalness={0.85} />
      </mesh>
      {/* Archival matte photograph */}
      <mesh position={[0, 0.26, 0.016]}>
        <planeGeometry args={[0.37, 0.47]} />
        <meshStandardMaterial map={photoTex} roughness={0.35} />
      </mesh>
      {/* Subtle glossy glass reflection layer */}
      <mesh position={[0, 0.26, 0.018]}>
        <planeGeometry args={[0.37, 0.47]} />
        <meshPhysicalMaterial
          color="#ffffff"
          transparent
          opacity={0.08}
          roughness={0.05}
          clearcoat={1}
        />
      </mesh>
    </group>
  );
}

/**
 * Terracotta potted plant on the floating shelf.
 */
function ShelfPlant({ position }: { position: [number, number, number] }) {
  const leaves: Array<{
    rot: [number, number, number];
    pos: [number, number, number];
    scale: [number, number, number];
  }> = [
    { pos: [0, 0.25, 0], rot: [0.22, 0.3, 0.14], scale: [0.11, 0.19, 0.024] },
    { pos: [-0.075, 0.22, 0.03], rot: [0.35, -0.8, 0.45], scale: [0.1, 0.17, 0.024] },
    { pos: [0.08, 0.23, 0.02], rot: [0.3, 0.9, -0.45], scale: [0.1, 0.17, 0.024] },
    { pos: [-0.045, 0.21, -0.055], rot: [-0.4, -0.4, 0.25], scale: [0.09, 0.16, 0.024] },
    { pos: [0.055, 0.23, -0.045], rot: [-0.35, 0.6, -0.3], scale: [0.09, 0.16, 0.024] },
    { pos: [0, 0.29, 0.02], rot: [0.08, 0.1, 0], scale: [0.085, 0.16, 0.024] },
  ];

  return (
    <group position={position}>
      <mesh position={[0, 0.095, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.115, 0.088, 0.19, 28]} />
        <meshStandardMaterial color="#b85d40" roughness={0.78} />
      </mesh>
      <mesh position={[0, 0.185, 0]} castShadow>
        <cylinderGeometry args={[0.128, 0.12, 0.032, 28]} />
        <meshStandardMaterial color="#c66849" roughness={0.74} />
      </mesh>
      <mesh position={[0, 0.185, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.105, 22]} />
        <meshStandardMaterial color="#2b1e16" roughness={0.95} />
      </mesh>
      {leaves.map((leaf, i) => (
        <mesh key={i} position={leaf.pos} rotation={leaf.rot} scale={leaf.scale} castShadow>
          <sphereGeometry args={[1, 16, 16]} />
          <meshStandardMaterial
            color={i % 2 === 0 ? "#2c6b45" : "#3f8559"}
            roughness={0.38}
          />
        </mesh>
      ))}
    </group>
  );
}

/**
 * Warm amber smoked-glass candle on the shelf casting intimate mood light.
 */
function AmberCandle({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.075, 0]} castShadow>
        <cylinderGeometry args={[0.068, 0.064, 0.15, 24]} />
        <meshPhysicalMaterial
          color="#a8561c"
          transparent
          opacity={0.78}
          roughness={0.12}
          clearcoat={1}
        />
      </mesh>
      <mesh position={[0, 0.12, 0]}>
        <sphereGeometry args={[0.022, 16, 16]} />
        <meshBasicMaterial color="#ffdf9c" toneMapped={false} />
      </mesh>
      <pointLight
        position={[0, 0.22, 0.08]}
        color="#ffad52"
        intensity={1.9}
        distance={3.6}
        decay={2}
      />
    </group>
  );
}

/**
 * Architectural Digest / Perfect Days moody studio interior:
 * - Smoky charcoal-taupe limewash plaster wall with bump texture
 * - Vertical fluted walnut acoustic slat accent panel behind the desk
 * - Floating oiled-walnut bookshelf with warm 2700K under-shelf LED strip
 * - Framed photo, Philadelphia Eagles cap, terracotta plant & glowing amber candle
 * - Oiled-walnut desk with stitched charcoal pebbled-leather desk mat
 */
export function StudyRoomEnvironment() {
  const walnut = useMemo(() => createOiledWalnutTextures(), []);
  const limewash = useMemo(() => createLimewashWallTextures(), []);
  const leather = useMemo(() => createLeatherMatTexture(), []);

  return (
    <group>
      {/* ── SMOKY ARCHITECTURAL LIMEWASH PLASTER WALL ── */}
      <mesh position={[0, 2.1, -1.46]} receiveShadow>
        <planeGeometry args={[18, 10]} />
        <meshStandardMaterial
          map={limewash.map}
          bumpMap={limewash.bumpMap}
          bumpScale={0.018}
          roughness={0.92}
        />
      </mesh>

      {/* Vertical fluted walnut acoustic slats accent panel behind the center of the desk */}
      <group position={[0, 1.45, -1.43]}>
        <mesh position={[0, 0, -0.01]}>
          <planeGeometry args={[4.45, 5.8]} />
          <meshStandardMaterial color="#151312" roughness={0.95} />
        </mesh>
        {Array.from({ length: 34 }).map((_, i) => {
          const sx = -2.14 + i * 0.13;
          return (
            <mesh key={i} position={[sx, 0, 0.015]} castShadow receiveShadow>
              <boxGeometry args={[0.068, 5.8, 0.036]} />
              <meshStandardMaterial
                map={walnut.map}
                roughness={0.58}
                color="#5c3e26"
              />
            </mesh>
          );
        })}
      </group>

      {/* Side walls */}
      <mesh position={[-6.8, 2.1, 2.0]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[9, 10]} />
        <meshStandardMaterial color="#252220" roughness={0.94} />
      </mesh>
      <mesh position={[6.8, 2.1, 2.0]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[9, 10]} />
        <meshStandardMaterial color="#252220" roughness={0.94} />
      </mesh>

      {/* ── FLOATING OILED-WALNUT BOOKSHELF WITH 2700K UNDER-SHELF LED MOOD LIGHT ── */}
      <group position={[0, 1.56, -1.14]}>
        <RoundedBox
          args={[3.9, 0.09, 0.58]}
          radius={0.018}
          smoothness={4}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            map={walnut.map}
            bumpMap={walnut.bumpMap}
            bumpScale={0.01}
            roughness={0.42}
            metalness={0.06}
          />
        </RoundedBox>

        {/* Recessed warm 2700K LED light bar tucked underneath the shelf */}
        <mesh position={[0, -0.048, -0.06]}>
          <boxGeometry args={[3.4, 0.012, 0.035]} />
          <meshBasicMaterial color="#ffd594" toneMapped={false} />
        </mesh>
        {/* Warm golden mood wash pouring down onto the wall slats, MacBook & desk */}
        <pointLight
          position={[-0.95, -0.18, 0.05]}
          color="#ffb969"
          intensity={3.6}
          distance={5.5}
          decay={1.9}
        />
        <pointLight
          position={[0.95, -0.18, 0.05]}
          color="#ffb969"
          intensity={3.6}
          distance={5.5}
          decay={1.9}
        />

        {/* Matte-brass architectural shelf brackets */}
        {[-1.42, 1.42].map((bx, i) => (
          <group key={i} position={[bx, -0.1, -0.16]}>
            <mesh castShadow>
              <boxGeometry args={[0.042, 0.16, 0.038]} />
              <meshStandardMaterial color="#b88e46" roughness={0.28} metalness={0.86} />
            </mesh>
            <mesh position={[0, 0.055, 0.09]} castShadow>
              <boxGeometry args={[0.042, 0.03, 0.2]} />
              <meshStandardMaterial color="#b88e46" roughness={0.28} metalness={0.86} />
            </mesh>
          </group>
        ))}

        {/* Framed photo leaning on the shelf (ready for Om's picture) */}
        <ShelfPhotoFrame position={[0.24, 0.045, -0.08]} />

        {/* Midnight-green Philadelphia Eagles cap on the shelf */}
        <EaglesCap position={[0.88, 0.045, 0.02]} />

        {/* Terracotta plant & glowing amber candle on the right */}
        <ShelfPlant position={[1.48, 0.045, -0.02]} />
        <AmberCandle position={[-1.64, 0.045, 0.04]} />
      </group>

      {/* ── RICH OILED-WALNUT DESK & STITCHED CHARCOAL LEATHER MAT ── */}
      <group position={[0, 0, 0]}>
        <RoundedBox
          args={[6.2, 0.14, 2.6]}
          radius={0.03}
          smoothness={4}
          position={[0, -0.07, 0.05]}
          receiveShadow
          castShadow
        >
          <meshStandardMaterial
            map={walnut.map}
            bumpMap={walnut.bumpMap}
            bumpScale={0.012}
            roughness={0.38}
            metalness={0.06}
          />
        </RoundedBox>

        {/* Matte black architectural steel legs */}
        {[-2.75, 2.75].map((lx, i) => (
          <mesh key={i} position={[lx, -1.1, 0.05]} castShadow>
            <boxGeometry args={[0.1, 2.0, 2.1]} />
            <meshStandardMaterial color="#181b20" roughness={0.42} metalness={0.72} />
          </mesh>
        ))}

        {/* Pebbled charcoal leather desk mat with subtle saddle stitching */}
        <RoundedBox
          args={[3.55, 0.014, 1.38]}
          radius={0.01}
          smoothness={3}
          position={[0.06, 0.008, 0.16]}
          receiveShadow
        >
          <meshStandardMaterial
            map={leather.map}
            bumpMap={leather.bumpMap}
            bumpScale={0.008}
            roughness={0.72}
          />
        </RoundedBox>
      </group>
    </group>
  );
}
