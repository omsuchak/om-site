"use client";

import { Component, type ReactNode, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { createOiledWalnutTextures } from "./room/roomTextures";

interface MobileTurntable3DProps {
  isSpeaking: boolean;
}

function createVinylTextures() {
  const size = 1024;
  const cx = size / 2;
  const cy = size / 2;

  const diffuseCanvas = document.createElement("canvas");
  diffuseCanvas.width = size;
  diffuseCanvas.height = size;
  const ctx = diffuseCanvas.getContext("2d")!;

  // Deep satin black vinyl base
  ctx.fillStyle = "#111010";
  ctx.fillRect(0, 0, size, size);

  // Subtle anisotropic-style specular bands baked lightly for soft light response
  const sheen = ctx.createConicGradient(Math.PI * 0.18, cx, cy);
  sheen.addColorStop(0, "rgba(255,255,255,0.02)");
  sheen.addColorStop(0.14, "rgba(255,244,228,0.11)");
  sheen.addColorStop(0.28, "rgba(0,0,0,0.02)");
  sheen.addColorStop(0.52, "rgba(255,244,228,0.09)");
  sheen.addColorStop(0.7, "rgba(0,0,0,0.03)");
  sheen.addColorStop(0.88, "rgba(255,244,228,0.07)");
  sheen.addColorStop(1, "rgba(255,255,255,0.02)");
  ctx.fillStyle = sheen;
  ctx.beginPath();
  ctx.arc(cx, cy, 495, 0, Math.PI * 2);
  ctx.fill();

  // Concentric micro-grooves + track separator bands
  for (let r = 185; r < 490; r += 3.2) {
    const isBreak = Math.abs(r - 295) < 4 || Math.abs(r - 405) < 4;
    ctx.strokeStyle = isBreak
      ? "rgba(255, 248, 238, 0.16)"
      : r % 6.4 < 3.2
        ? "rgba(255, 255, 255, 0.05)"
        : "rgba(0, 0, 0, 0.35)";
    ctx.lineWidth = isBreak ? 2 : 1;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Outer rim highlight
  ctx.strokeStyle = "rgba(255, 245, 232, 0.14)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, cy, 494, 0, Math.PI * 2);
  ctx.stroke();

  // Warm vermilion/terracotta Japanese jazz center label
  const labelGrad = ctx.createRadialGradient(cx - 28, cy - 28, 12, cx, cy, 174);
  labelGrad.addColorStop(0, "#d9633e");
  labelGrad.addColorStop(0.72, "#bd4b2a");
  labelGrad.addColorStop(1, "#97381e");
  ctx.fillStyle = labelGrad;
  ctx.beginPath();
  ctx.arc(cx, cy, 172, 0, Math.PI * 2);
  ctx.fill();

  // Fine cream hairline ring on label
  ctx.strokeStyle = "rgba(248, 236, 220, 0.55)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, 152, 0, Math.PI * 2);
  ctx.stroke();

  // Label typography
  ctx.fillStyle = "#faf0e2";
  ctx.textAlign = "center";
  ctx.font = "600 28px Georgia, serif";
  ctx.fillText("OM SUCHAK", cx, cy - 72);

  ctx.fillStyle = "rgba(250, 240, 226, 0.82)";
  ctx.font = "500 16px monospace";
  ctx.fillText("SIDE A  ·  WELCOME", cx, cy + 84);
  ctx.font = "500 13px monospace";
  ctx.fillText("33⅓ RPM  ·  STEREO", cx, cy + 108);

  // Center hole ring
  ctx.fillStyle = "#181513";
  ctx.beginPath();
  ctx.arc(cx, cy, 18, 0, Math.PI * 2);
  ctx.fill();

  const map = new THREE.CanvasTexture(diffuseCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;

  // Bump map for grooves
  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = 512;
  bumpCanvas.height = 512;
  const bctx = bumpCanvas.getContext("2d")!;
  bctx.fillStyle = "#808080";
  bctx.fillRect(0, 0, 512, 512);
  for (let r = 92; r < 245; r += 2) {
    bctx.strokeStyle = r % 4 === 0 ? "#a5a5a5" : "#5a5a5a";
    bctx.lineWidth = 1;
    bctx.beginPath();
    bctx.arc(256, 256, r, 0, Math.PI * 2);
    bctx.stroke();
  }
  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.anisotropy = 4;

  return { map, bumpMap };
}

function TurntableRig({ isSpeaking }: { isSpeaking: boolean }) {
  const platterRef = useRef<THREE.Group>(null);
  const armRef = useRef<THREE.Group>(null);
  const spinSpeedRef = useRef(0);

  const walnut = useMemo(() => createOiledWalnutTextures(), []);
  const vinyl = useMemo(() => createVinylTextures(), []);

  useEffect(() => {
    return () => {
      walnut.map.dispose();
      walnut.bumpMap.dispose();
      vinyl.map.dispose();
      vinyl.bumpMap.dispose();
    };
  }, [walnut, vinyl]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);

    // Smooth motor ramp-up/down at 33⅓ RPM (~3.49 rad/s, visually calm at ~1.55 rad/s)
    const targetSpeed = isSpeaking ? 1.55 : 0;
    spinSpeedRef.current = THREE.MathUtils.lerp(spinSpeedRef.current, targetSpeed, dt * 3.8);
    if (platterRef.current && spinSpeedRef.current > 0.001) {
      platterRef.current.rotation.y -= spinSpeedRef.current * dt;
    }

    // Smoothly swing tonearm onto the vinyl groove when playing
    if (armRef.current) {
      const targetAngle = isSpeaking ? -0.34 : 0.04;
      armRef.current.rotation.y = THREE.MathUtils.lerp(
        armRef.current.rotation.y,
        targetAngle,
        dt * 5.2
      );
    }
  });

  return (
    <group position={[0, -0.05, 0]} rotation={[0.04, -0.06, 0]}>
      {/* Isolation feet */}
      {[
        [-1.32, -0.19, -0.98],
        [1.32, -0.19, -0.98],
        [-1.32, -0.19, 0.98],
        [1.32, -0.19, 0.98],
      ].map(([x, y, z], idx) => (
        <group key={idx} position={[x, y, z]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.14, 0.16, 0.09, 24]} />
            <meshStandardMaterial color="#1d1a18" roughness={0.7} metalness={0.15} />
          </mesh>
          <mesh position={[0, 0.048, 0]}>
            <cylinderGeometry args={[0.145, 0.145, 0.015, 24]} />
            <meshStandardMaterial color="#c8a878" roughness={0.32} metalness={0.85} />
          </mesh>
        </group>
      ))}

      {/* Oiled walnut plinth */}
      <RoundedBox args={[3.2, 0.3, 2.42]} radius={0.07} smoothness={4} castShadow receiveShadow>
        <meshStandardMaterial
          map={walnut.map}
          bumpMap={walnut.bumpMap}
          bumpScale={0.012}
          roughness={0.48}
          metalness={0.06}
        />
      </RoundedBox>

      {/* Recessed matte-charcoal top deck plate */}
      <RoundedBox
        args={[2.98, 0.025, 2.2]}
        radius={0.04}
        smoothness={3}
        position={[0, 0.152, 0]}
        receiveShadow
      >
        <meshStandardMaterial color="#23201e" roughness={0.78} metalness={0.18} />
      </RoundedBox>

      {/* Machined aluminum platter + spinning vinyl */}
      <group ref={platterRef} position={[-0.36, 0.195, 0.02]}>
        {/* Brushed aluminum rim */}
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[1.01, 1.03, 0.065, 64]} />
          <meshStandardMaterial color="#d8d4cd" roughness={0.26} metalness={0.86} />
        </mesh>

        {/* Matte rubber slipmat edge */}
        <mesh position={[0, 0.036, 0]}>
          <cylinderGeometry args={[0.985, 0.985, 0.012, 64]} />
          <meshStandardMaterial color="#1a1918" roughness={0.9} />
        </mesh>

        {/* 12" Vinyl LP */}
        <mesh position={[0, 0.048, 0]} rotation={[0, Math.PI / 2, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.975, 0.975, 0.014, 64]} />
          <meshStandardMaterial
            map={vinyl.map}
            bumpMap={vinyl.bumpMap}
            bumpScale={0.004}
            roughness={0.28}
            metalness={0.22}
          />
        </mesh>

        {/* Stainless center spindle */}
        <mesh position={[0, 0.095, 0]} castShadow>
          <cylinderGeometry args={[0.024, 0.024, 0.11, 20]} />
          <meshStandardMaterial color="#e8e5df" roughness={0.18} metalness={0.92} />
        </mesh>
      </group>

      {/* Tonearm assembly (right side) */}
      <group position={[1.02, 0.17, -0.64]}>
        {/* Machined dark base ring */}
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[0.25, 0.27, 0.06, 36]} />
          <meshStandardMaterial color="#1a1817" roughness={0.42} metalness={0.55} />
        </mesh>

        {/* Brass gimbal collar */}
        <mesh position={[0, 0.06, 0]} castShadow>
          <cylinderGeometry args={[0.16, 0.18, 0.07, 32]} />
          <meshStandardMaterial color="#c9aa78" roughness={0.28} metalness={0.86} />
        </mesh>

        {/* Rotating tonearm */}
        <group ref={armRef} position={[0, 0.13, 0]} rotation={[0, 0.04, 0]}>
          {/* Gimbal top cap */}
          <mesh castShadow>
            <cylinderGeometry args={[0.1, 0.1, 0.09, 24]} />
            <meshStandardMaterial color="#272422" roughness={0.35} metalness={0.7} />
          </mesh>

          {/* Counterweight behind pivot */}
          <mesh position={[0, 0.01, -0.24]} rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.085, 0.085, 0.16, 24]} />
            <meshStandardMaterial color="#d3ccc0" roughness={0.24} metalness={0.88} />
          </mesh>

          {/* Tapered chrome/brass arm wand */}
          <mesh position={[0, 0.01, 0.6]} rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.018, 0.024, 1.38, 16]} />
            <meshStandardMaterial color="#dcc39a" roughness={0.22} metalness={0.9} />
          </mesh>

          {/* Angled headshell & cartridge */}
          <group position={[-0.08, -0.01, 1.32]} rotation={[0, 0.32, 0]}>
            <RoundedBox args={[0.11, 0.045, 0.24]} radius={0.012} smoothness={2} castShadow>
              <meshStandardMaterial color="#191716" roughness={0.45} metalness={0.35} />
            </RoundedBox>
            {/* Brass finger lift */}
            <mesh position={[0.08, 0.01, 0.03]} rotation={[0, 0, -0.25]}>
              <boxGeometry args={[0.09, 0.012, 0.018]} />
              <meshStandardMaterial color="#d6b989" roughness={0.25} metalness={0.88} />
            </mesh>
            {/* Gold cartridge tip */}
            <mesh position={[0, -0.035, 0.04]}>
              <boxGeometry args={[0.06, 0.04, 0.09]} />
              <meshStandardMaterial color="#c99b4f" roughness={0.3} metalness={0.8} />
            </mesh>
          </group>
        </group>
      </group>

      {/* Tonearm rest post */}
      <mesh position={[1.02, 0.24, 0.36]} castShadow>
        <cylinderGeometry args={[0.025, 0.035, 0.14, 16]} />
        <meshStandardMaterial color="#2a2623" roughness={0.45} metalness={0.5} />
      </mesh>

      {/* Tactile brass start/stop button + warm LED indicator */}
      <group position={[1.06, 0.17, 0.8]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.1, 0.11, 0.04, 28]} />
          <meshStandardMaterial color="#d3b482" roughness={0.28} metalness={0.86} />
        </mesh>
        <mesh position={[-0.22, 0.015, 0]}>
          <sphereGeometry args={[0.028, 16, 16]} />
          <meshStandardMaterial
            color={isSpeaking ? "#f59e0b" : "#5e5145"}
            emissive={isSpeaking ? "#f59e0b" : "#000000"}
            emissiveIntensity={isSpeaking ? 2.2 : 0}
            roughness={0.3}
          />
        </mesh>
      </group>
    </group>
  );
}

function TurntableFallback({ isSpeaking }: { isSpeaking: boolean }) {
  return (
    <div className="flex h-[256px] w-full items-center justify-center px-3">
      <div
        className="relative flex h-[196px] w-[280px] items-center justify-between rounded-[14px] border border-[#5a3d26]/60 px-5 shadow-[0_16px_32px_-12px_rgba(44,30,18,0.45)]"
        style={{
          background: "linear-gradient(155deg, #6a472d 0%, #4e331f 100%)",
        }}
      >
        <div
          className={`flex h-[150px] w-[150px] items-center justify-center rounded-full border border-white/15 bg-[#121110] shadow-inner ${
            isSpeaking ? "animate-[spin_6s_linear_infinite]" : ""
          }`}
        >
          <div className="flex h-[54px] w-[54px] items-center justify-center rounded-full bg-[#c44b2b] text-[7px] font-mono uppercase tracking-[0.14em] text-[#faf0e2]">
            Om
          </div>
        </div>
        <div className="relative mr-2 h-[142px] w-[36px]">
          <div className="mx-auto mt-1 h-7 w-7 rounded-full border border-[#d6b989]/60 bg-[#23201e]" />
          <div
            className={`mx-auto -mt-2 h-[96px] w-[4px] origin-top rounded-full bg-[#d6b989] transition-transform duration-300 ${
              isSpeaking ? "rotate-[18deg]" : "rotate-[2deg]"
            }`}
          />
        </div>
      </div>
    </div>
  );
}

class TurntableErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function hasWebGL2Support(): boolean {
  if (typeof document === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2"));
  } catch {
    return false;
  }
}

export function MobileTurntable3D({ isSpeaking }: MobileTurntable3DProps) {
  const [webglReady, setWebglReady] = useState<boolean>(() => hasWebGL2Support());

  useEffect(() => {
    setWebglReady(hasWebGL2Support());
  }, []);

  if (!webglReady) {
    return <TurntableFallback isSpeaking={isSpeaking} />;
  }

  return (
    <TurntableErrorBoundary fallback={<TurntableFallback isSpeaking={isSpeaking} />}>
      <div className="relative h-[256px] w-full">
        <Canvas
          shadows
          dpr={[1, 2]}
          camera={{ position: [0.14, 4.05, 3.75], fov: 32 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        >
          {/* Warm morning sunlight — Perfect Days palette */}
          <ambientLight intensity={0.82} color="#fff7ec" />
          <directionalLight
            position={[4.2, 6.4, 3.6]}
            intensity={2.2}
            color="#fff1dc"
            castShadow
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
            shadow-bias={-0.0004}
          />
          <directionalLight position={[-3.5, 3.2, -2.5]} intensity={0.6} color="#e7edf5" />

          {/* Procedural studio lightformers — zero external HDR network fetch */}
          <Environment resolution={256}>
            <Lightformer
              form="rect"
              intensity={2.2}
              color="#fff6e6"
              position={[3, 4, 2]}
              scale={[6, 4, 1]}
              target={[0, 0, 0]}
            />
            <Lightformer
              form="rect"
              intensity={1.1}
              color="#e3ecf7"
              position={[-4, 3, -2]}
              scale={[5, 3, 1]}
              target={[0, 0, 0]}
            />
            <Lightformer
              form="ring"
              intensity={0.9}
              color="#f7e2c4"
              position={[0, 5, 0]}
              rotation={[Math.PI / 2, 0, 0]}
              scale={[5, 5, 1]}
            />
          </Environment>

          <TurntableRig isSpeaking={isSpeaking} />

          <ContactShadows
            position={[0, -0.25, 0]}
            opacity={0.34}
            scale={7.2}
            blur={2.2}
            far={1.8}
            color="#2c2117"
          />
        </Canvas>
      </div>
    </TurntableErrorBoundary>
  );
}
