"use client";

import { useEffect, useMemo } from "react";
import * as THREE from "three";

import { journeyCurve } from "./journey-curve";
import type { QualityTier } from "./journey-data";

type JourneyRoadProps = {
  tier: QualityTier;
};

function createRibbonGeometry(width: number, height: number, segments: number) {
  const positions: number[] = [];
  const indices: number[] = [];
  const side = new THREE.Vector3();

  for (let index = 0; index <= segments; index += 1) {
    const t = index / segments;
    const point = journeyCurve.getPointAt(t);
    const tangent = journeyCurve.getTangentAt(t);
    tangent.y = 0;
    tangent.normalize();
    side.set(-tangent.z, 0, tangent.x);

    const leftX = point.x + side.x * width * 0.5;
    const leftZ = point.z + side.z * width * 0.5;
    const rightX = point.x - side.x * width * 0.5;
    const rightZ = point.z - side.z * width * 0.5;

    positions.push(leftX, height, leftZ, rightX, height, rightZ);

    if (index < segments) {
      const a = index * 2;
      const b = a + 1;
      const c = a + 2;
      const d = a + 3;
      indices.push(a, c, b, b, c, d);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(positions, 3),
  );
  geometry.setIndex(indices);
  geometry.computeVertexNormals();

  return geometry;
}

export function JourneyRoad({ tier }: JourneyRoadProps) {
  const segments = tier === "mobile" ? 128 : 220;

  const geometries = useMemo(
    () => ({
      shadow: createRibbonGeometry(5.2, 0.035, segments),
      edge: createRibbonGeometry(4, 0.07, segments),
      surface: createRibbonGeometry(2.9, 0.12, segments),
    }),
    [segments],
  );

  useEffect(() => {
    return () => {
      geometries.shadow.dispose();
      geometries.edge.dispose();
      geometries.surface.dispose();
    };
  }, [geometries]);

  return (
    <group>
      <mesh geometry={geometries.shadow} receiveShadow>
        <meshBasicMaterial
          color="#0a4d33"
          transparent
          opacity={0.11}
          depthWrite={false}
        />
      </mesh>

      <mesh geometry={geometries.edge} receiveShadow>
        <meshStandardMaterial
          color="#b3d4c1"
          roughness={1}
          metalness={0}
        />
      </mesh>

      <mesh geometry={geometries.surface} receiveShadow>
        <meshStandardMaterial
          color="#ffffff"
          roughness={0.82}
          metalness={0}
        />
      </mesh>
    </group>
  );
}
