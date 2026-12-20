"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import * as THREE from "three";
import { StudyRoomEnvironment } from "./StudyRoomEnvironment";
import { DeskObjects } from "./DeskObjects";

const DEFAULT_CAM_POS = new THREE.Vector3(0, 2.05, 4.95);
const DEFAULT_TARGET = new THREE.Vector3(0, 0.72, -0.45);
const MOBILE_CAM_POS = new THREE.Vector3(0, 3.05, 6.3);
const MOBILE_TARGET = new THREE.Vector3(0.08, 0.5, -0.45);
const DEFAULT_FOV = 38;
const MOBILE_FOV = 38;
// Narrowest aspect the portrait framing was composed for (360×820); narrower screens widen the FOV to keep the same horizontal view.
const MOBILE_MIN_ASPECT = 360 / 820;
const MOBILE_HALF_HFOV = Math.atan(Math.tan(THREE.MathUtils.degToRad(MOBILE_FOV / 2)) * MOBILE_MIN_ASPECT);

// Desktop framing was composed at 16:10; squarer landscape windows widen the FOV to keep the same horizontal view.
const DEFAULT_MIN_ASPECT = 16 / 10;
const DEFAULT_HALF_HFOV = Math.atan(Math.tan(THREE.MathUtils.degToRad(DEFAULT_FOV / 2)) * DEFAULT_MIN_ASPECT);

function landscapeFov(aspect: number) {
  if (aspect >= DEFAULT_MIN_ASPECT) return DEFAULT_FOV;
  return THREE.MathUtils.radToDeg(2 * Math.atan(Math.tan(DEFAULT_HALF_HFOV) / aspect));
}

function portraitFov(aspect: number) {
  if (aspect >= MOBILE_MIN_ASPECT) return MOBILE_FOV;
  return THREE.MathUtils.radToDeg(2 * Math.atan(Math.tan(MOBILE_HALF_HFOV) / aspect));
}

function RoomCameraRig() {
  const { camera, pointer, size } = useThree();
  const desiredPos = useRef(DEFAULT_CAM_POS.clone());
  const desiredTarget = useRef(DEFAULT_TARGET.clone());

  useFrame((_, delta) => {
    const isPortrait = size.width / size.height < 0.75;
    const t = Math.min(1, delta * 3.0);
    const basePosition = isPortrait ? MOBILE_CAM_POS : DEFAULT_CAM_POS;
    const baseTarget = isPortrait ? MOBILE_TARGET : DEFAULT_TARGET;
    const parallax = isPortrait ? 0 : 1;

    desiredPos.current.set(
      basePosition.x + pointer.x * 0.18 * parallax,
      basePosition.y + pointer.y * 0.1 * parallax,
      basePosition.z
    );
    desiredTarget.current.lerp(baseTarget, t);
    camera.position.lerp(desiredPos.current, t);
    camera.lookAt(desiredTarget.current);
    if (camera instanceof THREE.PerspectiveCamera) {
      const aspect = size.width / size.height;
      const fov = isPortrait ? portraitFov(aspect) : landscapeFov(aspect);
      if (Math.abs(camera.fov - fov) > 0.01) {
        camera.fov = fov;
        camera.updateProjectionMatrix();
      }
    }
  });

  return null;
}

interface RoomSceneProps {
  isSpeaking: boolean;
  onToggleSpeaker: () => void;
  onOpenStickyNote: () => void;
  onOpenPoem: () => void;
  onOpenEssays: () => void;
  onOpenBard: () => void;
  onOpenWorldwatch: () => void;
  onOpenSegway: () => void;
}

export function RoomScene({
  isSpeaking,
  onToggleSpeaker,
  onOpenStickyNote,
  onOpenPoem,
  onOpenEssays,
  onOpenBard,
  onOpenWorldwatch,
  onOpenSegway,
}: RoomSceneProps) {
  return (
    <div className="fixed inset-0 z-0 h-screen w-screen bg-[#1c1917]">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [0, 2.05, 4.95], fov: 38, near: 0.1, far: 60 }}
        gl={{
          antialias: true,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.12,
        }}
      >
        <color attach="background" args={["#1e1b19"]} />

        {/* Architectural mood-lit studio reflections */}
        <Environment resolution={256}>
          <Lightformer
            form="rect"
            intensity={2.4}
            color="#ffd9a8"
            position={[-3.2, 3.8, 2.8]}
            scale={[5, 3, 1]}
            target={[0, 0.4, 0]}
          />
          <Lightformer
            form="rect"
            intensity={1.1}
            color="#8ab4e8"
            position={[4.2, 3.5, 2.5]}
            scale={[5, 3.5, 1]}
            target={[0, 0.5, 0]}
          />
          <Lightformer
            form="ring"
            intensity={1.5}
            color="#ffba6b"
            position={[0, 4.5, -1]}
            scale={3.5}
            target={[0, 0, 0]}
          />
        </Environment>

        {/* Moody evening studio lighting: warm golden key + cool twilight slate fill */}
        <hemisphereLight args={["#b4c8e0", "#4d3524", 0.52]} />
        <ambientLight intensity={0.2} color="#ffe8cc" />

        {/* Sculptural warm directional key light raking from left */}
        <directionalLight
          position={[-4.2, 4.8, 3.8]}
          intensity={1.65}
          color="#ffd7a3"
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
          shadow-camera-left={-5}
          shadow-camera-right={5}
          shadow-camera-top={5}
          shadow-camera-bottom={-3}
          shadow-camera-near={0.1}
          shadow-camera-far={14}
          shadow-bias={-0.0004}
        />

        {/* Cool twilight rim light from right for rich architectural contrast */}
        <directionalLight
          position={[4.0, 2.8, 2.6]}
          intensity={0.62}
          color="#96bce8"
        />

        {/* Subtle front fill so desk objects remain crisp & readable */}
        <pointLight position={[0.4, 2.0, 3.4]} color="#fff0dc" intensity={1.8} distance={9} decay={1.9} />

        <Suspense fallback={null}>
          <StudyRoomEnvironment onOpenPoem={onOpenPoem} />
          <DeskObjects
            isSpeaking={isSpeaking}
            onToggleSpeaker={onToggleSpeaker}
            onOpenStickyNote={onOpenStickyNote}
            onOpenEssays={onOpenEssays}
            onOpenBard={onOpenBard}
            onOpenWorldwatch={onOpenWorldwatch}
            onOpenSegway={onOpenSegway}
          />
          <ContactShadows
            position={[0, 0.017, 0.15]}
            opacity={0.52}
            scale={7.2}
            blur={1.75}
            far={2.2}
            color="#0c0907"
          />
          <RoomCameraRig />

          <EffectComposer multisampling={4}>
            <Bloom
              intensity={0.42}
              luminanceThreshold={1.0}
              luminanceSmoothing={0.3}
              mipmapBlur
            />
            <Vignette eskil={false} offset={0.22} darkness={0.48} />
          </EffectComposer>
        </Suspense>
      </Canvas>
    </div>
  );
}
