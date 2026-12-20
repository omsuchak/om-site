"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, RoundedBox, useTexture } from "@react-three/drei";
import * as THREE from "three";
import { useFittedGLB } from "./RoomModel";
import {
  createFramedPoemTexture,
  createLeatherMatTexture,
  createLimewashWallTextures,
  createOiledWalnutTextures,
  createSmallWindowCityTexture,
} from "./roomTextures";

/**
 * True-to-size midnight-green Philadelphia Eagles cap with the official Eagles logo.
 */
function EaglesCap({ position }: { position: [number, number, number] }) {
  const logoTex = useTexture("/images/eagles-logo.png");

  return (
    <group position={position} rotation={[0, -0.28, 0]} scale={1.48}>
      {/* Structured midnight-green 6-panel crown */}
      <mesh position={[0, 0.015, 0]} scale={[1.0, 0.78, 1.06]} castShadow receiveShadow>
        <sphereGeometry args={[0.19, 36, 22, 0, Math.PI * 2, 0, Math.PI * 0.54]} />
        <meshStandardMaterial color="#004c54" roughness={0.82} />
      </mesh>

      {/* Panel seam ribs */}
      {[0, Math.PI / 3, (2 * Math.PI) / 3].map((ang, i) => (
        <mesh key={i} position={[0, 0.02, 0]} rotation={[0, ang, 0]} scale={[1.005, 0.785, 1.065]}>
          <torusGeometry args={[0.19, 0.0028, 8, 32, Math.PI]} />
          <meshStandardMaterial color="#00363c" roughness={0.88} />
        </mesh>
      ))}

      {/* Crown top button */}
      <mesh position={[0, 0.168, 0]} castShadow>
        <cylinderGeometry args={[0.018, 0.018, 0.012, 16]} />
        <meshStandardMaterial color="#a5acaf" roughness={0.45} metalness={0.3} />
      </mesh>

      {/* Curved midnight-green brim / visor */}
      <mesh
        position={[0, 0.02, 0.215]}
        rotation={[0.08, 0, 0]}
        scale={[1.08, 0.13, 1.15]}
        castShadow
        receiveShadow
      >
        <cylinderGeometry args={[0.165, 0.17, 0.08, 32, 1, false, -Math.PI * 0.55, Math.PI * 1.1]} />
        <meshStandardMaterial color="#003c43" roughness={0.78} />
      </mesh>

      {/* Official Philadelphia Eagles logo on the front crown */}
      <mesh position={[0, 0.095, 0.196]} rotation={[-0.28, 0, 0]}>
        <planeGeometry args={[0.14, 0.14]} />
        <meshStandardMaterial
          map={logoTex}
          transparent
          roughness={0.38}
          alphaTest={0.05}
        />
      </mesh>
    </group>
  );
}

/**
 * Clickable brushed-brass & walnut framed poem ("Nightclub" by Billy Collins).
 */
function ShelfPoemFrame({
  position,
  onSelect,
}: {
  position: [number, number, number];
  onSelect: () => void;
}) {
  const poemTex = useMemo(() => createFramedPoemTexture(), []);
  const [hovered, setHovered] = useState(false);
  const prepareFrame = useCallback(
    (object: THREE.Object3D) => {
      object.traverse((child) => {
        if (!(child instanceof THREE.Mesh)) return;
        const materials = Array.isArray(child.material) ? child.material : [child.material];
        const updated = materials.map((material) => {
          if (material.name.toLowerCase().includes("artwork")) {
            poemTex.flipY = false;
            poemTex.needsUpdate = true;
            const artwork = new THREE.MeshBasicMaterial({
              map: poemTex,
              color: "#ffffff",
              side: THREE.DoubleSide,
            });
            artwork.name = material.name;
            return artwork;
          }
          const next = material.clone();
          if (
            next instanceof THREE.MeshStandardMaterial &&
            next.name.toLowerCase().includes("glass")
          ) {
            next.map = null;
            next.color.set("#ffffff");
            next.transparent = true;
            next.opacity = 0.08;
            next.depthWrite = false;
            next.needsUpdate = true;
          }
          return next;
        });
        child.material = Array.isArray(child.material) ? updated : updated[0];
      });
    },
    [poemTex]
  );
  const frame = useFittedGLB(
    "/models/standing_picture_frame_01.glb",
    0.5,
    "height",
    undefined,
    prepareFrame
  );

  return (
    <group
      position={position}
      rotation={[-0.06, -Math.PI / 2, 0]}
      scale={hovered ? 1.025 : 1}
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
        onSelect();
      }}
    >
      <group scale={frame.scale}>
        <primitive object={frame.object} position={frame.offset} />
      </group>

      {hovered && (
        <Html position={[0, 0.72, 0.05]} center distanceFactor={6.5} style={{ pointerEvents: "none" }}>
          <div className="whitespace-nowrap rounded-full border border-amber-300/45 bg-[#12161d]/94 px-3 py-1 shadow-xl backdrop-blur-md">
            <div className="flex items-center gap-1.5 text-[11px]">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
              <span className="font-medium text-white">Favorite Media</span>
              <span className="text-slate-300/80">· poems / books / essays / movies</span>
            </div>
          </div>
        </Html>
      )}
    </group>
  );
}

/**
 * Sculpted lathe-turned terracotta planter with properly rooted glossy botanical leaves
 * emerging cleanly from the dark soil inside the pot.
 */
function ShelfPlant({ position }: { position: [number, number, number] }) {
  const preparePlant = useCallback((object: THREE.Object3D) => {
    const leaves = object.getObjectByName("potted_plant_02_leaves");
    if (!leaves?.parent) return;
    const pivot = new THREE.Group();
    pivot.name = "potted_plant_02_foliage_pivot";
    pivot.position.copy(leaves.position);
    leaves.parent.add(pivot);
    leaves.parent.remove(leaves);
    leaves.position.set(0, 0, 0);
    pivot.add(leaves);
  }, []);
  const plant = useFittedGLB(
    "/models/potted_plant_02.glb",
    0.45,
    "height",
    undefined,
    preparePlant
  );

  useFrame(({ clock }) => {
    const leaves = plant.object.getObjectByName(
      "potted_plant_02_foliage_pivot"
    );
    if (!leaves) return;
    const t = clock.getElapsedTime();
    leaves.rotation.z = Math.sin((t * Math.PI * 2) / 7) * 0.025;
    leaves.rotation.x = Math.sin((t * Math.PI * 2) / 6.4 + 1.1) * 0.025;
  });

  return (
    <group position={position}>
      <group scale={plant.scale}>
        <primitive object={plant.object} position={plant.offset} />
      </group>
    </group>
  );
}

function ShelfVase({ position }: { position: [number, number, number] }) {
  const vase = useFittedGLB("/models/ceramic_vase_01.glb", 0.22, "height");
  return (
    <group position={position} rotation={[0, -0.2, 0]} scale={vase.scale}>
      <primitive object={vase.object} position={vase.offset} />
    </group>
  );
}

/**
 * Warm amber smoked-glass candle on the shelf with an organic flickering flame.
 */
function AmberCandle({ position }: { position: [number, number, number] }) {
  const flameRef = useRef<THREE.Group>(null);
  const lightRef = useRef<THREE.PointLight>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const flicker =
      Math.sin(t * 11.5) * 0.08 +
      Math.sin(t * 19.3) * 0.05 +
      Math.cos(t * 6.7) * 0.06;
    if (flameRef.current) {
      flameRef.current.scale.set(
        1 - flicker * 0.35,
        1 + flicker * 0.85,
        1 - flicker * 0.35
      );
      flameRef.current.rotation.z = Math.sin(t * 7.2) * 0.09;
    }
    if (lightRef.current) {
      lightRef.current.intensity = 1.65 + flicker * 2.1;
    }
  });

  return (
    <group position={position}>
      {/* Smoked amber glass vessel */}
      <mesh position={[0, 0.075, 0]} castShadow>
        <cylinderGeometry args={[0.068, 0.064, 0.15, 28]} />
        <meshPhysicalMaterial
          color="#a8561c"
          transparent
          opacity={0.76}
          roughness={0.12}
          clearcoat={1}
        />
      </mesh>
      {/* Cream soy wax inside */}
      <mesh position={[0, 0.055, 0]}>
        <cylinderGeometry args={[0.058, 0.056, 0.1, 24]} />
        <meshStandardMaterial color="#f0e2c8" roughness={0.65} />
      </mesh>
      {/* Tiny charred wick */}
      <mesh position={[0, 0.115, 0]}>
        <cylinderGeometry args={[0.003, 0.003, 0.022, 8]} />
        <meshStandardMaterial color="#1a1614" roughness={0.9} />
      </mesh>
      {/* Layered flickering teardrop flame */}
      <group ref={flameRef} position={[0, 0.132, 0]}>
        <mesh position={[0, 0.018, 0]} scale={[0.75, 1.45, 0.75]}>
          <sphereGeometry args={[0.018, 14, 14]} />
          <meshBasicMaterial color="#ff9d2e" transparent opacity={0.85} toneMapped={false} />
        </mesh>
        <mesh position={[0, 0.014, 0]} scale={[0.45, 1.05, 0.45]}>
          <sphereGeometry args={[0.016, 12, 12]} />
          <meshBasicMaterial color="#fff3c4" toneMapped={false} />
        </mesh>
      </group>
      <pointLight
        ref={lightRef}
        position={[0, 0.24, 0.08]}
        color="#ffad52"
        intensity={1.65}
        distance={3.6}
        decay={2}
      />
    </group>
  );
}

export function StudyRoomEnvironment({
  onOpenPoem,
}: {
  onOpenPoem: () => void;
}) {
  const walnut = useMemo(() => createOiledWalnutTextures(), []);
  const limewash = useMemo(() => createLimewashWallTextures(), []);
  const leather = useMemo(() => createLeatherMatTexture(), []);
  const windowCityTex = useMemo(() => createSmallWindowCityTexture(), []);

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

      {/* ── SMALL RECESSED ARCHITECTURAL WINDOW TO THE LEFT OF THE WOOD PANELING ── */}
      <group position={[-3.22, 1.52, -1.44]}>
        {/* Outer matte-black architectural window surround (no castShadow so no stray wall shadow lines) */}
        <RoundedBox args={[1.22, 1.72, 0.06]} radius={0.015} smoothness={3} receiveShadow>
          <meshStandardMaterial color="#1a1d22" roughness={0.45} metalness={0.5} />
        </RoundedBox>
        {/* Recessed twilight city panorama */}
        <mesh position={[0, 0, 0.032]}>
          <planeGeometry args={[1.08, 1.58]} />
          <meshBasicMaterial map={windowCityTex} toneMapped={false} />
        </mesh>
        {/* Slim dark-steel cross mullion */}
        <mesh position={[0, 0.08, 0.038]}>
          <boxGeometry args={[1.1, 0.028, 0.018]} />
          <meshStandardMaterial color="#1a1d22" roughness={0.45} metalness={0.5} />
        </mesh>
        {/* Subtle walnut window sill ledge */}
        <RoundedBox args={[1.3, 0.055, 0.16]} radius={0.012} smoothness={3} position={[0, -0.88, 0.04]} receiveShadow>
          <meshStandardMaterial map={walnut.map} roughness={0.45} />
        </RoundedBox>
        {/* Cool blue-hour bounce light spilling softly from the window */}
        <pointLight position={[0.1, 0.1, 0.45]} color="#9ec2f0" intensity={1.35} distance={4.2} decay={2} />
      </group>

      {/* Vertical fluted walnut acoustic slats accent panel behind the desk */}
      <group position={[0, 1.45, -1.43]}>
        <mesh position={[0, 0, -0.01]}>
          <planeGeometry args={[4.6, 5.8]} />
          <meshStandardMaterial color="#151312" roughness={0.95} />
        </mesh>
        {Array.from({ length: 35 }).map((_, i) => {
          const sx = -2.21 + i * 0.13;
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

      {/* ── FLOATING OILED-WALNUT BOOKSHELF WITH SOFT 2700K UNDER-SHELF WASH ── */}
      <group position={[0, 1.56, -1.14]}>
        <RoundedBox
          args={[4.15, 0.09, 0.62]}
          radius={0.018}
          smoothness={4}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            map={walnut.map}
            bumpMap={walnut.bumpMap}
            bumpScale={0.01}
            roughness={0.44}
            metalness={0.05}
          />
        </RoundedBox>

        {/* Recessed warm 2700K LED light bar tucked close to the back wall */}
        <mesh position={[0, -0.048, -0.18]}>
          <boxGeometry args={[3.5, 0.01, 0.025]} />
          <meshBasicMaterial color="#ffcf88" toneMapped={false} />
        </mesh>
        {/* Warm golden mood wash aimed along the fluted slats (moved back so it won't glare on MacBook palm rest) */}
        <pointLight
          position={[-1.1, -0.18, -0.15]}
          color="#ffb969"
          intensity={2.4}
          distance={4.6}
          decay={2}
        />
        <pointLight
          position={[1.1, -0.18, -0.15]}
          color="#ffb969"
          intensity={2.4}
          distance={4.6}
          decay={2}
        />

        {/* Matte-brass architectural shelf brackets */}
        {[-1.55, 1.55].map((bx, i) => (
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

        {/* Clickable framed "Nightclub" poem by Billy Collins */}
        <ShelfPoemFrame position={[0.14, 0.045, -0.09]} onSelect={onOpenPoem} />
        <ShelfVase position={[-0.28, 0.045, -0.03]} />

        {/* True-to-size midnight-green Philadelphia Eagles cap with official logo */}
        <EaglesCap position={[0.92, 0.045, 0.02]} />

        {/* Terracotta plant & glowing amber candle */}
        <ShelfPlant position={[1.64, 0.045, -0.02]} />
        <AmberCandle position={[-1.78, 0.045, 0.04]} />
      </group>

      {/* ── RICH OILED-WALNUT DESK (FLUSH AGAINST BACK WALL) & STITCHED CHARCOAL LEATHER MAT ── */}
      <group position={[0, 0, 0]}>
        <RoundedBox
          args={[6.6, 0.14, 2.94]}
          radius={0.03}
          smoothness={4}
          position={[0, -0.07, 0.015]}
          receiveShadow
          castShadow
        >
          <meshStandardMaterial
            map={walnut.map}
            bumpMap={walnut.bumpMap}
            bumpScale={0.012}
            roughness={0.4}
            metalness={0.05}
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
            roughness={0.74}
          />
        </RoundedBox>
      </group>
    </group>
  );
}
