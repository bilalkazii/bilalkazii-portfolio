"use client";

import { Billboard } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

import type { QualityTier } from "./journey-data";

type JourneyCloudsProps = {
  tier: QualityTier;
};

const cloudPositions = [
  { x: -16, y: 8, z: 10, scale: 10, opacity: 0.3 },
  { x: -4, y: 8, z: 4, scale: 9, opacity: 0.28 },
  { x: 3, y: 8.5, z: 16, scale: 10, opacity: 0.28 },
  { x: -8, y: 8.5, z: 26, scale: 9, opacity: 0.26 },
  { x: 2, y: 9, z: 35, scale: 10, opacity: 0.24 },
  { x: 8, y: 8.5, z: 42, scale: 8.5, opacity: 0.22 },
];

function createCloudTexture() {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext("2d");

  if (!context) return null;

  context.beginPath();
  context.moveTo(size * 0.12, size * 0.67);
  context.bezierCurveTo(
    size * 0.04,
    size * 0.6,
    size * 0.08,
    size * 0.47,
    size * 0.21,
    size * 0.46,
  );
  context.bezierCurveTo(
    size * 0.22,
    size * 0.31,
    size * 0.36,
    size * 0.25,
    size * 0.47,
    size * 0.39,
  );
  context.bezierCurveTo(
    size * 0.55,
    size * 0.18,
    size * 0.75,
    size * 0.22,
    size * 0.77,
    size * 0.43,
  );
  context.bezierCurveTo(
    size * 0.91,
    size * 0.42,
    size * 0.98,
    size * 0.53,
    size * 0.9,
    size * 0.66,
  );
  context.bezierCurveTo(
    size * 0.86,
    size * 0.76,
    size * 0.75,
    size * 0.78,
    size * 0.65,
    size * 0.76,
  );
  context.lineTo(size * 0.25, size * 0.76);
  context.bezierCurveTo(
    size * 0.17,
    size * 0.78,
    size * 0.11,
    size * 0.74,
    size * 0.12,
    size * 0.67,
  );
  context.closePath();

  const bodyGradient = context.createLinearGradient(0, size * 0.25, 0, size * 0.78);
  bodyGradient.addColorStop(0, "rgba(255, 255, 255, 0.78)");
  bodyGradient.addColorStop(0.55, "rgba(250, 253, 251, 0.68)");
  bodyGradient.addColorStop(1, "rgba(211, 231, 220, 0.48)");
  context.shadowColor = "rgba(99, 139, 116, 0.18)";
  context.shadowBlur = size * 0.04;
  context.shadowOffsetY = size * 0.035;
  context.fillStyle = bodyGradient;
  context.fill();
  context.shadowColor = "transparent";
  context.shadowBlur = 0;
  context.shadowOffsetY = 0;

  const highlights = [
    { x: 0.37, y: 0.43, r: 0.2 },
    { x: 0.64, y: 0.4, r: 0.2 },
  ];

  for (const highlight of highlights) {
    const gradient = context.createRadialGradient(
      highlight.x * size,
      highlight.y * size,
      0,
      highlight.x * size,
      highlight.y * size,
      highlight.r * size,
    );
    gradient.addColorStop(0, "rgba(255, 255, 255, 0.42)");
    gradient.addColorStop(0.58, "rgba(255, 255, 255, 0.2)");
    gradient.addColorStop(1, "rgba(255, 255, 255, 0)");
    context.fillStyle = gradient;
    context.fillRect(0, 0, size, size);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;

  return texture;
}

export function JourneyClouds({ tier }: JourneyCloudsProps) {
  const texture = useMemo(() => createCloudTexture(), []);
  const cloudRefs = useRef<(THREE.Group | null)[]>([]);
  const count = tier === "desktop" ? 6 : tier === "tablet" ? 4 : 3;
  const clouds = cloudPositions.slice(0, count);

  useEffect(() => {
    return () => {
      texture?.dispose();
    };
  }, [texture]);

  useFrame(({ clock }) => {
    const time = clock.elapsedTime;

    clouds.forEach((cloud, index) => {
      const group = cloudRefs.current[index];
      if (!group) return;
      group.position.x = cloud.x + Math.sin(time * 0.06 + index * 1.7) * 0.45;
      group.position.y =
        cloud.y + Math.cos(time * 0.05 + index * 1.3) * 0.12;
    });
  });

  return (
    <group>
      {clouds.map((cloud, index) => (
        <Billboard
          key={`${cloud.x}-${cloud.z}`}
          ref={(node) => {
            cloudRefs.current[index] = node;
          }}
          position={[cloud.x, cloud.y, cloud.z]}
          scale={[cloud.scale, cloud.scale * 0.52, 1]}
        >
          <mesh>
            <planeGeometry args={[1, 1]} />
            <meshBasicMaterial
              map={texture ?? undefined}
              color="#ffffff"
              side={THREE.DoubleSide}
              transparent
              opacity={cloud.opacity}
              depthWrite={false}
              depthTest
            />
          </mesh>
        </Billboard>
      ))}
    </group>
  );
}
