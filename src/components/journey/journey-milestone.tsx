"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

import { chapterPoint } from "./journey-curve";
import {
  journeyChapterIndexAtProgress,
  journeyChapters,
  type QualityTier,
} from "./journey-data";

type JourneyMilestonesProps = {
  progressRef: { current: number };
  tier: QualityTier;
};

export function JourneyMilestones({
  progressRef,
  tier,
}: JourneyMilestonesProps) {
  const markers = useMemo(
    () =>
      journeyChapters.map((chapter, index) => ({
        ...chapter,
        point: chapterPoint(index, journeyChapters.length),
      })),
    [],
  );

  const ringRefs = useRef<(THREE.Mesh | null)[]>([]);
  const beaconRef = useRef<THREE.Group>(null);
  const beaconLightRef = useRef<THREE.PointLight>(null);
  const lastMarker = markers[markers.length - 1];

  useFrame(({ clock }, delta) => {
    const activeIndex = journeyChapterIndexAtProgress(progressRef.current);
    const damping = 1 - Math.exp(-delta * 5.5);

    ringRefs.current.forEach((ring, index) => {
      if (!ring) return;
      const target = index === activeIndex ? 1.24 : 1;
      ring.scale.x += (target - ring.scale.x) * damping;
      ring.scale.y += (target - ring.scale.y) * damping;
      ring.scale.z += (target - ring.scale.z) * damping;

      const material = ring.material as THREE.MeshStandardMaterial;
      if (material) {
        const emissiveTarget = index === activeIndex ? 0.9 : 0.18;
        material.emissiveIntensity +=
          (emissiveTarget - material.emissiveIntensity) * damping;
      }
    });

    if (beaconRef.current) {
      beaconRef.current.rotation.y = clock.elapsedTime * 0.22;
      beaconRef.current.position.y =
        2.25 + Math.sin(clock.elapsedTime * 0.75) * 0.14;
    }

    if (beaconLightRef.current) {
      beaconLightRef.current.intensity =
        2.4 + Math.sin(clock.elapsedTime * 1.1) * 0.35;
    }
  });

  return (
    <group>
      {markers.map((marker, index) => (
        <group
          key={marker.id}
          position={[marker.point.x, 0, marker.point.z]}
        >
          <mesh position={[0, 0.16, 0]} receiveShadow>
            <cylinderGeometry
              args={[
                0.95,
                0.95,
                0.08,
                tier === "mobile" ? 20 : 32,
              ]}
            />
            <meshStandardMaterial color="#f1faf5" roughness={0.92} />
          </mesh>
          <mesh position={[0, 0.212, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <torusGeometry
              args={[
                0.82,
                0.024,
                tier === "mobile" ? 6 : 8,
                tier === "mobile" ? 24 : 40,
              ]}
            />
            <meshStandardMaterial
              color="#9ec8b3"
              roughness={0.8}
              metalness={0}
            />
          </mesh>
          <mesh
            ref={(node) => {
              ringRefs.current[index] = node;
            }}
            position={[0, 0.225, 0]}
            rotation={[-Math.PI / 2, 0, 0]}
          >
            <torusGeometry
              args={[
                0.6,
                0.045,
                tier === "mobile" ? 6 : 8,
                tier === "mobile" ? 24 : 40,
              ]}
            />
            <meshStandardMaterial
              color="#0c7a4b"
              emissive="#0c7a4b"
              emissiveIntensity={0.18}
              roughness={0.45}
              metalness={0.08}
            />
          </mesh>
        </group>
      ))}

      <group position={[lastMarker.point.x, 0, lastMarker.point.z]}>
        <mesh position={[0, 0.17, 0]} receiveShadow>
          <cylinderGeometry args={[1.25, 1.25, 0.1, 36]} />
          <meshStandardMaterial color="#f1faf5" roughness={0.9} />
        </mesh>
        <mesh position={[0, 0.228, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.1, 0.026, 8, 48]} />
          <meshStandardMaterial color="#9ec8b3" roughness={0.8} />
        </mesh>
        <mesh position={[0, 0.24, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.9, 0.05, 8, 48]} />
          <meshStandardMaterial
            color="#0c7a4b"
            emissive="#0c7a4b"
            emissiveIntensity={1.1}
            roughness={0.35}
            metalness={0.1}
          />
        </mesh>
        <mesh position={[0, 2.6, 0]}>
          <coneGeometry args={[0.58, 5, 20, 1, true]} />
          <meshBasicMaterial
            color="#5cc38e"
            transparent
            opacity={0.08}
            side={THREE.DoubleSide}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
        <group ref={beaconRef} position={[0, 2.25, 0]}>
          <mesh>
            <octahedronGeometry args={[0.64, 0]} />
            <meshStandardMaterial
              color="#0c7a4b"
              emissive="#1a9c61"
              emissiveIntensity={0.7}
              roughness={0.3}
              metalness={0.12}
            />
          </mesh>
          <mesh scale={1.55}>
            <octahedronGeometry args={[0.64, 0]} />
            <meshBasicMaterial
              color="#7bd6a7"
              transparent
              opacity={0.12}
              depthWrite={false}
            />
          </mesh>
        </group>
        <pointLight
          ref={beaconLightRef}
          position={[0, 2.2, 0]}
          color="#4fbf8c"
          intensity={2.4}
          distance={8}
          decay={2}
        />
      </group>
    </group>
  );
}
