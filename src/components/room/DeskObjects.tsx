"use client";

import { useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { SITE_PROFILE } from "@/content/site";
import {
  createBookSpineTexture,
  createMacScreenTexture,
  createPageBlockTexture,
  createPenBadgeTexture,
} from "./roomTextures";

interface DeskObjectsProps {
  isSpeaking: boolean;
  onToggleSpeaker: () => void;
  onOpenStickyNote: () => void;
  onOpenEssays: () => void;
  onOpenBard: () => void;
  onOpenWorldwatch: () => void;
  onOpenSegway: () => void;
}

/**
 * Sleek brushed silver-aluminum MacBook Pro with sculpted keycaps,
 * recessed trackpad, thin bezel, and clickable Play welcome button on screen.
 */
function MacBook({
  isSpeaking,
  onToggleSpeaker,
}: {
  isSpeaking: boolean;
  onToggleSpeaker: () => void;
}) {
  const screenTex = useMemo(() => createMacScreenTexture(), []);
  const [hovered, setHovered] = useState(false);

  return (
    <group position={[0, 0.018, 0.02]}>
      {/* Unibody brushed silver-aluminum base (higher roughness prevents harsh glare blobs) */}
      <RoundedBox
        args={[1.64, 0.044, 1.12]}
        radius={0.016}
        smoothness={4}
        position={[0, 0.022, 0.08]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color="#cfd5dc" roughness={0.38} metalness={0.76} />
      </RoundedBox>

      {/* Subtle rubber feet */}
      {[
        [-0.72, -0.4],
        [0.72, -0.4],
        [-0.72, 0.56],
        [0.72, 0.56],
      ].map(([fx, fz], i) => (
        <mesh key={i} position={[fx, 0.002, fz]}>
          <cylinderGeometry args={[0.045, 0.045, 0.008, 16]} />
          <meshStandardMaterial color="#25282e" roughness={0.8} />
        </mesh>
      ))}

      {/* Recessed dark keyboard well */}
      <RoundedBox
        args={[1.38, 0.008, 0.52]}
        radius={0.006}
        smoothness={2}
        position={[0, 0.044, -0.06]}
      >
        <meshStandardMaterial color="#1f2329" roughness={0.65} metalness={0.2} />
      </RoundedBox>

      {/* Sculpted macOS keycap rows */}
      {[0, 1, 2, 3, 4].map((row) => (
        <group key={row} position={[0, 0.05, -0.26 + row * 0.095]}>
          {Array.from({ length: row === 4 ? 7 : 13 }).map((_, col) => {
            const isSpace = row === 4 && col === 3;
            const w = isSpace ? 0.44 : row === 4 ? 0.11 : 0.084;
            const x =
              row === 4
                ? [-0.56, -0.42, -0.28, 0, 0.28, 0.42, 0.56][col]
                : -0.6 + col * 0.1;
            return (
              <mesh key={col} position={[x, 0, 0]}>
                <boxGeometry args={[w, 0.009, 0.072]} />
                <meshStandardMaterial color="#15181e" roughness={0.55} />
              </mesh>
            );
          })}
        </group>
      ))}

      {/* Speaker grilles flanking keyboard */}
      {[-0.75, 0.75].map((sx, i) => (
        <mesh key={i} position={[sx, 0.045, -0.06]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.075, 0.46]} />
          <meshStandardMaterial color="#8d95a0" roughness={0.5} metalness={0.6} />
        </mesh>
      ))}

      {/* Recessed glass Force Touch trackpad */}
      <RoundedBox
        args={[0.56, 0.004, 0.34]}
        radius={0.008}
        smoothness={3}
        position={[0, 0.045, 0.41]}
      >
        <meshStandardMaterial color="#c8cfd8" roughness={0.18} metalness={0.78} />
      </RoundedBox>

      {/* Dark matte display hinge */}
      <mesh position={[0, 0.052, -0.46]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.018, 0.018, 1.18, 16]} />
        <meshStandardMaterial color="#1c2026" roughness={0.5} metalness={0.4} />
      </mesh>

      {/* Open ultra-thin aluminum display lid */}
      <group position={[0, 0.055, -0.46]} rotation={[-0.16, 0, 0]}>
        <RoundedBox
          args={[1.64, 1.06, 0.026]}
          radius={0.016}
          smoothness={4}
          position={[0, 0.53, 0]}
          castShadow
        >
          <meshStandardMaterial color="#d9dfe6" roughness={0.2} metalness={0.86} />
        </RoundedBox>

        {/* Glossy black edge-to-edge glass bezel */}
        <RoundedBox
          args={[1.59, 1.01, 0.008]}
          radius={0.01}
          smoothness={3}
          position={[0, 0.53, 0.012]}
        >
          <meshStandardMaterial color="#0b0d11" roughness={0.12} metalness={0.2} />
        </RoundedBox>

        {/* Crisp luminous Retina screen — click to play welcome greeting */}
        <mesh
          position={[0, 0.535, 0.018]}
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
            onToggleSpeaker();
          }}
        >
          <planeGeometry args={[1.52, 0.94]} />
          <meshBasicMaterial map={screenTex} toneMapped={false} />
        </mesh>

        {/* Subtle playing indicator glow dot on top-left of bezel */}
        {isSpeaking && (
          <mesh position={[-0.68, 0.98, 0.022]}>
            <circleGeometry args={[0.018, 16]} />
            <meshBasicMaterial color="#ff9d3b" toneMapped={false} />
          </mesh>
        )}

        {hovered && (
          <Html position={[0, 1.15, 0.04]} center distanceFactor={6.5} style={{ pointerEvents: "none" }}>
            <div className="whitespace-nowrap rounded-full border border-orange-300/40 bg-[#121820]/94 px-3 py-1 shadow-xl backdrop-blur-md">
              <div className="flex items-center gap-1.5 text-[11px]">
                <span className="h-1.5 w-1.5 rounded-full bg-orange-400" />
                <span className="font-medium text-white">
                  {isSpeaking ? "Stop welcome" : "Play welcome"}
                </span>
              </div>
            </div>
          </Html>
        )}

        {/* Tiny camera notch indicator */}
        <mesh position={[0, 1.015, 0.019]}>
          <circleGeometry args={[0.01, 14]} />
          <meshBasicMaterial color="#1e2a38" />
        </mesh>
      </group>
    </group>
  );
}

/**
 * Gleaming ceramic-white & mint wheeled Segway robot cruising smoothly in a
 * self-balancing oval loop on the right side of the desk with spinning wheels.
 * Clicking opens Om's "I built a Segway as a kid" YouTube popup.
 */
function ToyRobot({ onSelect }: { onSelect: () => void }) {
  const [hovered, setHovered] = useState(false);
  const rootRef = useRef<THREE.Group>(null);
  const bodyRef = useRef<THREE.Group>(null);
  const wheelLRef = useRef<THREE.Group>(null);
  const wheelRRef = useRef<THREE.Group>(null);
  const phaseRef = useRef(0);

  useFrame((_, delta) => {
    // Pause gently on hover so it's effortless to click
    if (!hovered) {
      phaseRef.current += delta * 0.72;
    }
    const a = phaseRef.current;

    // Smooth oval loop strictly in the clear corridor between MacBook (x <= 0.82) and Mug/StickyNotes (x >= 1.90)
    const cx = 1.4;
    const cz = 0.22;
    const rx = 0.17;
    const rz = 0.3;
    const x = cx + Math.cos(a) * rx;
    const z = cz + Math.sin(a) * rz;

    // Tangent direction of travel along the oval
    const dx = -Math.sin(a) * rx;
    const dz = Math.cos(a) * rz;
    const heading = Math.atan2(dx, dz);

    if (rootRef.current) {
      rootRef.current.position.set(x, 0.018, z);
      rootRef.current.rotation.y = heading;
    }
    if (bodyRef.current) {
      // Self-balancing forward lean + subtle turn bank
      bodyRef.current.rotation.x = hovered ? 0 : 0.08 + Math.sin(a * 2) * 0.03;
      bodyRef.current.rotation.z = hovered ? 0 : 0.06;
    }
    if (!hovered) {
      const spin = delta * 3.8;
      if (wheelLRef.current) wheelLRef.current.rotation.x += spin;
      if (wheelRRef.current) wheelRRef.current.rotation.x += spin;
    }
  });

  return (
    <group
      ref={rootRef}
      position={[1.4, 0.018, 0.22]}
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
      {/* Left & Right sculpted Segway wheels that spin as it rolls */}
      <group ref={wheelLRef} position={[-0.22, 0.14, 0]}>
        <group rotation={[0, 0, Math.PI / 2]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.14, 0.14, 0.072, 28]} />
            <meshStandardMaterial color="#23272e" roughness={0.75} />
          </mesh>
          <mesh>
            <cylinderGeometry args={[0.088, 0.088, 0.078, 24]} />
            <meshStandardMaterial color="#dce2e8" roughness={0.22} metalness={0.85} />
          </mesh>
          <mesh position={[0.04, 0, 0]}>
            <boxGeometry args={[0.02, 0.084, 0.02]} />
            <meshStandardMaterial color="#47a076" roughness={0.3} />
          </mesh>
        </group>
      </group>
      <group ref={wheelRRef} position={[0.22, 0.14, 0]}>
        <group rotation={[0, 0, Math.PI / 2]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.14, 0.14, 0.072, 28]} />
            <meshStandardMaterial color="#23272e" roughness={0.75} />
          </mesh>
          <mesh>
            <cylinderGeometry args={[0.088, 0.088, 0.078, 24]} />
            <meshStandardMaterial color="#dce2e8" roughness={0.22} metalness={0.85} />
          </mesh>
          <mesh position={[0.04, 0, 0]}>
            <boxGeometry args={[0.02, 0.084, 0.02]} />
            <meshStandardMaterial color="#47a076" roughness={0.3} />
          </mesh>
        </group>
      </group>

      <group ref={bodyRef}>
        {/* Ceramic-white enamel rounded torso with clearcoat */}
        <RoundedBox
          args={[0.37, 0.33, 0.27]}
          radius={0.075}
          smoothness={5}
          position={[0, 0.25, 0]}
          castShadow
          receiveShadow
        >
          <meshPhysicalMaterial
            color={hovered ? "#ffffff" : "#f5f1e8"}
            roughness={0.18}
            metalness={0.08}
            clearcoat={0.9}
            clearcoatRoughness={0.12}
          />
        </RoundedBox>

        {/* Mint-emerald accent belly band */}
        <RoundedBox
          args={[0.38, 0.055, 0.278]}
          radius={0.02}
          smoothness={3}
          position={[0, 0.135, 0]}
        >
          <meshStandardMaterial color="#3d9970" roughness={0.32} metalness={0.1} />
        </RoundedBox>

        {/* Glossy obsidian face visor */}
        <RoundedBox
          args={[0.27, 0.15, 0.036]}
          radius={0.035}
          smoothness={4}
          position={[0, 0.285, 0.128]}
        >
          <meshStandardMaterial color="#141820" roughness={0.12} metalness={0.3} />
        </RoundedBox>

        {/* Expressive glowing amber eyes */}
        {[-0.062, 0.062].map((ex, i) => (
          <mesh key={i} position={[ex, 0.29, 0.15]}>
            <circleGeometry args={[0.026, 20]} />
            <meshBasicMaterial color={hovered ? "#ffe296" : "#ffba47"} toneMapped={false} />
          </mesh>
        ))}

        {/* Brushed chrome antenna with glowing tangerine orb */}
        <mesh position={[0, 0.455, 0]}>
          <cylinderGeometry args={[0.011, 0.014, 0.11, 12]} />
          <meshStandardMaterial color="#d8dfe6" roughness={0.2} metalness={0.9} />
        </mesh>
        <mesh position={[0, 0.525, 0]}>
          <sphereGeometry args={[0.032, 18, 18]} />
          <meshStandardMaterial
            color="#ff993b"
            emissive="#ff8c28"
            emissiveIntensity={hovered ? 1.5 : 0.7}
            roughness={0.25}
          />
        </mesh>
      </group>

      {hovered && (
        <Html position={[0, 0.72, 0]} center distanceFactor={6.5} style={{ pointerEvents: "none" }}>
          <div className="whitespace-nowrap rounded-full border border-emerald-300/40 bg-[#121820]/92 px-3 py-1 shadow-xl backdrop-blur-md">
            <div className="flex items-center gap-1.5 text-[11px]">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
              <span className="font-medium text-white">Segway Robot</span>
              <span className="text-slate-300/80">· Watch video</span>
            </div>
          </div>
        </Html>
      )}
    </group>
  );
}

/**
 * Tactile terracotta linen notebook with cream elastic band & brass fountain pen -> /essays.
 */
function EssaysNotebook({ onSelect }: { onSelect: () => void }) {
  const [hovered, setHovered] = useState(false);
  const groupRef = useRef<THREE.Group>(null);
  const pageTex = useMemo(() => createPageBlockTexture(), []);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const t = Math.min(1, delta * 8);
    groupRef.current.position.y = THREE.MathUtils.lerp(
      groupRef.current.position.y,
      hovered ? 0.05 : 0.018,
      t
    );
  });

  return (
    <group
      ref={groupRef}
      position={[-1.78, 0.018, 0.36]}
      rotation={[0, 0.14, 0]}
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
      {/* Bottom & top terracotta cloth covers */}
      <RoundedBox args={[0.74, 0.014, 0.94]} radius={0.008} smoothness={3} position={[0, 0.008, 0]} castShadow receiveShadow>
        <meshStandardMaterial color={hovered ? "#d66847" : "#c45b3b"} roughness={0.68} />
      </RoundedBox>
      <RoundedBox args={[0.74, 0.014, 0.94]} radius={0.008} smoothness={3} position={[0, 0.068, 0]} castShadow receiveShadow>
        <meshStandardMaterial color={hovered ? "#d66847" : "#c45b3b"} roughness={0.68} />
      </RoundedBox>
      {/* Recessed cream paper block */}
      <mesh position={[0.015, 0.038, 0]} castShadow>
        <boxGeometry args={[0.69, 0.048, 0.9]} />
        <meshStandardMaterial map={pageTex} roughness={0.85} />
      </mesh>
      {/* Rounded cloth spine */}
      <mesh position={[-0.365, 0.038, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.037, 0.037, 0.94, 16]} />
        <meshStandardMaterial color="#a8482c" roughness={0.7} />
      </mesh>
      {/* Cream elastic bookmark band */}
      <mesh position={[0.24, 0.04, 0]}>
        <boxGeometry args={[0.032, 0.078, 0.955]} />
        <meshStandardMaterial color="#efe6d5" roughness={0.75} />
      </mesh>

      {/* Sleek emerald & brass fountain pen resting across the notebook */}
      <group position={[0.04, 0.095, -0.04]} rotation={[0, -0.32, Math.PI / 2]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.022, 0.02, 0.62, 18]} />
          <meshStandardMaterial color="#1f5440" roughness={0.28} metalness={0.3} />
        </mesh>
        <mesh position={[0, 0.35, 0]}>
          <coneGeometry args={[0.02, 0.1, 16]} />
          <meshStandardMaterial color="#e0b566" roughness={0.22} metalness={0.9} />
        </mesh>
        <mesh position={[0, 0.08, 0]}>
          <cylinderGeometry args={[0.025, 0.025, 0.028, 18]} />
          <meshStandardMaterial color="#e0b566" roughness={0.22} metalness={0.9} />
        </mesh>
      </group>

      {hovered && (
        <Html position={[0, 0.32, 0]} center distanceFactor={6.5} style={{ pointerEvents: "none" }}>
          <div className="whitespace-nowrap rounded-full border border-amber-300/40 bg-[#121820]/92 px-3 py-1 shadow-xl backdrop-blur-md">
            <div className="flex items-center gap-1.5 text-[11px]">
              <span className="h-1.5 w-1.5 rounded-full bg-orange-400" />
              <span className="font-medium text-white">Essays</span>
              <span className="text-slate-300/80">· Notebook</span>
            </div>
          </div>
        </Html>
      )}
    </group>
  );
}

/**
 * Handcrafted lathe-turned emerald stoneware mug with curved ergonomic handle,
 * hollow glazed interior, and unglazed clay foot ring holding clickable X & LinkedIn pens.
 */
function BrandedPenCup() {
  const [hoveredPen, setHoveredPen] = useState<"x" | "linkedin" | null>(null);

  const xBadge = useMemo(() => createPenBadgeTexture("𝕏", "#14171c", "#ffffff"), []);
  const liBadge = useMemo(() => createPenBadgeTexture("in", "#0a66c2", "#ffffff"), []);

  // Lathe-turned sculpted ceramic mug profile (real wall thickness & curved taper)
  const mugGeo = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.0, 0.03),
      new THREE.Vector2(0.155, 0.03),
      new THREE.Vector2(0.175, 0.06),
      new THREE.Vector2(0.205, 0.22),
      new THREE.Vector2(0.21, 0.41),
      new THREE.Vector2(0.2, 0.46),
      new THREE.Vector2(0.182, 0.465),
      new THREE.Vector2(0.174, 0.44),
      new THREE.Vector2(0.168, 0.08),
      new THREE.Vector2(0.0, 0.07),
    ];
    return new THREE.LatheGeometry(pts, 48);
  }, []);

  // Sculpted curved ceramic handle
  const handleGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.19, 0.37, 0),
      new THREE.Vector3(0.31, 0.36, 0),
      new THREE.Vector3(0.33, 0.23, 0),
      new THREE.Vector3(0.29, 0.12, 0),
      new THREE.Vector3(0.175, 0.11, 0),
    ]);
    return new THREE.TubeGeometry(curve, 28, 0.024, 14, false);
  }, []);

  const openExternal = (url: string) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <group position={[2.18, 0.018, -0.46]} rotation={[0, -0.25, 0]}>
      {/* Unglazed speckled stoneware foot ring */}
      <mesh position={[0, 0.02, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.162, 0.155, 0.04, 36]} />
        <meshStandardMaterial color="#b8a58e" roughness={0.88} />
      </mesh>
      {/* Kiln-fired glossy emerald stoneware mug body */}
      <mesh geometry={mugGeo} castShadow receiveShadow>
        <meshPhysicalMaterial
          color="#17593d"
          roughness={0.14}
          metalness={0.04}
          clearcoat={1}
          clearcoatRoughness={0.07}
        />
      </mesh>
      {/* Sculpted curved ceramic handle */}
      <mesh geometry={handleGeo} castShadow>
        <meshPhysicalMaterial
          color="#17593d"
          roughness={0.14}
          metalness={0.04}
          clearcoat={1}
          clearcoatRoughness={0.07}
        />
      </mesh>
      {/* Subtle satin cream drip-glaze lip */}
      <mesh position={[0, 0.46, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.191, 0.013, 16, 48]} />
        <meshPhysicalMaterial color="#ece2d0" roughness={0.18} clearcoat={0.85} />
      </mesh>

      {/* X-branded pen */}
      <group
        position={[-0.06, 0.46, 0.02]}
        rotation={[0.08, 0, 0.16]}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHoveredPen("x");
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          setHoveredPen(null);
          document.body.style.cursor = "auto";
        }}
        onClick={(e) => {
          e.stopPropagation();
          openExternal(SITE_PROFILE.links.x);
        }}
      >
        <mesh position={[0, hoveredPen === "x" ? 0.14 : 0.08, 0]} castShadow>
          <cylinderGeometry args={[0.03, 0.026, 0.62, 18]} />
          <meshStandardMaterial color="#1a1e26" roughness={0.25} metalness={0.5} />
        </mesh>
        <group position={[0, hoveredPen === "x" ? 0.48 : 0.42, 0]}>
          <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.095, 0.095, 0.026, 28]} />
            <meshStandardMaterial color="#181c24" roughness={0.25} metalness={0.4} />
          </mesh>
          <mesh position={[0, 0, 0.015]}>
            <circleGeometry args={[0.088, 28]} />
            <meshBasicMaterial map={xBadge} toneMapped={false} />
          </mesh>
        </group>

        {hoveredPen === "x" && (
          <Html position={[0, 0.72, 0]} center distanceFactor={6.5} style={{ pointerEvents: "none" }}>
            <div className="whitespace-nowrap rounded-full border border-white/25 bg-[#121820]/95 px-3 py-1 shadow-xl backdrop-blur-md">
              <span className="text-[11px] font-medium text-white">X · @omsuchak</span>
            </div>
          </Html>
        )}
      </group>

      {/* LinkedIn-branded pen */}
      <group
        position={[0.075, 0.46, -0.02]}
        rotation={[-0.06, 0, -0.19]}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHoveredPen("linkedin");
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          setHoveredPen(null);
          document.body.style.cursor = "auto";
        }}
        onClick={(e) => {
          e.stopPropagation();
          openExternal(SITE_PROFILE.links.linkedin);
        }}
      >
        <mesh position={[0, hoveredPen === "linkedin" ? 0.14 : 0.08, 0]} castShadow>
          <cylinderGeometry args={[0.03, 0.026, 0.62, 18]} />
          <meshStandardMaterial color="#0a66c2" roughness={0.25} metalness={0.3} />
        </mesh>
        <group position={[0, hoveredPen === "linkedin" ? 0.48 : 0.42, 0]}>
          <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.095, 0.095, 0.026, 28]} />
            <meshStandardMaterial color="#0a66c2" roughness={0.25} metalness={0.3} />
          </mesh>
          <mesh position={[0, 0, 0.015]}>
            <circleGeometry args={[0.088, 28]} />
            <meshBasicMaterial map={liBadge} toneMapped={false} />
          </mesh>
        </group>

        {hoveredPen === "linkedin" && (
          <Html position={[0, 0.72, 0]} center distanceFactor={6.5} style={{ pointerEvents: "none" }}>
            <div className="whitespace-nowrap rounded-full border border-sky-400/40 bg-[#121820]/95 px-3 py-1 shadow-xl backdrop-blur-md">
              <span className="text-[11px] font-medium text-sky-100">LinkedIn · /in/omsuchak</span>
            </div>
          </Html>
        )}
      </group>
    </group>
  );
}

/**
 * Cloth-bound hardcover art/design book with overhanging boards,
 * recessed striated paper block, rounded spine, and foil typography.
 */
function HardcoverBook({
  label,
  subtitle,
  y,
  rotY,
  width,
  depth,
  thickness,
  bgHex,
  textHex,
  accentHex,
  onSelect,
}: {
  label: string;
  subtitle: string;
  y: number;
  rotY: number;
  width: number;
  depth: number;
  thickness: number;
  bgHex: string;
  textHex: string;
  accentHex: string;
  onSelect: () => void;
}) {
  const [hovered, setHovered] = useState(false);
  const groupRef = useRef<THREE.Group>(null);

  const spineTex = useMemo(
    () => createBookSpineTexture(label, bgHex, textHex, accentHex),
    [label, bgHex, textHex, accentHex]
  );
  const pageTex = useMemo(() => createPageBlockTexture(), []);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const t = Math.min(1, delta * 9);
    const targetZ = hovered ? 0.14 : 0;
    groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, targetZ, t);
  });

  const boardH = 0.018;
  const pageH = thickness - boardH * 2;

  return (
    <group
      ref={groupRef}
      position={[0, y, 0]}
      rotation={[0, rotY, 0]}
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
      {/* Top & bottom overhanging cloth cover boards */}
      <RoundedBox
        args={[width, boardH, depth]}
        radius={0.006}
        smoothness={3}
        position={[0, thickness / 2 - boardH / 2, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color={bgHex} roughness={0.62} />
      </RoundedBox>
      <RoundedBox
        args={[width, boardH, depth]}
        radius={0.006}
        smoothness={3}
        position={[0, -thickness / 2 + boardH / 2, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color={bgHex} roughness={0.62} />
      </RoundedBox>

      {/* Recessed striated cream paper block */}
      <mesh position={[0, 0, -0.015]} castShadow>
        <boxGeometry args={[width - 0.06, pageH, depth - 0.05]} />
        <meshStandardMaterial map={pageTex} roughness={0.86} />
      </mesh>

      {/* Crisp titled cloth spine facing the viewer */}
      <mesh position={[0, 0, depth / 2 - 0.004]}>
        <boxGeometry args={[width - 0.008, thickness - 0.004, 0.016]} />
        <meshStandardMaterial map={spineTex} roughness={0.55} />
      </mesh>

      {hovered && (
        <Html position={[0, thickness * 0.9, depth * 0.55]} center distanceFactor={6.5} style={{ pointerEvents: "none" }}>
          <div className="whitespace-nowrap rounded-full border border-white/25 bg-[#121820]/94 px-3 py-1 shadow-xl backdrop-blur-md">
            <div className="flex items-center gap-1.5 text-[11px]">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span className="font-medium text-white">{label}</span>
              <span className="text-slate-300/80">· {subtitle}</span>
            </div>
          </div>
        </Html>
      )}
    </group>
  );
}

function ProjectBookStack({
  onOpenBard,
  onOpenWorldwatch,
}: {
  onOpenBard: () => void;
  onOpenWorldwatch: () => void;
}) {
  return (
    <group position={[-0.86, 1.606, -1.12]} rotation={[0, 0.04, 0]}>
      <HardcoverBook
        label="more"
        subtitle="GitHub"
        y={0.095}
        rotY={0.02}
        width={1.12}
        depth={0.46}
        thickness={0.185}
        bgHex="#26476b"
        textHex="#f5f1e6"
        accentHex="#e0b566"
        onSelect={() => window.open(SITE_PROFILE.links.github, "_blank", "noopener,noreferrer")}
      />
      <HardcoverBook
        label="WorldWatch"
        subtitle="/worldwatch"
        y={0.28}
        rotY={-0.02}
        width={1.06}
        depth={0.44}
        thickness={0.185}
        bgHex="#b84a32"
        textHex="#fbf7ee"
        accentHex="#f0c878"
        onSelect={onOpenWorldwatch}
      />
      <HardcoverBook
        label="Bard"
        subtitle="/bard"
        y={0.46}
        rotY={0.03}
        width={1.0}
        depth={0.42}
        thickness={0.175}
        bgHex="#1f5c45"
        textHex="#faf6ec"
        accentHex="#e8c374"
        onSelect={onOpenBard}
      />
    </group>
  );
}

/**
 * Cheerful canary-yellow sticky note pad on the desk — clicks to leave Om a note.
 */
function StickyNotesPad({ onSelect }: { onSelect: () => void }) {
  const [hovered, setHovered] = useState(false);
  const topSheetRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (!topSheetRef.current) return;
    const t = Math.min(1, delta * 9);
    const targetRotX = hovered ? -0.14 : -0.03;
    const targetY = hovered ? 0.072 : 0.056;
    topSheetRef.current.rotation.x = THREE.MathUtils.lerp(topSheetRef.current.rotation.x, targetRotX, t);
    topSheetRef.current.position.y = THREE.MathUtils.lerp(topSheetRef.current.position.y, targetY, t);
  });

  return (
    <group
      position={[2.24, 0.018, 0.54]}
      rotation={[0, -0.18, 0]}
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
      <RoundedBox args={[0.46, 0.052, 0.46]} radius={0.008} smoothness={2} position={[0, 0.026, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#f2c94c" roughness={0.72} />
      </RoundedBox>

      <mesh ref={topSheetRef} position={[0, 0.056, 0]} rotation={[-0.03, 0, 0]} castShadow>
        <boxGeometry args={[0.46, 0.006, 0.46]} />
        <meshStandardMaterial
          color={hovered ? "#ffe57a" : "#fad859"}
          roughness={0.68}
        />
      </mesh>

      {[-0.09, 0.0, 0.09].map((lz, i) => (
        <mesh key={i} position={[-0.03 + i * 0.01, 0.064, lz]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.28 - i * 0.04, 0.014]} />
          <meshBasicMaterial color="#6b5012" transparent opacity={0.42} />
        </mesh>
      ))}

      {hovered && (
        <Html position={[0, 0.3, 0]} center distanceFactor={6.5} style={{ pointerEvents: "none" }}>
          <div className="whitespace-nowrap rounded-full border border-yellow-300/45 bg-[#121820]/94 px-3 py-1 shadow-xl backdrop-blur-md">
            <div className="flex items-center gap-1.5 text-[11px]">
              <span className="h-1.5 w-1.5 rounded-full bg-yellow-300" />
              <span className="font-medium text-white">Sticky Notes</span>
              <span className="text-slate-300/80">· Write to Om</span>
            </div>
          </div>
        </Html>
      )}
    </group>
  );
}

export function DeskObjects({
  isSpeaking,
  onToggleSpeaker,
  onOpenStickyNote,
  onOpenEssays,
  onOpenBard,
  onOpenWorldwatch,
  onOpenSegway,
}: DeskObjectsProps) {
  return (
    <group>
      <MacBook isSpeaking={isSpeaking} onToggleSpeaker={onToggleSpeaker} />
      <ToyRobot onSelect={onOpenSegway} />
      <EssaysNotebook onSelect={onOpenEssays} />
      <BrandedPenCup />
      <StickyNotesPad onSelect={onOpenStickyNote} />
      <ProjectBookStack onOpenBard={onOpenBard} onOpenWorldwatch={onOpenWorldwatch} />
    </group>
  );
}
