"use client";

/* eslint-disable react-hooks/immutability -- React Three Fiber cameras are mutable scene objects. */

import { useFrame, useThree } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

import { journeyCurve } from "./journey-curve";
import type { QualityTier } from "./journey-data";

type JourneyCameraProps = {
  progressRef: { current: number };
  tier: QualityTier;
};

const mobileOffset = new THREE.Vector3(15, 17, 23);
const tabletOffset = new THREE.Vector3(16, 17, 21);
const desktopOffset = new THREE.Vector3(17, 18, 22);

export function JourneyCamera({ progressRef, tier }: JourneyCameraProps) {
  const { camera } = useThree();
  const smoothed = useRef(0);
  const initialised = useRef(false);
  const fovTier = useRef<QualityTier | null>(null);
  const desiredPosition = useRef(new THREE.Vector3());
  const desiredLook = useRef(new THREE.Vector3());
  const currentLook = useRef(new THREE.Vector3());

  useFrame((_, delta) => {
    if (fovTier.current !== tier) {
      const perspectiveCamera = camera as THREE.PerspectiveCamera;
      perspectiveCamera.fov =
        tier === "mobile" ? 42 : tier === "tablet" ? 36 : 33;
      perspectiveCamera.updateProjectionMatrix();
      fovTier.current = tier;
    }

    const target = Math.min(1, Math.max(0, progressRef.current));
    const damping = 1 - Math.exp(-delta * 3.3);
    smoothed.current += (target - smoothed.current) * damping;

    const t = Math.min(0.9995, Math.max(0, smoothed.current));
    const point = journeyCurve.getPointAt(t);
    const ahead = journeyCurve.getPointAt(Math.min(1, t + 0.05));
    const offset =
      tier === "mobile"
        ? mobileOffset
        : tier === "tablet"
          ? tabletOffset
          : desktopOffset;

    const swayX = Math.sin(t * Math.PI * 2) * 0.8;
    const swayZ = Math.cos(t * Math.PI) * 0.45;
    const swayY = Math.sin(t * Math.PI) * 0.35;

    desiredPosition.current.set(
      point.x + offset.x + swayX,
      offset.y + swayY,
      point.z + offset.z + swayZ,
    );
    desiredLook.current.set(ahead.x, ahead.y + 0.85, ahead.z);

    camera.position.copy(desiredPosition.current);

    if (!initialised.current) {
      currentLook.current.copy(desiredLook.current);
      initialised.current = true;
    } else {
      currentLook.current.lerp(desiredLook.current, Math.min(1, damping * 1.35));
    }

    camera.lookAt(currentLook.current);
  });

  return null;
}
