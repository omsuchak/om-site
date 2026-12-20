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

function RoomCameraRig() {
  const { camera, pointer } = useThree();
  const desiredPos = useRef(DEFAULT_CAM_POS.clone());
  const desiredTarget = useRef(DEFAULT_TARGET.clone());

  useFrame((_, delta) => {
    const t = Math.min(1, delta * 3.0);
    desiredPos.current.set(
      DEFAULT_CAM_POS.x + pointer.x * 0.18,
      DEFAULT_CAM_POS.y + pointer.y * 0.1,
      DEFAULT_CAM_POS.z
    );
    camera.position.lerp(desiredPos.current, t);
    camera.lookAt(desiredTarget.current);
  });

  return null;
}

interface RoomSceneProps {
  isSpeaking: boolean;
  onToggleSpeaker: () => void;
  onOpenStickyNote: () => void;
  onOpenEssays: () => void;
  onOpenBard: () => void;
  onOpenWorldwatch: () => void;
  onOpenSegway: () => void;
}

export function RoomScene({
  isSpeaking,
  onToggleSpeaker,
  onOpenStickyNote,
  onOpenEssays,
  onOpenBard,
  onOpenWorldwatch,
  onOpenSegway,
}: RoomSceneProps) {
  return (
    <div className="fixed inset-0 z-0 h-screen w-screen bg-[#e8e1d4]">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [0, 2.05, 4.95], fov: 38, near: 0.1, far: 60 }}
        gl={{
          antialias: true,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.08,
        }}
      >
        <color attach="background" args={["#ece5d8"]} />

        {/* Studio softbox reflections */}
        <Environment resolution={256}>
          <Lightformer
            form="rect"
            intensity={2.0}
            color="#fff9f0"
            position={[-3, 4.5, 3]}
            scale={[6, 4, 1]}
            target={[0, 0.5, 0]}
          />
          <Lightformer
            form="rect"
            intensity={1.5}
            color="#f5f8ff"
            position={[3.5, 4, 2.5]}
            scale={[6, 4, 1]}
            target={[0, 0.5, 0]}
          />
          <Lightformer
            form="ring"
            intensity={1.2}
            color="#ffe9cc"
            position={[0, 5, 0]}
            scale={4}
            target={[0, 0, 0]}
          />
        </Environment>

        {/* Bright, calm natural daylight-studio lighting (Perfect Days morning light) */}
        <hemisphereLight args={["#ffffff", "#d8c4a6", 1.05]} />
        <ambientLight intensity={0.35} color="#fffaf2" />

        {/* Main warm daylight key from upper-left window off-camera */}
        <directionalLight
          position={[-3.8, 5.5, 4.2]}
          intensity={1.6}
          color="#fff6e8"
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
          shadow-bias={-0.0004}
        />

        {/* Soft cool fill from right */}
        <directionalLight
          position={[3.6, 3.2, 3.0]}
          intensity={0.55}
          color="#e8f1ff"
        />

        <Suspense fallback={null}>
          <StudyRoomEnvironment />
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
            opacity={0.34}
            scale={7.2}
            blur={1.9}
            far={2.2}
            color="#362c22"
          />
          <RoomCameraRig />

          <EffectComposer multisampling={4}>
            <Bloom
              intensity={0.18}
              luminanceThreshold={1.2}
              luminanceSmoothing={0.35}
              mipmapBlur
            />
            <Vignette eskil={false} offset={0.32} darkness={0.18} />
          </EffectComposer>
        </Suspense>
      </Canvas>
    </div>
  );
}
