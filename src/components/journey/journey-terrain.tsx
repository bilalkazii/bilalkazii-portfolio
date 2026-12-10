"use client";

import { useEffect, useMemo } from "react";
import * as THREE from "three";

import { createSeededRandom } from "./journey-random";
import { terrainHeight } from "./journey-terrain-height";
import type { QualityTier } from "./journey-data";

type JourneyTerrainProps = {
  tier: QualityTier;
};

function createGroundTexture() {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext("2d");

  if (!context) return null;

  context.fillStyle = "#e8f4ec";
  context.fillRect(0, 0, size, size);

  const patches = [
    { x: 0.18, y: 0.26, r: 0.32, color: "rgba(177, 216, 194, 0.55)" },
    { x: 0.72, y: 0.2, r: 0.28, color: "rgba(198, 226, 209, 0.6)" },
    { x: 0.5, y: 0.62, r: 0.38, color: "rgba(185, 220, 200, 0.5)" },
    { x: 0.86, y: 0.78, r: 0.26, color: "rgba(167, 209, 185, 0.45)" },
    { x: 0.1, y: 0.82, r: 0.24, color: "rgba(199, 226, 211, 0.55)" },
  ];

  for (const patch of patches) {
    const gradient = context.createRadialGradient(
      patch.x * size,
      patch.y * size,
      0,
      patch.x * size,
      patch.y * size,
      patch.r * size,
    );
    gradient.addColorStop(0, patch.color);
    gradient.addColorStop(1, "rgba(232, 244, 236, 0)");
    context.fillStyle = gradient;
    context.fillRect(0, 0, size, size);
  }

  const random = createSeededRandom(2811);

  for (let index = 0; index < 950; index += 1) {
    const alpha = 0.015 + random() * 0.035;
    context.fillStyle = `rgba(44, 112, 80, ${alpha})`;
    context.beginPath();
    context.arc(
      random() * size,
      random() * size,
      0.5 + random() * 1.2,
      0,
      Math.PI * 2,
    );
    context.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(2.4, 2.2);
  texture.anisotropy = 4;

  return texture;
}

export function JourneyTerrain({ tier }: JourneyTerrainProps) {
  const texture = useMemo(() => createGroundTexture(), []);

  const geometry = useMemo(() => {
    const segments =
      tier === "desktop" ? 140 : tier === "tablet" ? 100 : 64;
    const plane = new THREE.PlaneGeometry(
      140,
      130,
      segments,
      Math.round(segments * 0.9),
    );

    plane.rotateX(-Math.PI / 2);
    plane.translate(0, 0, 18);

    const positions = plane.attributes.position;
    const colors = new Float32Array(positions.count * 3);
    const lowColor = new THREE.Color("#fbfefc");
    const highColor = new THREE.Color("#cfe6d9");
    const vertexColor = new THREE.Color();

    for (let index = 0; index < positions.count; index += 1) {
      const x = positions.getX(index);
      const z = positions.getZ(index);
      const height = terrainHeight(x, z);
      positions.setY(index, height);

      const blend = Math.min(1, height / 3.4) * 0.72;
      vertexColor
        .copy(lowColor)
        .lerp(highColor, blend)
        .multiplyScalar(1 + Math.sin(x * 0.65 + z * 0.42) * 0.012);

      colors[index * 3] = vertexColor.r;
      colors[index * 3 + 1] = vertexColor.g;
      colors[index * 3 + 2] = vertexColor.b;
    }

    positions.needsUpdate = true;
    plane.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    plane.computeVertexNormals();
    plane.computeBoundingSphere();

    return plane;
  }, [tier]);

  useEffect(() => {
    return () => {
      texture?.dispose();
      geometry.dispose();
    };
  }, [geometry, texture]);

  return (
    <mesh geometry={geometry} receiveShadow>
      <meshStandardMaterial
        map={texture ?? undefined}
        vertexColors
        roughness={1}
        metalness={0}
      />
    </mesh>
  );
}
