"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import * as THREE from "three";
import { StudyRoomEnvironment } from "./StudyRoomEnvironment";
import { DeskObjects } from "./DeskObjects";

const DEFAULT_CAM_POS = new THREE.Vector3(0, 2.08, 4.88);
const DEFAULT_TARGET = new THREE.Vector3(0, 0.56, -0.35);

function RoomCameraRig() {
  const { camera, pointer } = useThree();
  const desiredPos = useRef(DEFAULT_CAM_POS.clone());
  const desiredTarget = useRef(DEFAULT_TARGET.clone());

  useFrame((_, delta) => {
    const t = Math.min(1, delta * 3.0);
    desiredPos.current.set(
      DEFAULT_CAM_POS.x + pointer.x * 0.2,
      DEFAULT_CAM_POS.y + pointer.y * 0.11,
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
    <div className="fixed inset-0 z-0 h-screen w-screen bg-[#101824]">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [0, 2.08, 4.88], fov: 37, near: 0.1, far: 80 }}
        gl={{
          antialias: true,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.15,
        }}
      >
        <color attach="background" args={["#142033"]} />

        {/* Studio HDRI reflections via procedural Lightformers — zero external CDN dependency */}
        <Environment resolution={256}>
          <Lightformer
            form="rect"
            intensity={2.2}
            color="#fff6e8"
            position={[-3, 4, 3]}
            scale={[6, 4, 1]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={1.6}
            color="#cfe3ff"
            position={[0, 3, -5]}
            scale={[10, 5, 1]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="ring"
            intensity={1.4}
            color="#ffdcb0"
            position={[4, 3, 2]}
            scale={3}
            target={[0, 0, 0]}
          />
        </Environment>

        {/* Clean, luminous studio lighting — zero muddy shadows */}
        <hemisphereLight args={["#dbe8ff", "#d4b48c", 0.95]} />
        <ambientLight intensity={0.35} color="#fff8ee" />

        {/* Crisp key light sculpting the desk objects */}
        <directionalLight
          position={[-3.2, 5.2, 3.8]}
          intensity={1.65}
          color="#fff3e0"
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
          shadow-bias={-0.0004}
        />

        {/* Cool twilight rim light from the panoramic window */}
        <directionalLight
          position={[1.5, 3.4, -4.5]}
          intensity={0.9}
          color="#a8c9f0"
        />

        {/* Soft right-side fill so the robot, green cup & sticky notes gleam */}
        <pointLight position={[2.6, 2.2, 2.2]} color="#fff5e6" intensity={2.2} distance={8} decay={1.8} />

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
            opacity={0.38}
            scale={7.2}
            blur={1.85}
            far={2.2}
            color="#1c1814"
          />
          <RoomCameraRig />

          <EffectComposer multisampling={4}>
            <Bloom
              intensity={0.28}
              luminanceThreshold={1.15}
              luminanceSmoothing={0.35}
              mipmapBlur
            />
            <Vignette eskil={false} offset={0.24} darkness={0.34} />
          </EffectComposer>
        </Suspense>
      </Canvas>
    </div>
  );
}
