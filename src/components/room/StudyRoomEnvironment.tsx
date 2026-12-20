"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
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

interface FlytrapSwayTarget {
  mesh: THREE.Mesh;
  positions: Float32Array;
  weights: Float32Array;
  phases: Float32Array;
}

/**
 * True-to-size midnight-green Philadelphia Eagles cap with the official Eagles logo.
 */
function createCapBrimGeometry(underside = false) {
  const rows = 16;
  const columns = 24;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let row = 0; row <= rows; row++) {
    const t = row / rows;
    const halfWidth = 0.15 + t * 0.035;
    for (let column = 0; column <= columns; column++) {
      const u = column / columns;
      const x = (u * 2 - 1) * halfWidth;
      const y =
        0.014 -
        t * 0.018 -
        Math.pow(x / halfWidth, 2) * t * 0.018 -
        (underside ? 0.009 : 0);
      const z = 0.045 + t * 0.34;
      positions.push(x, y, z);
      uvs.push(u, t);
    }
  }

  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      const a = row * (columns + 1) + column;
      const b = a + columns + 1;
      const c = a + 1;
      const d = b + 1;
      if (underside) {
        indices.push(a, d, b, a, c, d);
      } else {
        indices.push(a, b, d, a, d, c);
      }
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function createCapBrimEdgeGeometry() {
  const halfWidth = 0.185;
  const points = Array.from({ length: 25 }, (_, i) => {
    const x = (i / 24) * halfWidth * 2 - halfWidth;
    const y = -0.004 - Math.pow(x / halfWidth, 2) * 0.018;
    return new THREE.Vector3(x, y, 0.385);
  });
  return new THREE.TubeGeometry(
    new THREE.CatmullRomCurve3(points),
    32,
    0.0024,
    6,
    false
  );
}

function createCapLogoGeometry() {
  const columns = 16;
  const rows = 12;
  const width = 0.14;
  const height = 0.105;
  const centerY = 0.105;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let row = 0; row <= rows; row++) {
    const v = row / rows;
    const y = centerY + height / 2 - v * height;
    for (let column = 0; column <= columns; column++) {
      const u = column / columns;
      const x = (u - 0.5) * width;
      const scaledY = y * 1.08;
      const z = Math.sqrt(Math.max(0.19 ** 2 - x ** 2 - scaledY ** 2, 0)) + 0.003;
      positions.push(x, y, z);
      uvs.push(u, 1 - v);
    }
  }

  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      const a = row * (columns + 1) + column;
      const b = a + columns + 1;
      const c = a + 1;
      const d = b + 1;
      indices.push(a, b, d, a, d, c);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function EaglesCap({ position }: { position: [number, number, number] }) {
  const logoTex = useTexture("/images/eagles-logo.png");
  const logoGeometry = useMemo(() => createCapLogoGeometry(), []);
  const capPanels = useMemo(
    () =>
      Array.from({ length: 6 }, (_, i) =>
        new THREE.SphereGeometry(
          0.19,
          12,
          16,
          (i * Math.PI) / 3,
          Math.PI / 3,
          0,
          Math.PI / 2
        )
      ),
    []
  );
  const panelSeams = useMemo(
    () =>
      Array.from({ length: 6 }, (_, i) => {
        const phi = (i * Math.PI) / 3;
        const points = Array.from({ length: 17 }, (_, j) => {
          const theta = (j / 16) * (Math.PI / 2);
          return new THREE.Vector3(
            0.19 * Math.sin(theta) * Math.sin(phi),
            0.19 * Math.cos(theta),
            0.19 * Math.sin(theta) * Math.cos(phi)
          );
        });
        return new THREE.TubeGeometry(
          new THREE.CatmullRomCurve3(points),
          24,
          0.0024,
          6,
          false
        );
      }),
    []
  );
  const brimGeometry = useMemo(() => createCapBrimGeometry(), []);
  const underbrimGeometry = useMemo(() => createCapBrimGeometry(true), []);
  const brimEdgeGeometry = useMemo(() => createCapBrimEdgeGeometry(), []);

  return (
    <group position={position} rotation={[0, -0.38, 0]} scale={1.48}>
      <group scale={[1, 1.08, 1]}>
        {capPanels.map((geometry, i) => (
          <mesh key={i} geometry={geometry} castShadow receiveShadow>
            <meshStandardMaterial
              color={i % 2 === 0 ? "#045047" : "#064b43"}
              roughness={0.82}
            />
          </mesh>
        ))}
        {panelSeams.map((geometry, i) => (
          <mesh key={i} geometry={geometry}>
            <meshStandardMaterial color="#1a786b" roughness={0.9} />
          </mesh>
        ))}
        <mesh position={[0, 0.195, 0]} castShadow>
          <sphereGeometry args={[0.014, 16, 10]} />
          <meshStandardMaterial color="#338879" roughness={0.82} />
        </mesh>
        <mesh geometry={logoGeometry}>
          <meshStandardMaterial
            map={logoTex}
            transparent
            roughness={0.72}
            alphaTest={0.05}
          />
        </mesh>
      </group>

      <mesh
        position={[0, 0.008, 0]}
        rotation={[Math.PI / 2, 0, 0]}
        castShadow
        receiveShadow
      >
        <torusGeometry args={[0.175, 0.008, 8, 64]} />
        <meshStandardMaterial color="#073b35" roughness={0.85} />
      </mesh>

      <mesh position={[0, 0.005, 0]}>
        <cylinderGeometry args={[0.164, 0.164, 0.008, 48]} />
        <meshStandardMaterial color="#263633" roughness={0.94} />
      </mesh>

      <mesh geometry={underbrimGeometry} receiveShadow>
        <meshStandardMaterial
          color="#343d3a"
          roughness={0.92}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh geometry={brimGeometry} castShadow receiveShadow>
        <meshStandardMaterial color="#0b6055" roughness={0.84} />
      </mesh>
      <mesh geometry={brimEdgeGeometry}>
        <meshStandardMaterial color="#1a786b" roughness={0.82} />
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
function ShelfFlytrap({ position }: { position: [number, number, number] }) {
  const [hovered, setHovered] = useState(false);
  const swayTargets = useRef<FlytrapSwayTarget[]>([]);
  const prepareFlytrap = useCallback((object: THREE.Object3D) => {
    swayTargets.current = [];
    object.traverse((child) => {
      if (!(child instanceof THREE.Mesh)) return;

      const geometry = child.geometry.clone();
      geometry.computeBoundingBox();
      const bounds = geometry.boundingBox;
      if (!bounds) return;

      const sourcePositions = geometry.getAttribute("position");
      const count = sourcePositions.count;
      const positions = new Float32Array(count * 3);
      const weights = new Float32Array(count);
      const phases = new Float32Array(count);
      const heightRange = Math.max(bounds.max.y - bounds.min.y, 0.0001);

      for (let i = 0; i < count; i++) {
        const x = sourcePositions.getX(i);
        const y = sourcePositions.getY(i);
        const z = sourcePositions.getZ(i);
        const index = i * 3;
        positions[index] = x;
        positions[index + 1] = y;
        positions[index + 2] = z;
        weights[i] = THREE.MathUtils.smoothstep(
          (y - bounds.min.y) / heightRange,
          0.4,
          0.76
        );
        phases[i] = x * 7.4 + z * 5.2;
      }

      const dynamicPositions = positions.slice();
      geometry.setAttribute(
        "position",
        new THREE.Float32BufferAttribute(dynamicPositions, 3).setUsage(
          THREE.DynamicDrawUsage
        )
      );

      const sourceNormals = geometry.getAttribute("normal");
      if (sourceNormals) {
        const normals = new Float32Array(sourceNormals.count * 3);
        for (let i = 0; i < sourceNormals.count; i++) {
          const index = i * 3;
          normals[index] = sourceNormals.getX(i);
          normals[index + 1] = sourceNormals.getY(i);
          normals[index + 2] = sourceNormals.getZ(i);
        }
        geometry.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
      }

      child.geometry = geometry;
      swayTargets.current.push({ mesh: child, positions, weights, phases });
    });
  }, []);
  const plant = useFittedGLB(
    "/models/flytrap.glb",
    0.45,
    "height",
    undefined,
    prepareFlytrap
  );

  useFrame(({ clock }) => {
    const time = (clock.getElapsedTime() * Math.PI * 2) / 6;
    swayTargets.current.forEach(({ mesh, positions, weights, phases }) => {
      const geometry = mesh.geometry;
      const position = geometry.getAttribute("position") as THREE.BufferAttribute;
      const values = position.array as Float32Array;
      for (let i = 0; i < weights.length; i++) {
        const index = i * 3;
        const weight = weights[i];
        const phase = phases[i];
        values[index] = positions[index] + Math.sin(time + phase) * 0.07 * weight;
        values[index + 1] = positions[index + 1];
        values[index + 2] =
          positions[index + 2] +
          Math.sin(time * 0.84 + phase * 0.72 + 0.9) * 0.06 * weight;
      }
      position.needsUpdate = true;
      geometry.computeVertexNormals();
      geometry.computeBoundingBox();
      geometry.computeBoundingSphere();
    });
  });

  return (
    <group
      position={position}
      onPointerOver={(event) => {
        event.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={(event) => {
        event.stopPropagation();
        setHovered(false);
      }}
    >
      <group scale={plant.scale}>
        <primitive object={plant.object} position={plant.offset} />
      </group>
      {hovered && (
        <Html position={[0, 0.58, 0]} center distanceFactor={6.5} style={{ pointerEvents: "none" }}>
          <div className="whitespace-nowrap rounded-full border border-emerald-300/35 bg-[#121820]/94 px-3 py-1 shadow-xl backdrop-blur-md">
            <span className="text-[11px] font-medium text-white">Venus flytrap</span>
          </div>
        </Html>
      )}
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
  const { size } = useThree();
  const isPortrait = size.width / size.height < 0.75;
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
        <ShelfPoemFrame
          position={[isPortrait ? 0.28 : 0.14, 0.045, -0.09]}
          onSelect={onOpenPoem}
        />
        <ShelfVase position={[isPortrait ? -1.25 : -0.28, 0.045, -0.03]} />

        {/* True-to-size midnight-green Philadelphia Eagles cap with official logo */}
        <EaglesCap position={[isPortrait ? 0.84 : 0.92, 0.045, 0.02]} />

        {/* Terracotta plant & glowing amber candle */}
        <ShelfFlytrap position={[1.64, 0.045, -0.02]} />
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
