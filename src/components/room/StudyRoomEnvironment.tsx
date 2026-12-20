"use client";

import { useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, RoundedBox, useTexture } from "@react-three/drei";
import * as THREE from "three";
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

  return (
    <group
      position={position}
      rotation={[-0.1, -0.06, 0]}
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
      <RoundedBox
        args={[0.46, 0.58, 0.028]}
        radius={0.008}
        smoothness={3}
        position={[0, 0.29, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          color={hovered ? "#3d2f25" : "#2b211a"}
          roughness={0.4}
          metalness={0.25}
        />
      </RoundedBox>
      {/* Inner satin brass bevel */}
      <mesh position={[0, 0.29, 0.012]}>
        <boxGeometry args={[0.425, 0.545, 0.008]} />
        <meshStandardMaterial color="#cfa459" roughness={0.28} metalness={0.85} />
      </mesh>
      {/* Letterpress poem print */}
      <mesh position={[0, 0.29, 0.017]}>
        <planeGeometry args={[0.405, 0.525]} />
        <meshStandardMaterial map={poemTex} roughness={0.42} />
      </mesh>
      {/* Glossy museum glass sheen */}
      <mesh position={[0, 0.29, 0.019]}>
        <planeGeometry args={[0.405, 0.525]} />
        <meshPhysicalMaterial
          color="#ffffff"
          transparent
          opacity={0.07}
          roughness={0.05}
          clearcoat={1}
        />
      </mesh>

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
  const potGeo = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.095, 0.0),
      new THREE.Vector2(0.118, 0.165),
      new THREE.Vector2(0.132, 0.175),
      new THREE.Vector2(0.132, 0.21),
      new THREE.Vector2(0.112, 0.21),
      new THREE.Vector2(0.105, 0.16),
      new THREE.Vector2(0.0, 0.16),
    ];
    return new THREE.LatheGeometry(pts, 40);
  }, []);

  const fronds = useMemo(() => {
    const specs: Array<{ rotY: number; lean: number; height: number; color: string }> = [
      { rotY: 0.2, lean: 0.14, height: 0.34, color: "#1e5638" },
      { rotY: 1.35, lean: 0.22, height: 0.3, color: "#2a6e48" },
      { rotY: 2.5, lean: 0.18, height: 0.32, color: "#225e3d" },
      { rotY: 3.7, lean: 0.24, height: 0.28, color: "#2e754d" },
      { rotY: 4.9, lean: 0.16, height: 0.31, color: "#1d5235" },
      { rotY: 5.7, lean: 0.09, height: 0.36, color: "#266843" },
    ];
    return specs.map((sp) => {
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0.155, 0),
        new THREE.Vector3(sp.lean * 0.28, 0.155 + sp.height * 0.48, 0),
        new THREE.Vector3(sp.lean * 0.72, 0.155 + sp.height * 0.85, 0),
        new THREE.Vector3(sp.lean, 0.155 + sp.height, 0),
      ]);
      return {
        ...sp,
        stemGeo: new THREE.TubeGeometry(curve, 16, 0.008, 8, false),
        tipPos: [sp.lean, 0.155 + sp.height, 0] as [number, number, number],
      };
    });
  }, []);

  return (
    <group position={position}>
      {/* Terracotta saucer */}
      <mesh position={[0, 0.01, 0]} receiveShadow>
        <cylinderGeometry args={[0.125, 0.105, 0.02, 36]} />
        <meshStandardMaterial color="#a65238" roughness={0.82} />
      </mesh>
      {/* Lathe-turned hollow terracotta pot */}
      <mesh geometry={potGeo} position={[0, 0.012, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#b85d40" roughness={0.76} />
      </mesh>
      {/* Recessed potting soil cleanly inside the pot */}
      <mesh position={[0, 0.175, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.106, 28]} />
        <meshStandardMaterial color="#241912" roughness={0.96} />
      </mesh>
      {/* Rooted curved botanical stems & tapered leaves */}
      {fronds.map((f, i) => (
        <group key={i} rotation={[0, f.rotY, 0]}>
          <mesh geometry={f.stemGeo} castShadow>
            <meshStandardMaterial color="#255939" roughness={0.6} />
          </mesh>
          <mesh
            position={f.tipPos}
            rotation={[0, 0, -0.45 - f.lean]}
            scale={[0.048, 0.11, 0.012]}
            castShadow
          >
            <sphereGeometry args={[1, 16, 16]} />
            <meshPhysicalMaterial
              color={f.color}
              roughness={0.32}
              clearcoat={0.45}
              clearcoatRoughness={0.25}
            />
          </mesh>
        </group>
      ))}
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
          position={[0, -0.07, 0.0]}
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
