"use client";

/* eslint-disable react-hooks/immutability -- React Three Fiber scene objects and shared resources are mutable. */

import { RoundedBox } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

import { journeyCurve } from "./journey-curve";
import type { QualityTier } from "./journey-data";

type JourneyCarProps = {
  progressRef: { current: number };
  tier: QualityTier;
};

type HullSection = {
  z: number;
  halfWidth: number;
  yLow: number;
  yHigh: number;
};

const hullSections: HullSection[] = [
  { z: 2.25, halfWidth: 0.1, yLow: 0.3, yHigh: 0.35 },
  { z: 1.82, halfWidth: 0.15, yLow: 0.27, yHigh: 0.41 },
  { z: 1.28, halfWidth: 0.22, yLow: 0.24, yHigh: 0.5 },
  { z: 0.62, halfWidth: 0.29, yLow: 0.22, yHigh: 0.57 },
  { z: 0.05, halfWidth: 0.33, yLow: 0.21, yHigh: 0.59 },
  { z: -0.58, halfWidth: 0.28, yLow: 0.22, yHigh: 0.56 },
  { z: -1.15, halfWidth: 0.21, yLow: 0.25, yHigh: 0.49 },
  { z: -1.45, halfWidth: 0.12, yLow: 0.29, yHigh: 0.43 },
];

const wheelLayout = [
  { x: -0.74, z: 1.35, front: true },
  { x: 0.74, z: 1.35, front: true },
  { x: -0.74, z: -1.3, front: false },
  { x: 0.74, z: -1.3, front: false },
];

const roadSurfaceY = 0.122;
const wheelRadius = 0.33;
const curveLength = journeyCurve.getLength();
const finalCarProgressLimit = 0.94;

function createHullGeometry() {
  const positions: number[] = [];
  const indices: number[] = [];

  for (const section of hullSections) {
    const { z, halfWidth, yLow, yHigh } = section;
    const shoulder = yLow + 0.055;

    positions.push(
      -halfWidth,
      yLow,
      z,
      -halfWidth,
      shoulder,
      z,
      -halfWidth * 0.87,
      yHigh,
      z,
      halfWidth * 0.87,
      yHigh,
      z,
      halfWidth,
      shoulder,
      z,
      halfWidth,
      yLow,
      z,
    );
  }

  const ringSize = 6;
  for (let section = 0; section < hullSections.length - 1; section += 1) {
    for (let side = 0; side < ringSize; side += 1) {
      const a = section * ringSize + side;
      const b = section * ringSize + ((side + 1) % ringSize);
      const c = (section + 1) * ringSize + side;
      const d = (section + 1) * ringSize + ((side + 1) % ringSize);

      indices.push(a, b, c, b, d, c);
    }
  }

  const addCap = (sectionIndex: number) => {
    const section = hullSections[sectionIndex];
    const ringStart = sectionIndex * ringSize;
    const center = positions.length / 3;

    positions.push(0, (section.yLow + section.yHigh) * 0.5, section.z);

    for (let side = 0; side < ringSize; side += 1) {
      indices.push(
        center,
        ringStart + side,
        ringStart + ((side + 1) % ringSize),
      );
    }
  };

  addCap(0);
  addCap(hullSections.length - 1);

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(positions, 3),
  );
  geometry.setIndex(indices);
  geometry.computeVertexNormals();

  return geometry;
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function dampAngle(current: number, target: number, damping: number) {
  const difference = Math.atan2(
    Math.sin(target - current),
    Math.cos(target - current),
  );
  return current + difference * damping;
}

type SuspensionArmProps = {
  start: [number, number, number];
  end: [number, number, number];
  geometry: THREE.CylinderGeometry;
  material: THREE.Material;
};

function SuspensionArm({
  start,
  end,
  geometry,
  material,
}: SuspensionArmProps) {
  const transform = useMemo(() => {
    const from = new THREE.Vector3(...start);
    const to = new THREE.Vector3(...end);
    const direction = to.clone().sub(from);
    const length = direction.length();
    const midpoint = from.clone().add(to).multiplyScalar(0.5);
    const quaternion = new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      direction.normalize(),
    );

    return {
      position: midpoint.toArray() as [number, number, number],
      quaternion,
      length,
    };
  }, [start, end]);

  return (
    <mesh
      geometry={geometry}
      material={material}
      position={transform.position}
      quaternion={transform.quaternion}
      scale={[1, transform.length, 1]}
    />
  );
}

export function JourneyCar({ progressRef, tier }: JourneyCarProps) {
  const carRef = useRef<THREE.Group>(null);
  const bodyRef = useRef<THREE.Group>(null);
  const wheelPivotRefs = useRef<(THREE.Group | null)[]>([]);
  const wheelSpinRefs = useRef<(THREE.Group | null)[]>([]);
  const smoothedProgress = useRef(0);
  const initialised = useRef(false);
  const yaw = useRef(0);
  const steering = useRef(0);
  const lean = useRef(0);
  const wheelSpin = useRef(0);
  const lastRouteProgress = useRef<number | null>(null);

  const progressOffset =
    tier === "mobile" ? 0.032 : tier === "tablet" ? 0.018 : 0;
  const smoothedOffset = useRef(progressOffset);

  const materials = useMemo(() => {
    const body = new THREE.MeshStandardMaterial({
      color: "#f8fcfa",
      roughness: 0.38,
      metalness: 0.08,
      side: THREE.DoubleSide,
    });
    const mint = new THREE.MeshStandardMaterial({
      color: "#9fe2bd",
      roughness: 0.4,
      metalness: 0.06,
    });
    const emerald = new THREE.MeshStandardMaterial({
      color: "#0c7a4b",
      roughness: 0.36,
      metalness: 0.1,
    });
    const carbon = new THREE.MeshStandardMaterial({
      color: "#153b2d",
      roughness: 0.58,
      metalness: 0.02,
    });
    const tire = new THREE.MeshStandardMaterial({
      color: "#18362b",
      roughness: 0.92,
      metalness: 0,
    });
    const rim = new THREE.MeshStandardMaterial({
      color: "#d9f4e5",
      roughness: 0.34,
      metalness: 0.18,
    });
    const cockpit = new THREE.MeshStandardMaterial({
      color: "#0f2920",
      roughness: 0.45,
      metalness: 0.04,
    });
    const visor = new THREE.MeshStandardMaterial({
      color: "#2c5f4a",
      roughness: 0.22,
      metalness: 0.28,
    });
    const glow = new THREE.MeshStandardMaterial({
      color: "#5cc38e",
      emissive: "#36b47a",
      emissiveIntensity: 1.1,
      roughness: 0.28,
      metalness: 0.04,
    });

    return {
      body,
      mint,
      emerald,
      carbon,
      tire,
      rim,
      cockpit,
      visor,
      glow,
    };
  }, []);

  const geometries = useMemo(() => {
    const wheelSegments = tier === "mobile" ? 12 : 20;
    const tire = new THREE.CylinderGeometry(
      wheelRadius,
      wheelRadius,
      0.32,
      wheelSegments,
      1,
    );
    tire.rotateZ(Math.PI / 2);

    const rim = new THREE.CylinderGeometry(
      0.21,
      0.21,
      0.33,
      wheelSegments,
      1,
    );
    rim.rotateZ(Math.PI / 2);

    const rimFace = new THREE.CylinderGeometry(
      0.208,
      0.208,
      0.016,
      wheelSegments,
      1,
    );
    rimFace.rotateZ(Math.PI / 2);

    const hub = new THREE.CylinderGeometry(
      0.058,
      0.058,
      0.02,
      tier === "mobile" ? 8 : 12,
      1,
    );
    hub.rotateZ(Math.PI / 2);

    return {
      hull: createHullGeometry(),
      tire,
      rim,
      rimFace,
      hub,
      spoke: new THREE.BoxGeometry(0.014, 0.31, 0.03),
      shadow: new THREE.CircleGeometry(1, tier === "mobile" ? 18 : 28),
      arm: new THREE.CylinderGeometry(0.014, 0.014, 1, 5, 1),
    };
  }, [tier]);

  useEffect(() => {
    return () => {
      Object.values(materials).forEach((material) => material.dispose());
      Object.values(geometries).forEach((geometry) => geometry.dispose());
    };
  }, [geometries, materials]);

  useFrame((state, rawDelta) => {
    const car = carRef.current;
    const body = bodyRef.current;
    if (!car || !body) return;

    const delta = Math.min(rawDelta, 0.05);
    const target = clamp(progressRef.current, 0, 1);

    if (!initialised.current) {
      smoothedProgress.current = target;
      initialised.current = true;
    } else {
      const progressDamping = 1 - Math.exp(-delta * 4.6);
      smoothedProgress.current +=
        (target - smoothedProgress.current) * progressDamping;
    }

    const offsetDamping = 1 - Math.exp(-delta * 5);
    smoothedOffset.current +=
      (progressOffset - smoothedOffset.current) * offsetDamping;

    const finalLimit = tier === "mobile" ? 0.9998 : finalCarProgressLimit;
    const t = clamp(
      smoothedProgress.current + smoothedOffset.current,
      0,
      finalLimit,
    );
    const travelled =
      lastRouteProgress.current === null
        ? 0
        : (t - lastRouteProgress.current) * curveLength;
    lastRouteProgress.current = t;
    const point = journeyCurve.getPointAt(t);
    const tangent = journeyCurve.getTangentAt(t);
    const yawTarget = Math.atan2(tangent.x, tangent.z);
    const rotationDamping = 1 - Math.exp(-delta * 6.5);

    yaw.current = dampAngle(yaw.current, yawTarget, rotationDamping);

    const lookAhead = journeyCurve.getTangentAt(Math.min(0.9998, t + 0.018));
    const headingAhead = Math.atan2(lookAhead.x, lookAhead.z);
    const bend = Math.atan2(
      Math.sin(headingAhead - yawTarget),
      Math.cos(headingAhead - yawTarget),
    );
    const steeringTarget = clamp(bend * 3.1, -0.34, 0.34);
    const steeringDamping = 1 - Math.exp(-delta * 7);

    steering.current +=
      (steeringTarget - steering.current) * steeringDamping;
    lean.current +=
      (steeringTarget * 0.16 - lean.current) * steeringDamping;

    wheelSpin.current += travelled / wheelRadius;

    car.position.set(point.x, roadSurfaceY, point.z);
    car.rotation.y = yaw.current;

    body.rotation.z = lean.current;

    wheelPivotRefs.current.forEach((pivot, index) => {
      if (!pivot) return;
      pivot.rotation.y = wheelLayout[index].front ? steering.current : 0;
    });

    wheelSpinRefs.current.forEach((wheel) => {
      if (!wheel) return;
      wheel.rotation.x = wheelSpin.current;
    });

    const glowPulse = 0.95 + Math.sin(state.clock.elapsedTime * 2.2) * 0.12;
    materials.glow.emissiveIntensity = glowPulse;
  });

  return (
    <group ref={carRef} position={[0, roadSurfaceY, 0]}>
      <mesh
        geometry={geometries.shadow}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.006, -0.05]}
        scale={[0.98, 1.92, 1]}
        renderOrder={1}
      >
        <meshBasicMaterial
          color="#073d27"
          transparent
          opacity={tier === "mobile" ? 0.11 : 0.16}
          depthWrite={false}
        />
      </mesh>

      <group ref={bodyRef}>
        <mesh
          geometry={geometries.hull}
          material={materials.body}
          castShadow
        />

        <mesh position={[0, 0.17, 0.02]} material={materials.carbon} castShadow>
          <boxGeometry args={[0.98, 0.045, 2.62]} />
        </mesh>

        <mesh position={[0, 0.152, 0.02]} material={materials.emerald}>
          <boxGeometry args={[0.78, 0.024, 2.25]} />
        </mesh>

        <mesh position={[0, 0.586, 0.76]} material={materials.mint}>
          <boxGeometry args={[0.085, 0.014, 0.96]} />
        </mesh>
        <mesh position={[0, 0.589, 0.76]} material={materials.emerald}>
          <boxGeometry args={[0.018, 0.012, 0.82]} />
        </mesh>
        <mesh
          position={[0, 0.635, -0.86]}
          rotation={[-0.09, 0, 0]}
          material={materials.mint}
          castShadow
        >
          <boxGeometry args={[0.028, 0.26, 0.94]} />
        </mesh>
        <mesh position={[0, 0.34, 2.19]} material={materials.emerald}>
          <boxGeometry args={[0.13, 0.04, 0.12]} />
        </mesh>

        <mesh
          position={[0, 0.604, 0.3]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={[1, 1.55, 1]}
          material={materials.cockpit}
        >
          <circleGeometry args={[0.215, tier === "mobile" ? 16 : 24]} />
        </mesh>

        <mesh position={[0, 0.71, 0.29]} material={materials.body} castShadow>
          <sphereGeometry args={[0.155, tier === "mobile" ? 12 : 18, 8]} />
        </mesh>

        <mesh
          position={[0, 0.718, 0.37]}
          scale={[0.13, 0.085, 0.075]}
          material={materials.visor}
        >
          <sphereGeometry args={[1, 14, 8]} />
        </mesh>

        <mesh
          position={[0, 0.685, 0.25]}
          rotation={[Math.PI / 2, 0, 0]}
          material={materials.carbon}
          castShadow
        >
          <torusGeometry
            args={[
              0.285,
              0.027,
              tier === "mobile" ? 5 : 7,
              tier === "mobile" ? 18 : 28,
            ]}
          />
        </mesh>

        <mesh position={[0, 0.632, 0.525]} material={materials.carbon}>
          <boxGeometry args={[0.035, 0.115, 0.035]} />
        </mesh>

        <RoundedBox
          args={[0.3, 0.25, 0.43]}
          radius={0.075}
          smoothness={tier === "mobile" ? 2 : 3}
          position={[0, 0.66, -0.36]}
          material={materials.mint}
          castShadow
        />
        <mesh position={[0, 0.69, -0.16]} material={materials.carbon}>
          <boxGeometry args={[0.2, 0.115, 0.05]} />
        </mesh>

        <mesh position={[0, 0.84, -0.34]} material={materials.emerald}>
          <boxGeometry args={[0.17, 0.045, 0.08]} />
        </mesh>
        <mesh position={[0, 0.8, -0.34]} material={materials.carbon}>
          <boxGeometry args={[0.055, 0.09, 0.055]} />
        </mesh>

        {[-1, 1].map((side) => (
          <group key={`sidepod-${side}`}>
            <RoundedBox
              args={[0.45, 0.31, 1.2]}
              radius={0.085}
              smoothness={tier === "mobile" ? 2 : 3}
              position={[side * 0.38, 0.35, -0.28]}
              rotation={[0, side * -0.035, 0]}
              material={materials.body}
              castShadow
            />
            <mesh
              position={[side * 0.38, 0.5, -0.26]}
              material={materials.mint}
            >
              <boxGeometry args={[0.32, 0.018, 0.78]} />
            </mesh>
            <RoundedBox
              args={[0.27, 0.17, 0.08]}
              radius={0.03}
              smoothness={2}
              position={[side * 0.37, 0.36, 0.34]}
              material={materials.cockpit}
            />
            <mesh
              position={[side * 0.39, 0.2, -0.02]}
              material={materials.mint}
            >
              <boxGeometry args={[0.035, 0.055, 1.35]} />
            </mesh>
          </group>
        ))}

        <mesh position={[0, 0.6, 0.58]} material={materials.carbon}>
          <boxGeometry args={[0.05, 0.05, 0.13]} />
        </mesh>
        {[-1, 1].map((side) => (
          <group key={`mirror-${side}`}>
            <mesh
              position={[side * 0.37, 0.63, 0.55]}
              material={materials.emerald}
              castShadow
            >
              <boxGeometry args={[0.12, 0.065, 0.045]} />
            </mesh>
            <mesh
              position={[side * 0.29, 0.6, 0.54]}
              rotation={[0, 0, side * 0.32]}
              material={materials.carbon}
            >
              <boxGeometry args={[0.13, 0.018, 0.018]} />
            </mesh>
          </group>
        ))}

        <group position={[0, 0.84, -1.82]}>
          <mesh material={materials.body} castShadow>
            <boxGeometry args={[1.43, 0.045, 0.36]} />
          </mesh>
          <mesh
            position={[0, 0.09, -0.08]}
            rotation={[0.16, 0, 0]}
            material={materials.mint}
            castShadow
          >
            <boxGeometry args={[1.34, 0.04, 0.24]} />
          </mesh>
          <mesh
            position={[0, -0.17, 0.01]}
            material={materials.emerald}
            castShadow
          >
            <boxGeometry args={[1.05, 0.026, 0.14]} />
          </mesh>
          {[-1, 1].map((side) => (
            <group key={`rear-wing-${side}`}>
              <mesh
                position={[side * 0.715, 0, 0.04]}
                material={materials.body}
                castShadow
              >
                <boxGeometry args={[0.038, 0.45, 0.5]} />
              </mesh>
              <mesh
                position={[side * 0.715, 0.025, 0.255]}
                material={materials.emerald}
              >
                <boxGeometry args={[0.045, 0.34, 0.035]} />
              </mesh>
              <mesh
                position={[side * 0.24, -0.28, 0.28]}
                rotation={[0.12, 0, 0]}
                material={materials.carbon}
                castShadow
              >
                <boxGeometry args={[0.035, 0.42, 0.075]} />
              </mesh>
            </group>
          ))}
          <mesh position={[0, -0.22, -0.1]} material={materials.glow}>
            <boxGeometry args={[0.16, 0.045, 0.02]} />
          </mesh>
        </group>

        <group position={[0, 0.19, 2.08]}>
          <mesh material={materials.body} castShadow>
            <boxGeometry args={[1.76, 0.045, 0.36]} />
          </mesh>
          <mesh
            position={[0, 0.075, -0.075]}
            rotation={[0.12, 0, 0]}
            material={materials.mint}
            castShadow
          >
            <boxGeometry args={[1.62, 0.038, 0.24]} />
          </mesh>
          <mesh
            position={[0, 0.125, -0.15]}
            rotation={[0.18, 0, 0]}
            material={materials.emerald}
          >
            <boxGeometry args={[1.48, 0.025, 0.16]} />
          </mesh>
          {[-1, 1].map((side) => (
            <group key={`front-wing-${side}`}>
              <mesh
                position={[side * 0.878, 0.09, 0.02]}
                material={materials.body}
                castShadow
              >
                <boxGeometry args={[0.034, 0.3, 0.48]} />
              </mesh>
              <mesh
                position={[side * 0.878, 0.1, 0.265]}
                material={materials.emerald}
              >
                <boxGeometry args={[0.04, 0.22, 0.035]} />
              </mesh>
              <mesh
                position={[side * 0.16, -0.015, -0.2]}
                material={materials.carbon}
              >
                <boxGeometry args={[0.032, 0.12, 0.12]} />
              </mesh>
            </group>
          ))}
        </group>

        <SuspensionArm
          start={[-0.2, 0.37, 1.45]}
          end={[-0.57, 0.35, 1.35]}
          geometry={geometries.arm}
          material={materials.carbon}
        />
        <SuspensionArm
          start={[-0.2, 0.29, 1.35]}
          end={[-0.57, 0.33, 1.28]}
          geometry={geometries.arm}
          material={materials.carbon}
        />
        <SuspensionArm
          start={[0.2, 0.37, 1.45]}
          end={[0.57, 0.35, 1.35]}
          geometry={geometries.arm}
          material={materials.carbon}
        />
        <SuspensionArm
          start={[0.2, 0.29, 1.35]}
          end={[0.57, 0.33, 1.28]}
          geometry={geometries.arm}
          material={materials.carbon}
        />
        <SuspensionArm
          start={[-0.18, 0.37, -1.18]}
          end={[-0.58, 0.35, -1.3]}
          geometry={geometries.arm}
          material={materials.carbon}
        />
        <SuspensionArm
          start={[-0.18, 0.29, -1.3]}
          end={[-0.58, 0.33, -1.23]}
          geometry={geometries.arm}
          material={materials.carbon}
        />
        <SuspensionArm
          start={[0.18, 0.37, -1.18]}
          end={[0.58, 0.35, -1.3]}
          geometry={geometries.arm}
          material={materials.carbon}
        />
        <SuspensionArm
          start={[0.18, 0.29, -1.3]}
          end={[0.58, 0.33, -1.23]}
          geometry={geometries.arm}
          material={materials.carbon}
        />

        {[-0.22, 0, 0.22].map((x) => (
          <mesh
            key={`diffuser-${x}`}
            position={[x, 0.19, -1.35]}
            rotation={[-0.15, 0, 0]}
            material={materials.carbon}
          >
            <boxGeometry args={[0.035, 0.16, 0.38]} />
          </mesh>
        ))}
      </group>

      {wheelLayout.map((wheel, index) => (
        <group
          key={`wheel-pivot-${index}`}
          ref={(node) => {
            wheelPivotRefs.current[index] = node;
          }}
          position={[wheel.x, wheelRadius, wheel.z]}
        >
          <group
            ref={(node) => {
              wheelSpinRefs.current[index] = node;
            }}
          >
            <mesh
              geometry={geometries.tire}
              material={materials.tire}
              castShadow
            />
            <mesh geometry={geometries.rim} material={materials.rim} />
            {[-1, 1].map((face) => (
              <group
                key={`wheel-face-${face}`}
                position={[face * 0.169, 0, 0]}
              >
                <mesh
                  geometry={geometries.rimFace}
                  material={materials.rim}
                />
                <mesh
                  geometry={geometries.hub}
                  material={materials.emerald}
                  position={[face * 0.009, 0, 0]}
                />
                {[0, Math.PI / 3, (Math.PI * 2) / 3].map((angle) => (
                  <mesh
                    key={`spoke-${face}-${angle}`}
                    geometry={geometries.spoke}
                    material={materials.emerald}
                    position={[face * 0.011, 0, 0]}
                    rotation={[angle, 0, 0]}
                  />
                ))}
              </group>
            ))}
          </group>
        </group>
      ))}
    </group>
  );
}
