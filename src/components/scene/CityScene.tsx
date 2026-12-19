"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import * as THREE from "three";
import { ROOMS, RoomId } from "@/content/site";
import { MoonSky } from "./MoonSky";
import { WaterfrontWater } from "./WaterfrontWater";
import { WaterfrontBuilding } from "./WaterfrontBuilding";
import { ParkedSegway } from "./ParkedSegway";

interface CameraRigProps {
  activeRoom: RoomId | null;
  segwayOpen: boolean;
}

const DEFAULT_CAM_POS = new THREE.Vector3(0, 4.1, 14.8);
const DEFAULT_LOOK_AT = new THREE.Vector3(0, 3.85, 0);

function CameraRig({ activeRoom, segwayOpen }: CameraRigProps) {
  const { camera, pointer } = useThree();
  const currentLookAt = useRef(new THREE.Vector3(0, 3.85, 0));
  const targetPos = useRef(new THREE.Vector3());
  const targetLook = useRef(new THREE.Vector3());

  useFrame((_, delta) => {
    const smooth = Math.min(1, delta * 3.4);

    if (activeRoom) {
      const room = ROOMS.find((r) => r.id === activeRoom);
      if (room) {
        targetPos.current.set(...room.cameraPos);
        targetLook.current.set(...room.windowPos);
      }
    } else if (segwayOpen) {
      targetPos.current.set(3.2, 1.85, 6.2);
      targetLook.current.set(3.65, 0.85, 2.85);
    } else {
      // Calm, composed Perfect Days framing with subtle, unhurried mouse parallax
      targetPos.current.set(
        DEFAULT_CAM_POS.x + pointer.x * 0.65,
        DEFAULT_CAM_POS.y + pointer.y * 0.35,
        DEFAULT_CAM_POS.z
      );
      targetLook.current.copy(DEFAULT_LOOK_AT);
    }

    camera.position.lerp(targetPos.current, smooth);
    currentLookAt.current.lerp(targetLook.current, smooth);
    camera.lookAt(currentLookAt.current);
  });

  return null;
}

interface CitySceneProps {
  activeRoom: RoomId | null;
  segwayOpen: boolean;
  onSelectRoom: (id: RoomId) => void;
  onSelectSegway: () => void;
}

export function CityScene({
  activeRoom,
  segwayOpen,
  onSelectRoom,
  onSelectSegway,
}: CitySceneProps) {
  return (
    <div className="fixed inset-0 z-0 h-screen w-screen bg-[#04060d]">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [0, 4.1, 14.8], fov: 40, near: 0.1, far: 120 }}
        gl={{
          antialias: true,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.08,
        }}
      >
        <color attach="background" args={["#050914"]} />
        <fog attach="fog" args={["#060b18", 22, 54]} />

        {/* Calm cool moonlight + soft ambient fill */}
        <ambientLight intensity={0.42} color="#8ba6d9" />
        <hemisphereLight args={["#9ab8eb", "#1a1412", 0.5]} />
        <directionalLight
          position={[11, 16, 10]}
          intensity={1.25}
          color="#dce8ff"
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        {/* Subtle warm waterfront bounce */}
        <directionalLight position={[-6, 3, 9]} intensity={0.3} color="#ffad60" />

        <Suspense fallback={null}>
          <MoonSky />
          <WaterfrontWater />
          <WaterfrontBuilding activeRoom={activeRoom} onSelectRoom={onSelectRoom} />
          <ParkedSegway onSelect={onSelectSegway} disabled={Boolean(activeRoom)} />
          <CameraRig activeRoom={activeRoom} segwayOpen={segwayOpen} />

          <EffectComposer multisampling={4}>
            <Bloom
              mipmapBlur
              luminanceThreshold={0.95}
              intensity={0.62}
              radius={0.65}
            />
            <Vignette eskil={false} offset={0.22} darkness={0.48} />
          </EffectComposer>
        </Suspense>
      </Canvas>
    </div>
  );
}
