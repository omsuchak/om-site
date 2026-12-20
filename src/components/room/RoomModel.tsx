"use client";

import { useMemo } from "react";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";

interface FittedModel {
  object: THREE.Object3D;
  offset: THREE.Vector3;
  scale: number;
}

export function useFittedGLB(
  path: string,
  dimension: number,
  fit: "height" | "footprint",
  nodeName?: string,
  prepare?: (object: THREE.Object3D) => void
): FittedModel {
  const { scene } = useGLTF(path);

  return useMemo(() => {
    const source = nodeName ? scene.getObjectByName(nodeName) ?? scene : scene;
    const object = source.clone(true);
    object.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
    prepare?.(object);
    object.updateMatrixWorld(true);

    const bounds = new THREE.Box3().setFromObject(object);
    const size = bounds.getSize(new THREE.Vector3());
    const fittedDimension =
      fit === "height" ? size.y : Math.max(size.x, size.z);
    const scale = dimension / fittedDimension;

    return {
      object,
      scale,
      offset: new THREE.Vector3(
        -bounds.getCenter(new THREE.Vector3()).x,
        -bounds.min.y,
        -bounds.getCenter(new THREE.Vector3()).z
      ),
    };
  }, [dimension, fit, nodeName, prepare, scene]);
}

useGLTF.preload("/models/potted_plant_02.glb");
useGLTF.preload("/models/standing_picture_frame_01.glb");
useGLTF.preload("/models/office_notepads.glb");
useGLTF.preload("/models/ceramic_vase_01.glb");
useGLTF.preload("/models/cat.glb");
useGLTF.preload("/models/flytrap.glb");
