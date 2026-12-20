"use client";

import { useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { SITE_PROFILE } from "@/content/site";
import {
  createBookSpineTexture,
  createMacScreenTexture,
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
 * Crisp aluminum MacBook open on the desk displaying "Welcome to Om's room".
 */
function MacBook() {
  const screenTex = useMemo(() => createMacScreenTexture(), []);

  return (
    <group position={[0.02, 0.016, -0.14]}>
      {/* Aluminum unibody base */}
      <RoundedBox args={[1.64, 0.042, 1.12]} radius={0.018} smoothness={4} position={[0, 0.021, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#cfd5df" roughness={0.28} metalness={0.82} />
      </RoundedBox>

      {/* Recessed matte-black keyboard deck */}
      <mesh position={[0, 0.043, -0.09]}>
        <boxGeometry args={[1.38, 0.006, 0.56]} />
        <meshStandardMaterial color="#181b22" roughness={0.85} />
      </mesh>
      {/* Subtle glass trackpad */}
      <mesh position={[0, 0.043, 0.32]}>
        <boxGeometry args={[0.52, 0.004, 0.32]} />
        <meshStandardMaterial color="#b8c0cc" roughness={0.22} metalness={0.75} />
      </mesh>

      {/* Right-side USB-C port visual socket */}
      <mesh position={[0.822, 0.022, -0.12]}>
        <boxGeometry args={[0.01, 0.012, 0.045]} />
        <meshStandardMaterial color="#111318" />
      </mesh>

      {/* Hinged Lid + Glowing Screen */}
      <group position={[0, 0.042, -0.54]} rotation={[-0.2, 0, 0]}>
        {/* Aluminum lid backplate */}
        <RoundedBox args={[1.64, 1.06, 0.028]} radius={0.014} smoothness={4} position={[0, 0.53, -0.014]} castShadow>
          <meshStandardMaterial color="#cfd5df" roughness={0.26} metalness={0.84} />
        </RoundedBox>
        {/* Black glass screen bezel */}
        <mesh position={[0, 0.53, 0.002]}>
          <planeGeometry args={[1.56, 0.99]} />
          <meshStandardMaterial color="#0b0c10" roughness={0.18} metalness={0.4} />
        </mesh>
        {/* High-res glowing display: "Welcome to Om's room" */}
        <mesh position={[0, 0.535, 0.005]}>
          <planeGeometry args={[1.48, 0.92]} />
          <meshBasicMaterial map={screenTex} toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
}

/**
 * Cute Nintendo-clean wheeled toy robot plugged into the MacBook via a curved USB cable.
 * Clicking opens the "I built a Segway as a kid" video popup.
 */
function ToyRobot({ onSelect }: { onSelect: () => void }) {
  const [hovered, setHovered] = useState(false);
  const bodyRef = useRef<THREE.Group>(null);

  // Smooth USB cable curve running from the MacBook's right USB-C port into the toy robot
  const cableGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.84, 0.036, -0.26),
      new THREE.Vector3(1.06, 0.025, -0.24),
      new THREE.Vector3(1.18, 0.025, -0.06),
      new THREE.Vector3(1.22, 0.14, 0.08),
    ]);
    return new THREE.TubeGeometry(curve, 32, 0.012, 10, false);
  }, []);

  useFrame(({ clock }, delta) => {
    if (!bodyRef.current) return;
    const t = Math.min(1, delta * 9);
    const bob = hovered ? 0.055 + Math.sin(clock.getElapsedTime() * 5) * 0.012 : 0;
    bodyRef.current.position.y = THREE.MathUtils.lerp(bodyRef.current.position.y, bob, t);
    const tilt = hovered ? -0.08 : 0;
    bodyRef.current.rotation.z = THREE.MathUtils.lerp(bodyRef.current.rotation.z, tilt, t);
  });

  return (
    <group>
      {/* Physical USB cable connecting Mac to Toy Robot */}
      <mesh geometry={cableGeo} castShadow>
        <meshStandardMaterial color="#232833" roughness={0.65} metalness={0.2} />
      </mesh>
      {/* USB-C connector plug at the Mac */}
      <mesh position={[0.85, 0.036, -0.26]}>
        <boxGeometry args={[0.055, 0.02, 0.032]} />
        <meshStandardMaterial color="#181c24" roughness={0.4} metalness={0.5} />
      </mesh>

      {/* Interactive Wheeled Toy Robot */}
      <group
        position={[1.3, 0.016, 0.16]}
        rotation={[0, -0.45, 0]}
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
        <group ref={bodyRef}>
          {/* Twin chunky tactile rubber wheels + aluminum rims */}
          {[-0.21, 0.21].map((wx, i) => (
            <group key={i} position={[wx, 0.145, 0]}>
              <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
                <cylinderGeometry args={[0.145, 0.145, 0.075, 28]} />
                <meshStandardMaterial color="#181c24" roughness={0.85} />
              </mesh>
              <mesh rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.088, 0.088, 0.082, 24]} />
                <meshStandardMaterial
                  color={hovered ? "#f5c47a" : "#d0d7e2"}
                  roughness={0.25}
                  metalness={0.85}
                />
              </mesh>
              <mesh rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.032, 0.032, 0.088, 16]} />
                <meshStandardMaterial color="#f48a1d" roughness={0.35} />
              </mesh>
            </group>
          ))}

          {/* Sculpted rounded cream/slate robot body */}
          <RoundedBox args={[0.32, 0.34, 0.24]} radius={0.07} smoothness={4} position={[0, 0.27, 0]} castShadow>
            <meshStandardMaterial color="#e8dfd2" roughness={0.38} metalness={0.1} />
          </RoundedBox>

          {/* Dark glossy face visor */}
          <RoundedBox args={[0.25, 0.13, 0.04]} radius={0.035} smoothness={4} position={[0, 0.32, 0.11]}>
            <meshStandardMaterial color="#12151e" roughness={0.15} metalness={0.6} />
          </RoundedBox>

          {/* Two warm glowing amber robot eyes */}
          {[-0.055, 0.055].map((ex, i) => (
            <mesh key={i} position={[ex, 0.32, 0.132]}>
              <circleGeometry args={[0.024, 16]} />
              <meshBasicMaterial color={hovered ? "#fff0c8" : "#ffaa3d"} toneMapped={false} />
            </mesh>
          ))}

          {/* Cute brass antenna on top */}
          <mesh position={[0, 0.49, 0]}>
            <cylinderGeometry args={[0.009, 0.012, 0.12, 10]} />
            <meshStandardMaterial color="#c89548" roughness={0.3} metalness={0.85} />
          </mesh>
          <mesh position={[0, 0.56, 0]}>
            <sphereGeometry args={[0.028, 16, 16]} />
            <meshBasicMaterial color="#ffaa3d" toneMapped={false} />
          </mesh>
        </group>

        {hovered && (
          <Html position={[0, 0.82, 0]} center distanceFactor={6.5} style={{ pointerEvents: "none" }}>
            <div className="whitespace-nowrap rounded-full border border-amber-300/40 bg-[#140b08]/92 px-3 py-1 shadow-xl backdrop-blur-md">
              <div className="flex items-center gap-1.5 text-[11px]">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                <span className="font-medium text-amber-50">Segway Bot</span>
                <span className="text-amber-200/60">· Watch video</span>
              </div>
            </div>
          </Html>
        )}
      </group>
    </group>
  );
}

/**
 * Bound leather notebook & fountain pen on the desk — clicks through to /essays.
 */
function EssaysNotebook({ onSelect }: { onSelect: () => void }) {
  const [hovered, setHovered] = useState(false);
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const t = Math.min(1, delta * 9);
    groupRef.current.position.y = THREE.MathUtils.lerp(
      groupRef.current.position.y,
      hovered ? 0.045 : 0,
      t
    );
  });

  return (
    <group
      position={[-1.08, 0.016, 0.56]}
      rotation={[0, 0.18, 0]}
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
      <group ref={groupRef}>
        {/* Cream page block */}
        <RoundedBox args={[0.72, 0.056, 0.96]} radius={0.01} smoothness={2} position={[0.015, 0.036, 0]} castShadow>
          <meshStandardMaterial color="#f2e6d0" roughness={0.85} />
        </RoundedBox>
        {/* Warm rust-leather hardcover */}
        <RoundedBox args={[0.76, 0.016, 1.0]} radius={0.012} smoothness={3} position={[0, 0.068, 0]} castShadow>
          <meshStandardMaterial
            color={hovered ? "#993c1e" : "#782c16"}
            roughness={0.62}
            metalness={0.08}
          />
        </RoundedBox>
        <RoundedBox args={[0.76, 0.016, 1.0]} radius={0.012} smoothness={3} position={[0, 0.008, 0]}>
          <meshStandardMaterial color="#622312" roughness={0.65} />
        </RoundedBox>
        {/* Spine wrap */}
        <RoundedBox args={[0.04, 0.076, 1.0]} radius={0.012} smoothness={3} position={[-0.36, 0.038, 0]}>
          <meshStandardMaterial color="#5e2110" roughness={0.62} />
        </RoundedBox>
        {/* Elastic band */}
        <mesh position={[0.24, 0.04, 0]}>
          <boxGeometry args={[0.045, 0.082, 1.01]} />
          <meshStandardMaterial color="#1c1412" roughness={0.85} />
        </mesh>
        {/* Brass & matte-black fountain pen resting diagonally across notebook */}
        <group position={[0.02, 0.095, 0.02]} rotation={[0, -0.58, Math.PI / 2]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.02, 0.022, 0.72, 16]} />
            <meshStandardMaterial color="#191b22" roughness={0.3} metalness={0.5} />
          </mesh>
          {/* Brass center ring */}
          <mesh position={[0, 0.04, 0]}>
            <cylinderGeometry args={[0.024, 0.024, 0.04, 16]} />
            <meshStandardMaterial color="#e0ac58" roughness={0.25} metalness={0.9} />
          </mesh>
          {/* Gold nib cone */}
          <mesh position={[0, -0.4, 0]} rotation={[Math.PI, 0, 0]}>
            <coneGeometry args={[0.02, 0.09, 16]} />
            <meshStandardMaterial color="#e6b666" roughness={0.22} metalness={0.92} />
          </mesh>
        </group>
      </group>

      {hovered && (
        <Html position={[0, 0.36, 0]} center distanceFactor={6.5} style={{ pointerEvents: "none" }}>
          <div className="whitespace-nowrap rounded-full border border-amber-300/40 bg-[#140b08]/92 px-3 py-1 shadow-xl backdrop-blur-md">
            <div className="flex items-center gap-1.5 text-[11px]">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
              <span className="font-medium text-amber-50">Notebook</span>
              <span className="text-amber-200/60">· Essays</span>
            </div>
          </div>
        </Html>
      )}
    </group>
  );
}

/**
 * Ceramic & brass pen cup holding two distinct clickable branded pens:
 * an "X" pen (x.com/omsuchak) and a "LinkedIn" pen (linkedin.com/in/omsuchak).
 */
function BrandedPenCup() {
  const [hoveredPen, setHoveredPen] = useState<"x" | "linkedin" | null>(null);
  const xPenRef = useRef<THREE.Group>(null);
  const liPenRef = useRef<THREE.Group>(null);

  const xBadgeTex = useMemo(() => createPenBadgeTexture("X", "#0d0f14", "#ffffff"), []);
  const liBadgeTex = useMemo(() => createPenBadgeTexture("in", "#0A66C2", "#ffffff"), []);

  useFrame((_, delta) => {
    const t = Math.min(1, delta * 10);
    if (xPenRef.current) {
      xPenRef.current.position.y = THREE.MathUtils.lerp(
        xPenRef.current.position.y,
        hoveredPen === "x" ? 0.5 : 0.38,
        t
      );
    }
    if (liPenRef.current) {
      liPenRef.current.position.y = THREE.MathUtils.lerp(
        liPenRef.current.position.y,
        hoveredPen === "linkedin" ? 0.5 : 0.38,
        t
      );
    }
  });

  return (
    <group position={[2.12, 0.016, -0.32]}>
      {/* Sleek matte-espresso ceramic cup */}
      <mesh position={[0, 0.22, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.19, 0.165, 0.44, 32]} />
        <meshStandardMaterial color="#251a17" roughness={0.52} metalness={0.12} />
      </mesh>
      {/* Brushed brass rim ring */}
      <mesh position={[0, 0.44, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.186, 0.014, 14, 36]} />
        <meshStandardMaterial color="#d4a052" roughness={0.26} metalness={0.88} />
      </mesh>
      {/* Dark inner hollow */}
      <mesh position={[0, 0.435, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.17, 28]} />
        <meshStandardMaterial color="#0b0807" roughness={0.95} />
      </mesh>

      {/* X Branded Pen */}
      <group
        ref={xPenRef}
        position={[-0.065, 0.38, 0.01]}
        rotation={[0.08, 0, 0.22]}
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
          window.open(SITE_PROFILE.links.x, "_blank", "noopener,noreferrer");
        }}
      >
        {/* Matte obsidian barrel */}
        <mesh castShadow>
          <cylinderGeometry args={[0.032, 0.028, 0.62, 20]} />
          <meshStandardMaterial color="#12141a" roughness={0.32} metalness={0.55} />
        </mesh>
        {/* Chrome clip */}
        <mesh position={[0, 0.14, 0.035]}>
          <boxGeometry args={[0.014, 0.22, 0.012]} />
          <meshStandardMaterial color="#e2e8f0" roughness={0.2} metalness={0.92} />
        </mesh>
        {/* Crisp "X" emblem topper facing camera */}
        <group position={[0, 0.34, 0]}>
          <mesh>
            <cylinderGeometry args={[0.065, 0.065, 0.032, 24]} />
            <meshStandardMaterial color="#181b22" roughness={0.3} metalness={0.7} />
          </mesh>
          <mesh position={[0, 0, 0.04]} rotation={[0, 0, 0]}>
            <circleGeometry args={[0.068, 24]} />
            <meshBasicMaterial map={xBadgeTex} />
          </mesh>
          <mesh position={[0, 0.018, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[0.062, 24]} />
            <meshBasicMaterial map={xBadgeTex} />
          </mesh>
        </group>

        {hoveredPen === "x" && (
          <Html position={[-0.08, 0.56, 0]} center distanceFactor={6.5} style={{ pointerEvents: "none" }}>
            <div className="whitespace-nowrap rounded-full border border-white/25 bg-[#0c0e14]/95 px-3 py-1 shadow-xl backdrop-blur-md">
              <div className="flex items-center gap-1.5 text-[11px]">
                <span className="font-mono font-bold text-white">X</span>
                <span className="text-slate-300/75">@omsuchak</span>
              </div>
            </div>
          </Html>
        )}
      </group>

      {/* LinkedIn Branded Pen */}
      <group
        ref={liPenRef}
        position={[0.07, 0.38, 0.02]}
        rotation={[0.08, 0, -0.22]}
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
          window.open(SITE_PROFILE.links.linkedin, "_blank", "noopener,noreferrer");
        }}
      >
        {/* LinkedIn blue barrel */}
        <mesh castShadow>
          <cylinderGeometry args={[0.032, 0.028, 0.62, 20]} />
          <meshStandardMaterial color="#0A66C2" roughness={0.34} metalness={0.35} />
        </mesh>
        {/* Silver clip */}
        <mesh position={[0, 0.14, 0.035]}>
          <boxGeometry args={[0.014, 0.22, 0.012]} />
          <meshStandardMaterial color="#e2e8f0" roughness={0.2} metalness={0.92} />
        </mesh>
        {/* Crisp "in" emblem topper facing camera */}
        <group position={[0, 0.34, 0]}>
          <mesh>
            <cylinderGeometry args={[0.065, 0.065, 0.032, 24]} />
            <meshStandardMaterial color="#0A66C2" roughness={0.3} metalness={0.4} />
          </mesh>
          <mesh position={[0, 0, 0.04]}>
            <circleGeometry args={[0.068, 24]} />
            <meshBasicMaterial map={liBadgeTex} />
          </mesh>
          <mesh position={[0, 0.018, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[0.062, 24]} />
            <meshBasicMaterial map={liBadgeTex} />
          </mesh>
        </group>

        {hoveredPen === "linkedin" && (
          <Html position={[0.1, 0.56, 0]} center distanceFactor={6.5} style={{ pointerEvents: "none" }}>
            <div className="whitespace-nowrap rounded-full border border-sky-400/40 bg-[#071626]/95 px-3 py-1 shadow-xl backdrop-blur-md">
              <div className="flex items-center gap-1.5 text-[11px]">
                <span className="font-bold text-sky-400">in</span>
                <span className="text-sky-100/85">/in/omsuchak</span>
              </div>
            </div>
          </Html>
        )}
      </group>
    </group>
  );
}

interface BookItemProps {
  label: string;
  hint: string;
  y: number;
  width: number;
  height: number;
  depth: number;
  rotY: number;
  bgHex: string;
  textHex: string;
  accentHex: string;
  onClick: () => void;
}

function InteractiveBook({
  label,
  hint,
  y,
  width,
  height,
  depth,
  rotY,
  bgHex,
  textHex,
  accentHex,
  onClick,
}: BookItemProps) {
  const [hovered, setHovered] = useState(false);
  const groupRef = useRef<THREE.Group>(null);
  const spineTex = useMemo(
    () => createBookSpineTexture(label, bgHex, textHex, accentHex),
    [label, bgHex, textHex, accentHex]
  );

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const t = Math.min(1, delta * 9);
    groupRef.current.position.z = THREE.MathUtils.lerp(
      groupRef.current.position.z,
      hovered ? 0.14 : 0,
      t
    );
  });

  return (
    <group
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
        onClick();
      }}
    >
      <group ref={groupRef}>
        {/* Main cloth-bound book cover */}
        <RoundedBox args={[width, height, depth]} radius={0.018} smoothness={3} castShadow receiveShadow>
          <meshStandardMaterial color={bgHex} roughness={0.68} metalness={0.08} />
        </RoundedBox>
        {/* Cream pages visible on the right & back edges */}
        <mesh position={[0.02, 0, -0.02]}>
          <boxGeometry args={[width - 0.05, height - 0.03, depth - 0.05]} />
          <meshStandardMaterial color="#f0e4cc" roughness={0.85} />
        </mesh>
        {/* Crisp front spine facing the viewer */}
        <mesh position={[0, 0, depth / 2 + 0.002]}>
          <planeGeometry args={[width - 0.03, height - 0.016]} />
          <meshStandardMaterial
            map={spineTex}
            emissiveMap={spineTex}
            emissive="#ffffff"
            emissiveIntensity={hovered ? 0.32 : 0.12}
            roughness={0.55}
          />
        </mesh>
      </group>

      {hovered && (
        <Html position={[0, height / 2 + 0.18, depth / 2 + 0.1]} center distanceFactor={6.5} style={{ pointerEvents: "none" }}>
          <div className="whitespace-nowrap rounded-full border border-amber-300/40 bg-[#140b08]/92 px-3 py-1 shadow-xl backdrop-blur-md">
            <div className="flex items-center gap-1.5 text-[11px]">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
              <span className="font-medium text-amber-50">{label}</span>
              <span className="text-amber-200/60">· {hint}</span>
            </div>
          </div>
        </Html>
      )}
    </group>
  );
}

/**
 * Stack of 3 clickable books on the side of the desk:
 * Bard (/bard), WorldWatch (/worldwatch), and more (github.com/omsuchak).
 */
function ProjectBookStack({
  onOpenBard,
  onOpenWorldwatch,
}: {
  onOpenBard: () => void;
  onOpenWorldwatch: () => void;
}) {
  return (
    <group position={[-1.92, 0.016, 0.34]} rotation={[0, 0.28, 0]}>
      {/* Bottom book: more -> GitHub */}
      <InteractiveBook
        label="more"
        hint="github.com/omsuchak"
        y={0.09}
        width={1.12}
        height={0.18}
        depth={0.78}
        rotY={0.03}
        bgHex="#262a34"
        textHex="#f5ebd6"
        accentHex="#c89448"
        onClick={() => window.open(SITE_PROFILE.links.github, "_blank", "noopener,noreferrer")}
      />
      {/* Middle book: WorldWatch -> /worldwatch */}
      <InteractiveBook
        label="WorldWatch"
        hint="omsuchak.com/worldwatch"
        y={0.275}
        width={1.06}
        height={0.19}
        depth={0.74}
        rotY={-0.05}
        bgHex="#182a45"
        textHex="#ffe8c2"
        accentHex="#e09a42"
        onClick={onOpenWorldwatch}
      />
      {/* Top book: Bard -> /bard */}
      <InteractiveBook
        label="Bard"
        hint="omsuchak.com/bard"
        y={0.455}
        width={0.98}
        height={0.17}
        depth={0.7}
        rotY={0.04}
        bgHex="#6b2318"
        textHex="#ffefd4"
        accentHex="#e8b25c"
        onClick={onOpenBard}
      />
    </group>
  );
}

/**
 * Sleek Braun / Teenage Engineering inspired tabletop speaker with a glowing
 * amber Play button that speaks Om's welcome greeting.
 */
function DeskSpeaker({
  isSpeaking,
  onToggle,
}: {
  isSpeaking: boolean;
  onToggle: () => void;
}) {
  const [hovered, setHovered] = useState(false);
  const pulseRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!pulseRef.current) return;
    const s = isSpeaking ? 1 + 0.14 * Math.sin(clock.getElapsedTime() * 8) : 1;
    pulseRef.current.scale.set(s, s, 1);
  });

  return (
    <group
      position={[-1.18, 0.016, -0.48]}
      rotation={[0, 0.24, 0]}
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
        onToggle();
      }}
    >
      {/* Brushed dark-walnut & anodized aluminum enclosure */}
      <RoundedBox args={[0.56, 0.32, 0.26]} radius={0.045} smoothness={4} position={[0, 0.16, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#2b2420" roughness={0.4} metalness={0.35} />
      </RoundedBox>
      {/* Warm brushed champagne-brass front bezel & top trim */}
      <RoundedBox args={[0.51, 0.27, 0.016]} radius={0.03} smoothness={3} position={[0, 0.16, 0.125]}>
        <meshStandardMaterial color="#3c332d" roughness={0.45} metalness={0.4} />
      </RoundedBox>
      <RoundedBox args={[0.5, 0.018, 0.21]} radius={0.01} smoothness={3} position={[0, 0.325, 0]}>
        <meshStandardMaterial color="#d4a156" roughness={0.28} metalness={0.85} />
      </RoundedBox>

      {/* Left & Right acoustic speaker drivers */}
      {[-0.14, 0.14].map((sx, i) => (
        <group key={i} position={[sx, 0.155, 0.132]}>
          <mesh>
            <circleGeometry args={[0.105, 28]} />
            <meshStandardMaterial color="#101114" roughness={0.85} />
          </mesh>
          <mesh position={[0, 0, 0.002]}>
            <ringGeometry args={[0.088, 0.102, 28]} />
            <meshStandardMaterial color="#423b36" roughness={0.4} metalness={0.7} />
          </mesh>
          <mesh position={[0, 0, 0.004]}>
            <circleGeometry args={[0.036, 20]} />
            <meshStandardMaterial color="#2a2624" roughness={0.35} metalness={0.6} />
          </mesh>
        </group>
      ))}

      {/* Tactile glowing amber Play button right in the center-top */}
      <group position={[0, 0.35, 0.02]}>
        <mesh>
          <cylinderGeometry args={[0.056, 0.06, 0.032, 24]} />
          <meshStandardMaterial
            color={hovered || isSpeaking ? "#ffaa3d" : "#d9771c"}
            emissive="#ff962c"
            emissiveIntensity={isSpeaking ? 1.4 : hovered ? 0.9 : 0.35}
            roughness={0.3}
          />
        </mesh>
        {/* Crisp Play triangle icon on button */}
        <mesh ref={pulseRef} position={[0.004, 0.018, 0]} rotation={[-Math.PI / 2, 0, -Math.PI / 2]}>
          <circleGeometry args={[0.026, 3]} />
          <meshBasicMaterial color="#fff8e8" toneMapped={false} />
        </mesh>
      </group>

      {hovered && (
        <Html position={[0, 0.56, 0]} center distanceFactor={6.5} style={{ pointerEvents: "none" }}>
          <div className="whitespace-nowrap rounded-full border border-amber-300/40 bg-[#140b08]/92 px-3 py-1 shadow-xl backdrop-blur-md">
            <div className="flex items-center gap-1.5 text-[11px]">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
              <span className="font-medium text-amber-50">
                {isSpeaking ? "Playing..." : "Play welcome"}
              </span>
            </div>
          </div>
        </Html>
      )}
    </group>
  );
}

/**
 * Tactile warm marigold sticky note pad on the desk — clicks to leave Om a note.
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
      position={[2.04, 0.016, 0.54]}
      rotation={[0, -0.22, 0]}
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
      {/* Main stack of warm marigold sticky notes */}
      <RoundedBox args={[0.46, 0.052, 0.46]} radius={0.008} smoothness={2} position={[0, 0.026, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#e8b838" roughness={0.78} />
      </RoundedBox>

      {/* Slightly lifted top sticky note sheet */}
      <mesh ref={topSheetRef} position={[0, 0.056, 0]} rotation={[-0.03, 0, 0]} castShadow>
        <boxGeometry args={[0.46, 0.006, 0.46]} />
        <meshStandardMaterial
          color={hovered ? "#ffda63" : "#f5c847"}
          roughness={0.72}
        />
      </mesh>

      {/* Subtle scribbled note lines on top sheet */}
      {[-0.09, 0.0, 0.09].map((lz, i) => (
        <mesh key={i} position={[-0.03 + i * 0.01, 0.064, lz]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.28 - i * 0.04, 0.014]} />
          <meshBasicMaterial color="#785414" transparent opacity={0.45} />
        </mesh>
      ))}

      {hovered && (
        <Html position={[0, 0.3, 0]} center distanceFactor={6.5} style={{ pointerEvents: "none" }}>
          <div className="whitespace-nowrap rounded-full border border-amber-300/45 bg-[#140b08]/92 px-3 py-1 shadow-xl backdrop-blur-md">
            <div className="flex items-center gap-1.5 text-[11px]">
              <span className="h-1.5 w-1.5 rounded-full bg-yellow-300" />
              <span className="font-medium text-amber-50">Sticky Notes</span>
              <span className="text-amber-200/60">· Write to Om</span>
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
      <MacBook />
      <DeskSpeaker isSpeaking={isSpeaking} onToggle={onToggleSpeaker} />
      <ToyRobot onSelect={onOpenSegway} />
      <EssaysNotebook onSelect={onOpenEssays} />
      <BrandedPenCup />
      <StickyNotesPad onSelect={onOpenStickyNote} />
      <ProjectBookStack onOpenBard={onOpenBard} onOpenWorldwatch={onOpenWorldwatch} />
    </group>
  );
}
