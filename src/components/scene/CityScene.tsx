"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import * as THREE from "three";
import { ROOMS, RoomId } from "@/content/site";
import { NightCityBackdrop } from "./NightCityBackdrop";
import { CityBuilding } from "./CityBuilding";
import { ParkedSegway } from "./ParkedSegway";

interface CameraRigProps {
  activeRoom: RoomId | null;
  segwayOpen: boolean;
}

const DEFAULT_CAM_POS = new THREE.Vector3(0, 6.6, 25.8);
const DEFAULT_LOOK_AT = new THREE.Vector3(0, 7.2, 0);

function CameraRig({ activeRoom, segwayOpen }: CameraRigProps) {
  const { camera, pointer } = useThree();
  const currentLookAt = useRef(new THREE.Vector3(0, 7.2, 0));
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
      targetPos.current.set(4.5, 2.0, 7.6);
      targetLook.current.set(4.95, 0.9, 3.35);
    } else {
      // Calm, composed architectural framing with subtle parallax
      targetPos.current.set(
        DEFAULT_CAM_POS.x + pointer.x * 0.75,
        DEFAULT_CAM_POS.y + pointer.y * 0.4,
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
    <div className="fixed inset-0 z-0 h-screen w-screen bg-[#020308]">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [0, 6.6, 25.8], fov: 42, near: 0.1, far: 160 }}
        gl={{
          antialias: true,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.05,
        }}
      >
        <color attach="background" args={["#020308"]} />
        <fog attach="fog" args={["#03050c", 26, 62]} />

        {/* Deep nocturnal lighting — dark sky fill + subtle architectural rim light */}
        <ambientLight intensity={0.28} color="#6b82b3" />
        <hemisphereLight args={["#6a80b0", "#140e0c", 0.35]} />
        <directionalLight
          position={[12, 20, 14]}
          intensity={0.95}
          color="#c8d8f8"
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        <directionalLight position={[-10, 6, 12]} intensity={0.24} color="#ffaa55" />

        <Suspense fallback={null}>
          <NightCityBackdrop />
          <CityBuilding activeRoom={activeRoom} onSelectRoom={onSelectRoom} />
          <ParkedSegway onSelect={onSelectSegway} disabled={Boolean(activeRoom)} />
          <CameraRig activeRoom={activeRoom} segwayOpen={segwayOpen} />

          <EffectComposer multisampling={4}>
            <Bloom
              mipmapBlur
              luminanceThreshold={0.95}
              intensity={0.58}
              radius={0.62}
            />
            <Vignette eskil={false} offset={0.22} darkness={0.55} />
          </EffectComposer>
        </Suspense>
      </Canvas>
    </div>
  );
}
