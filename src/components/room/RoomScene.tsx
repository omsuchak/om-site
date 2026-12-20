"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import * as THREE from "three";
import { StudyRoomEnvironment } from "./StudyRoomEnvironment";
import { DeskObjects } from "./DeskObjects";

const DEFAULT_CAM_POS = new THREE.Vector3(0, 2.15, 5.05);
const DEFAULT_LOOK_AT = new THREE.Vector3(0, 0.72, -0.35);

function RoomCameraRig() {
  const { camera, pointer } = useThree();
  const currentLook = useRef(new THREE.Vector3(0, 0.72, -0.35));
  const targetPos = useRef(new THREE.Vector3());

  useFrame((_, delta) => {
    const smooth = Math.min(1, delta * 3.5);
    targetPos.current.set(
      DEFAULT_CAM_POS.x + pointer.x * 0.28,
      DEFAULT_CAM_POS.y + pointer.y * 0.14,
      DEFAULT_CAM_POS.z
    );
    camera.position.lerp(targetPos.current, smooth);
    currentLook.current.lerp(DEFAULT_LOOK_AT, smooth);
    camera.lookAt(currentLook.current);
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
    <div className="fixed inset-0 z-0 h-screen w-screen bg-[#060405]">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [0, 2.15, 5.05], fov: 38, near: 0.1, far: 90 }}
        gl={{
          antialias: true,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.08,
        }}
      >
        <color attach="background" args={["#060405"]} />

        {/* Warm Naked & Famous interior ambient + subtle cool midnight city bounce from window */}
        <ambientLight intensity={0.48} color="#d6b89c" />
        <hemisphereLight args={["#7a96cc", "#26130a", 0.45]} />
        <directionalLight
          position={[3.5, 5.5, 4.5]}
          intensity={0.75}
          color="#ffe6c8"
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        {/* Subtle warm right-side fill so the pen cup & toy robot read crisply */}
        <pointLight position={[2.8, 1.8, 1.6]} color="#ffb870" intensity={1.8} distance={7} decay={2} />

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
          <RoomCameraRig />

          <EffectComposer multisampling={4}>
            <Bloom
              mipmapBlur
              luminanceThreshold={0.95}
              intensity={0.48}
              radius={0.55}
            />
            <Vignette eskil={false} offset={0.22} darkness={0.48} />
          </EffectComposer>
        </Suspense>
      </Canvas>
    </div>
  );
}
