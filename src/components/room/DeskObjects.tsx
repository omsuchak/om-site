"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { Html, RoundedBox, useAnimations, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { SITE_PROFILE } from "@/content/site";
import {
  createBookSpineTexture,
  createMacScreenTexture,
  createPageBlockTexture,
  createPenBarrelLogoTexture,
  createStickyNoteTexture,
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

const CAT_ANIMATION_CYCLE = ["sleep", "idle", "act-cute"] as const;
type CatAnimation = (typeof CAT_ANIMATION_CYCLE)[number];

const CAT_HIT_PROXY_FACTORS: Record<
  CatAnimation,
  {
    height: number;
    width: number;
    depth: number;
    offsetX: number;
    offsetY: number;
    offsetZ: number;
    portraitHeight?: number;
    portraitDepth?: number;
    portraitWidth?: number;
    portraitOffsetX?: number;
    portraitOffsetY?: number;
  }
> = {
  sleep: {
    height: 0.44,
    width: 1.35,
    depth: 0.58,
    offsetX: -0.1,
    offsetY: -0.04,
    offsetZ: 0,
    portraitHeight: 0.34,
    portraitWidth: 2.1,
    portraitOffsetX: -0.7,
    portraitOffsetY: 0.06,
  },
  idle: {
    height: 1,
    width: 1.05,
    depth: 0.45,
    offsetX: -0.05,
    offsetY: -0.06,
    offsetZ: 0,
    portraitHeight: 0.82,
    portraitDepth: 0.8,
    portraitOffsetX: 0,
  },
  "act-cute": {
    height: 1.27,
    width: 1.05,
    depth: 0.35,
    offsetX: -0.12,
    offsetY: 0.2,
    offsetZ: 0,
    portraitHeight: 1.4,
    portraitDepth: 0.85,
    portraitOffsetX: 0,
    portraitOffsetY: 0,
  },
};

function DeskCat() {
  const { size } = useThree();
  const isPortrait = size.width / size.height < 0.75;
  const { scene, animations } = useGLTF("/models/cat.glb");
  const { actions, mixer } = useAnimations(animations, scene);
  const animationRef = useRef<CatAnimation>("sleep");
  const [animation, setAnimation] = useState<CatAnimation>("sleep");
  const [hovered, setHovered] = useState(false);

  const model = useMemo(() => {
    scene.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.castShadow = true;
        child.receiveShadow = true;
        child.raycast = () => {};
      }
    });
    scene.updateMatrixWorld(true);
    const bounds = new THREE.Box3().setFromObject(scene);
    const center = bounds.getCenter(new THREE.Vector3());
    const modelSize = bounds.getSize(new THREE.Vector3());

    return {
      height: modelSize.y,
      size: modelSize,
      offset: new THREE.Vector3(-center.x, -bounds.min.y, -center.z),
      scale: 0.98 / Math.max(modelSize.x, modelSize.z),
    };
  }, [scene]);
  const hitProxyFactors = CAT_HIT_PROXY_FACTORS[animation];
  const hitProxyHeight =
    model.height *
    (isPortrait
      ? (hitProxyFactors.portraitHeight ?? hitProxyFactors.height)
      : hitProxyFactors.height);
  const hitProxyWidth =
    model.size.x *
    (isPortrait
      ? (hitProxyFactors.portraitWidth ?? hitProxyFactors.width)
      : hitProxyFactors.width);
  const hitProxyDepth =
    model.size.z *
    (isPortrait
      ? (hitProxyFactors.portraitDepth ?? hitProxyFactors.depth)
      : hitProxyFactors.depth);
  const hitProxyOffsetX =
    model.size.x *
    (isPortrait
      ? (hitProxyFactors.portraitOffsetX ?? hitProxyFactors.offsetX)
      : hitProxyFactors.offsetX);
  const hitProxyOffsetY =
    model.height *
    (isPortrait
      ? (hitProxyFactors.portraitOffsetY ?? hitProxyFactors.offsetY)
      : hitProxyFactors.offsetY);
  const hitProxyOffsetZ = model.size.z * hitProxyFactors.offsetZ;

  useEffect(() => {
    const sleep = actions.sleep;
    if (!sleep) return;
    sleep.reset().setLoop(THREE.LoopRepeat, Infinity).play();
    return () => {
      mixer.stopAllAction();
    };
  }, [actions, mixer]);

  const cycleAnimation = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    const current = animationRef.current;
    const currentIndex = CAT_ANIMATION_CYCLE.indexOf(current);
    const next = CAT_ANIMATION_CYCLE[(currentIndex + 1) % CAT_ANIMATION_CYCLE.length];
    const nextAction = actions[next];
    if (!nextAction) return;

    nextAction.reset().setLoop(THREE.LoopRepeat, Infinity).play();
    actions[current]?.crossFadeTo(nextAction, 0.4, false);
    animationRef.current = next;
    setAnimation(next);
  };

  return (
    <group
      position={[
        isPortrait ? -0.77 : -2.5,
        isPortrait ? 1.605 : 0.018,
        isPortrait ? -1.13 : -0.65,
      ]}
      rotation={[0, isPortrait ? 0 : Math.PI / 4, 0]}
      scale={model.scale * (isPortrait ? 0.46 : 1.4)}
    >
      <primitive object={scene} position={model.offset} />
      <mesh
        position={[
          hitProxyOffsetX,
          hitProxyOffsetY + hitProxyHeight / 2,
          hitProxyOffsetZ,
        ]}
        onPointerOver={(event) => {
          event.stopPropagation();
          setHovered(true);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={(event) => {
          event.stopPropagation();
          setHovered(false);
          document.body.style.cursor = "auto";
        }}
        onClick={cycleAnimation}
      >
        <boxGeometry args={[hitProxyWidth, hitProxyHeight, hitProxyDepth]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
      {hovered && (
        <Html
          position={[0, model.height + 0.16, 0]}
          center
          distanceFactor={6.5}
          style={{ pointerEvents: "none" }}
        >
          <div className="whitespace-nowrap rounded-full border border-white/25 bg-[#121820]/94 px-3 py-1 shadow-xl backdrop-blur-md">
            <span className="text-[11px] font-medium text-white">Cat</span>
          </div>
        </Html>
      )}
    </group>
  );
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
        <meshStandardMaterial color="#cfd5dc" roughness={0.48} metalness={0.56} />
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
  const { size } = useThree();
  const isPortrait = size.width / size.height < 0.75;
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
    const cx = isPortrait ? 0.82 : 1.4;
    const cz = isPortrait ? 0.82 : 0.22;
    const rx = isPortrait ? 0.05 : 0.17;
    const rz = isPortrait ? 0.1 : 0.3;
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
      position={[
        isPortrait ? 0.87 : 1.4,
        0.018,
        isPortrait ? 0.82 : 0.22,
      ]}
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
 * Tactile terracotta linen notebook with cream elastic band & brass fountain pen.
 */
function EssaysNotebook({ onSelect }: { onSelect: () => void }) {
  const { size } = useThree();
  const isPortrait = size.width / size.height < 0.75;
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
      position={[isPortrait ? -0.35 : -1.78, 0.018, isPortrait ? 1.05 : 0.36]}
      scale={isPortrait ? [1, 1, 0.82] : [1, 1, 1]}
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
              <span className="font-medium text-white">Notebook</span>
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
  const { size } = useThree();
  const isPortrait = size.width / size.height < 0.75;
  const [hoveredPen, setHoveredPen] = useState<"x" | "linkedin" | null>(null);

  const xLogo = useMemo(() => createPenBarrelLogoTexture("x"), []);
  const liLogo = useMemo(() => createPenBarrelLogoTexture("in"), []);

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

  const penProfile = useMemo(
    () =>
      new THREE.LatheGeometry(
        [
          new THREE.Vector2(0, -0.32),
          new THREE.Vector2(0.006, -0.315),
          new THREE.Vector2(0.012, -0.28),
          new THREE.Vector2(0.018, -0.23),
          new THREE.Vector2(0.018, -0.2),
          new THREE.Vector2(0.026, -0.17),
          new THREE.Vector2(0.027, 0.17),
          new THREE.Vector2(0.03, 0.2),
          new THREE.Vector2(0.03, 0.275),
          new THREE.Vector2(0.026, 0.31),
          new THREE.Vector2(0, 0.32),
        ],
        32
      ),
    []
  );
  const clipGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.008, 0.295, 0.005),
      new THREE.Vector3(0.018, 0.27, 0.024),
      new THREE.Vector3(0.02, 0.19, 0.031),
      new THREE.Vector3(0.018, 0.1, 0.03),
      new THREE.Vector3(0.012, 0.075, 0.019),
    ]);
    return new THREE.TubeGeometry(curve, 20, 0.0032, 8, false);
  }, []);

  return (
    <group
      position={[
        isPortrait ? 1.05 : 2.18,
        0.018,
        isPortrait ? -0.9 : -0.46,
      ]}
      rotation={[0, -0.25, 0]}
    >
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

      {(
        [
          {
            brand: "x",
            color: "#171a20",
            metalness: 0.45,
            logo: xLogo,
            position: [-0.055, 0.46, 0.02] as [number, number, number],
            rotation: [0.08, 0, 0.12] as [number, number, number],
            url: SITE_PROFILE.links.x,
            label: "X · @omsuchak",
          },
          {
            brand: "linkedin",
            color: "#0a66c2",
            metalness: 0.25,
            logo: liLogo,
            position: [0.065, 0.46, -0.02] as [number, number, number],
            rotation: [-0.06, 0, -0.14] as [number, number, number],
            url: SITE_PROFILE.links.linkedin,
            label: "LinkedIn · /in/omsuchak",
          },
        ] as const
      ).map((pen) => {
        const isHovered = hoveredPen === pen.brand;
        return (
          <group
            key={pen.brand}
            position={pen.position}
            rotation={pen.rotation}
            onPointerOver={(e) => {
              e.stopPropagation();
              setHoveredPen(pen.brand);
              document.body.style.cursor = "pointer";
            }}
            onPointerOut={(e) => {
              e.stopPropagation();
              setHoveredPen(null);
              document.body.style.cursor = "auto";
            }}
            onClick={(e) => {
              e.stopPropagation();
              openExternal(pen.url);
            }}
          >
            <mesh geometry={penProfile} castShadow>
              <meshStandardMaterial color={pen.color} roughness={0.24} metalness={pen.metalness} />
            </mesh>
            <mesh position={[0, -0.288, 0]} rotation={[0, 0, Math.PI]}>
              <coneGeometry args={[0.014, 0.065, 16]} />
              <meshStandardMaterial color="#b8c0c8" roughness={0.2} metalness={0.88} />
            </mesh>
            <mesh position={[0, -0.158, 0]}>
              <cylinderGeometry args={[0.027, 0.027, 0.014, 24]} />
              <meshStandardMaterial color="#aeb7c0" roughness={0.22} metalness={0.85} />
            </mesh>
            <mesh position={[0, 0.205, 0]}>
              <cylinderGeometry args={[0.0305, 0.0305, 0.012, 24]} />
              <meshStandardMaterial color="#c3cbd1" roughness={0.2} metalness={0.9} />
            </mesh>
            <mesh geometry={clipGeo} castShadow>
              <meshStandardMaterial color="#dce2e7" roughness={0.18} metalness={0.92} />
            </mesh>
            <mesh position={[0, 0.12, 0]}>
              <cylinderGeometry args={[0.031, 0.031, 0.2, 32, 1, true, -0.7, 1.4]} />
              <meshBasicMaterial map={pen.logo} transparent depthWrite={false} toneMapped={false} />
            </mesh>

            {isHovered && (
              <Html position={[0, 0.4, 0]} center distanceFactor={6.5} style={{ pointerEvents: "none" }}>
                <div className="whitespace-nowrap rounded-full border border-white/25 bg-[#121820]/95 px-3 py-1 shadow-xl backdrop-blur-md">
                  <span className="text-[11px] font-medium text-white">{pen.label}</span>
                </div>
              </Html>
            )}
          </group>
        );
      })}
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
  position,
  rotY,
  rotZ = 0,
  height,
  depth,
  thickness,
  bgHex,
  textHex,
  accentHex,
  onSelect,
}: {
  label: string;
  subtitle: string;
  position: [number, number, number];
  rotY: number;
  rotZ?: number;
  height: number;
  depth: number;
  thickness: number;
  bgHex: string;
  textHex: string;
  accentHex: string;
  onSelect?: () => void;
}) {
  const [hovered, setHovered] = useState(false);
  const groupRef = useRef<THREE.Group>(null);

  const spineTex = useMemo(
    () => createBookSpineTexture(label, bgHex, textHex, accentHex),
    [label, bgHex, textHex, accentHex]
  );
  const pageTex = useMemo(() => createPageBlockTexture(), []);
  const spineRadius = thickness * 0.52;
  const boardThickness = 0.016;
  const boardGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    const w = depth + 0.02;
    const h = height + 0.02;
    const r = 0.012;
    shape.moveTo(-w / 2 + r, -h / 2);
    shape.lineTo(w / 2 - r, -h / 2);
    shape.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r);
    shape.lineTo(w / 2, h / 2 - r);
    shape.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
    shape.lineTo(-w / 2 + r, h / 2);
    shape.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r);
    shape.lineTo(-w / 2, -h / 2 + r);
    shape.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);
    return new THREE.ExtrudeGeometry(shape, {
      depth: boardThickness,
      bevelEnabled: true,
      bevelSegments: 2,
      bevelSize: 0.0025,
      bevelThickness: 0.0025,
      curveSegments: 6,
    });
  }, [depth, height]);
  const spineGeometry = useMemo(
    () =>
      new THREE.CylinderGeometry(
        spineRadius,
        spineRadius,
        height,
        24,
        1,
        true,
        -Math.PI / 2,
        Math.PI
      ),
    [height, spineRadius]
  );

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const t = Math.min(1, delta * 9);
    const targetZ = position[2] + (hovered ? 0.08 : 0);
    groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, targetZ, t);
  });

  const clickable = Boolean(onSelect);

  return (
    <group
      ref={groupRef}
      position={position}
      rotation={[0, rotY, rotZ]}
      onPointerOver={clickable ? (e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = "pointer";
      } : undefined}
      onPointerOut={clickable ? (e) => {
        e.stopPropagation();
        setHovered(false);
        document.body.style.cursor = "auto";
      } : undefined}
      onClick={clickable ? (e) => {
        e.stopPropagation();
        onSelect?.();
      } : undefined}
    >
      <mesh position={[0, height / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[thickness - 0.028, height - 0.035, depth - 0.035]} />
        <meshStandardMaterial map={pageTex} roughness={0.86} />
      </mesh>
      {[-thickness / 2, thickness / 2 - boardThickness].map((x, index) => (
        <mesh
          key={index}
          geometry={boardGeometry}
          position={[x, height / 2, 0]}
          rotation={[0, Math.PI / 2, 0]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color={bgHex} roughness={0.58} />
        </mesh>
      ))}
      <mesh
        geometry={spineGeometry}
        position={[0, height / 2, depth / 2 - spineRadius]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial map={spineTex} roughness={0.56} />
      </mesh>
      {[0.012, height - 0.012].map((y) => (
        <mesh
          key={y}
          position={[0, y, depth / 2 - spineRadius]}
          rotation={[0, 0, Math.PI / 2]}
        >
          <cylinderGeometry args={[0.009, 0.009, thickness * 0.72, 12]} />
          <meshStandardMaterial color={accentHex} roughness={0.3} metalness={0.58} />
        </mesh>
      ))}

      {hovered && clickable && (
        <Html position={[0, height + 0.06, depth * 0.55]} center distanceFactor={6.5} style={{ pointerEvents: "none" }}>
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
  const { size } = useThree();
  const isPortrait = size.width / size.height < 0.75;

  return (
    <group position={[isPortrait ? 0.75 : 0, 0, 0]}>
      <HardcoverBook
        label=""
        subtitle=""
        position={[-1.39, 1.606, -1.13]}
        rotY={0.01}
        height={0.43}
        depth={0.29}
        thickness={0.11}
        bgHex="#b7a88d"
        textHex="#f2ecde"
        accentHex="#d0be9b"
      />
      <HardcoverBook
        label="Bard"
        subtitle="/bard"
        position={[-1.23, 1.606, -1.13]}
        rotY={-0.01}
        height={0.46}
        depth={0.32}
        thickness={0.125}
        bgHex="#1f5c45"
        textHex="#f5f1e6"
        accentHex="#e0b566"
        onSelect={onOpenBard}
      />
      <HardcoverBook
        label="WorldWatch"
        subtitle="/worldwatch"
        position={[-1.06, 1.606, -1.13]}
        rotY={0.015}
        height={0.48}
        depth={0.34}
        thickness={0.13}
        bgHex="#b84a32"
        textHex="#fbf7ee"
        accentHex="#f0c878"
        onSelect={onOpenWorldwatch}
      />
      <HardcoverBook
        label="more"
        subtitle="GitHub"
        position={[-0.89, 1.606, -1.13]}
        rotY={-0.025}
        rotZ={-0.23}
        height={0.45}
        depth={0.33}
        thickness={0.12}
        bgHex="#26476b"
        textHex="#faf6ec"
        accentHex="#e8c374"
        onSelect={() => window.open(SITE_PROFILE.links.github, "_blank", "noopener,noreferrer")}
      />
      <HardcoverBook
        label=""
        subtitle=""
        position={[-0.73, 1.606, -1.13]}
        rotY={0.02}
        height={0.44}
        depth={0.3}
        thickness={0.11}
        bgHex="#68775f"
        textHex="#f2ecde"
        accentHex="#aab493"
      />
    </group>
  );
}

/**
 * Cheerful canary-yellow sticky note pad on the desk — clicks to leave Om a note.
 */
function StickyNotesPad({ onSelect }: { onSelect: () => void }) {
  const { size } = useThree();
  const isPortrait = size.width / size.height < 0.75;
  const [hovered, setHovered] = useState(false);
  const padRef = useRef<THREE.Group>(null);
  const noteTexture = useMemo(() => createStickyNoteTexture(), []);
  const sheetCount = 20;
  const sheetStep = 0.0045;
  const sheetThickness = 0.0035;
  const topSheetY = 0.004 + sheetCount * sheetStep;
  const sheetGeometry = useMemo(() => {
    const segments = 24;
    const halfSize = 0.228;
    const positions: number[] = [];
    const uvs: number[] = [];
    const indices: number[] = [];

    for (let row = 0; row <= segments; row++) {
      const v = row / segments;
      const z = -halfSize + v * halfSize * 2;
      const curlZ = THREE.MathUtils.clamp((z - 0.08) / 0.148, 0, 1);
      for (let column = 0; column <= segments; column++) {
        const u = column / segments;
        const x = -halfSize + u * halfSize * 2;
        const curlX = THREE.MathUtils.clamp((x - 0.08) / 0.148, 0, 1);
        const curl = curlX * curlZ;
        const softenedCurl = curl * curl * (3 - 2 * curl);
        positions.push(
          x - softenedCurl * 0.04,
          topSheetY + softenedCurl * 0.055,
          z - softenedCurl * 0.04
        );
        // Rows run back-to-front, so flip v to keep the canvas upright for the viewer.
        uvs.push(u, 1 - v);
      }
    }

    for (let row = 0; row < segments; row++) {
      for (let column = 0; column < segments; column++) {
        const a = row * (segments + 1) + column;
        const b = a + segments + 1;
        indices.push(a, a + 1, b, a + 1, b + 1, b);
      }
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
    geometry.setIndex(indices);
    geometry.computeVertexNormals();
    return geometry;
  }, [topSheetY]);

  useFrame((_, delta) => {
    if (!padRef.current) return;
    const t = Math.min(1, delta * 9);
    const targetY = hovered ? 0.058 : 0.018;
    padRef.current.position.y = THREE.MathUtils.lerp(padRef.current.position.y, targetY, t);
  });

  return (
    <group
      ref={padRef}
      position={[
        isPortrait ? 0.5 : 2.24,
        0.018,
        isPortrait ? 1.22 : 0.54,
      ]}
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
      <mesh position={[0, 0.002, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.46, 0.004, 0.46]} />
        <meshStandardMaterial color="#c5a43c" roughness={0.94} />
      </mesh>
      {Array.from({ length: sheetCount }, (_, i) => {
        const edgeOffset = i % 2 === 0 ? -0.0025 : 0.0025;
        return (
          <mesh
            key={i}
            position={[
              edgeOffset,
              0.004 + i * sheetStep + sheetThickness / 2,
              -edgeOffset,
            ]}
            castShadow
            receiveShadow
          >
            <boxGeometry args={[0.456, sheetThickness, 0.456]} />
            <meshStandardMaterial
              color={i % 2 === 0 ? "#e8ca53" : "#f0d45f"}
              roughness={0.94}
            />
          </mesh>
        );
      })}
      <mesh geometry={sheetGeometry} castShadow receiveShadow>
        <meshStandardMaterial
          map={noteTexture}
          roughness={0.94}
          side={THREE.DoubleSide}
        />
      </mesh>

      {hovered && (
        <Html position={[0, 0.42, 0]} center distanceFactor={6.5} style={{ pointerEvents: "none" }}>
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
      <DeskCat />
      <ToyRobot onSelect={onOpenSegway} />
      <EssaysNotebook onSelect={onOpenEssays} />
      <BrandedPenCup />
      <StickyNotesPad onSelect={onOpenStickyNote} />
      <ProjectBookStack onOpenBard={onOpenBard} onOpenWorldwatch={onOpenWorldwatch} />
    </group>
  );
}
