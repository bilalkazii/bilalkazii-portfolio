"use client";

import { useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";

import { journeyCurve } from "./journey-curve";
import type { QualityTier } from "./journey-data";
import { createSeededRandom } from "./journey-random";
import { terrainHeight } from "./journey-terrain-height";

type JourneyTreesProps = {
  tier: QualityTier;
};

type Tree = {
  x: number;
  y: number;
  z: number;
  scale: number;
  rotation: number;
  color: string;
};

const pineColors = ["#3b936c", "#55a982", "#4b9c75", "#67b38f"];
const roundColors = ["#83c2a2", "#65ae88", "#93cdad"];

function createTrees(tier: QualityTier) {
  const count = tier === "desktop" ? 64 : tier === "tablet" ? 46 : 26;
  const random = createSeededRandom(tier === "mobile" ? 911 : 604);
  const pines: Tree[] = [];
  const rounds: Tree[] = [];

  for (let index = 0; index < count; index += 1) {
    const t = 0.015 + random() * 0.97;
    const point = journeyCurve.getPointAt(t);
    const tangent = journeyCurve.getTangentAt(t);
    const side = new THREE.Vector3(-tangent.z, 0, tangent.x).normalize();
    const direction = random() > 0.5 ? 1 : -1;
    const distance = 4.5 + random() * 12;
    const scale = 0.55 + random() * 0.6;

    const x =
      point.x + side.x * distance * direction + (random() - 0.5) * 1.8;
    const z =
      point.z + side.z * distance * direction + (random() - 0.5) * 1.8;
    const colorSet = random() > 0.35 ? pineColors : roundColors;
    const tree: Tree = {
      x,
      y: terrainHeight(x, z) + 0.02,
      z,
      scale,
      rotation: random() * Math.PI * 2,
      color: colorSet[Math.floor(random() * colorSet.length)],
    };

    if (random() > 0.3) {
      pines.push(tree);
    } else {
      rounds.push(tree);
    }
  }

  const anchors = [0.04, 0.13, 0.23, 0.33, 0.43, 0.53, 0.63, 0.73, 0.83, 0.93];

  anchors.forEach((t, index) => {
    const point = journeyCurve.getPointAt(t);
    const tangent = journeyCurve.getTangentAt(t);
    const side = new THREE.Vector3(-tangent.z, 0, tangent.x).normalize();
    const direction = index % 2 === 0 ? 1 : -1;
    const distance = 4.5 + (index % 3) * 1.8;
    const x = point.x + side.x * distance * direction;
    const z = point.z + side.z * distance * direction;
    const scale = 0.65 + random() * 0.35;
    const tree: Tree = {
      x,
      y: terrainHeight(x, z) + 0.02,
      z,
      scale,
      rotation: random() * Math.PI * 2,
      color:
        index % 3 === 0
          ? roundColors[Math.floor(random() * roundColors.length)]
          : pineColors[Math.floor(random() * pineColors.length)],
    };

    if (index % 3 === 0) {
      rounds.push(tree);
    } else {
      pines.push(tree);
    }
  });

  return { pines, rounds, all: [...pines, ...rounds] };
}

type GroundDetail = {
  x: number;
  y: number;
  z: number;
  scale: number;
  rotation: number;
  color: string;
};

const shrubColors = ["#8ec6a6", "#a1d2b4", "#7dbd98", "#95ccae"];

function createGroundDetails(tier: QualityTier) {
  const random = createSeededRandom(tier === "mobile" ? 333 : 728);
  const shrubCount = tier === "desktop" ? 42 : tier === "tablet" ? 30 : 16;
  const rockCount = tier === "desktop" ? 18 : tier === "tablet" ? 12 : 7;
  const shrubs: GroundDetail[] = [];
  const rocks: GroundDetail[] = [];

  for (let index = 0; index < shrubCount; index += 1) {
    const t = 0.02 + random() * 0.96;
    const point = journeyCurve.getPointAt(t);
    const tangent = journeyCurve.getTangentAt(t);
    const side = new THREE.Vector3(-tangent.z, 0, tangent.x).normalize();
    const direction = random() > 0.5 ? 1 : -1;
    const distance = 3.2 + random() * 9;
    const x =
      point.x + side.x * distance * direction + (random() - 0.5) * 1.6;
    const z =
      point.z + side.z * distance * direction + (random() - 0.5) * 1.6;

    shrubs.push({
      x,
      y: terrainHeight(x, z),
      z,
      scale: 0.18 + random() * 0.32,
      rotation: random() * Math.PI * 2,
      color: shrubColors[Math.floor(random() * shrubColors.length)],
    });
  }

  for (let index = 0; index < rockCount; index += 1) {
    const t = 0.03 + random() * 0.94;
    const point = journeyCurve.getPointAt(t);
    const tangent = journeyCurve.getTangentAt(t);
    const side = new THREE.Vector3(-tangent.z, 0, tangent.x).normalize();
    const direction = random() > 0.5 ? 1 : -1;
    const distance = 3.8 + random() * 8;
    const x =
      point.x + side.x * distance * direction + (random() - 0.5) * 1.2;
    const z =
      point.z + side.z * distance * direction + (random() - 0.5) * 1.2;

    rocks.push({
      x,
      y: terrainHeight(x, z),
      z,
      scale: 0.12 + random() * 0.25,
      rotation: random() * Math.PI * 2,
      color: "#b9ccc1",
    });
  }

  return { shrubs, rocks };
}

export function JourneyTrees({ tier }: JourneyTreesProps) {
  const { pines, rounds, all } = useMemo(() => createTrees(tier), [tier]);
  const { shrubs, rocks } = useMemo(() => createGroundDetails(tier), [tier]);
  const trunksRef = useRef<THREE.InstancedMesh>(null);
  const pineLowerRef = useRef<THREE.InstancedMesh>(null);
  const pineUpperRef = useRef<THREE.InstancedMesh>(null);
  const roundRef = useRef<THREE.InstancedMesh>(null);
  const shrubRef = useRef<THREE.InstancedMesh>(null);
  const rockRef = useRef<THREE.InstancedMesh>(null);

  useLayoutEffect(() => {
    const dummy = new THREE.Object3D();
    const color = new THREE.Color();

    const trunks = trunksRef.current;
    if (trunks) {
      all.forEach((tree, index) => {
        dummy.position.set(tree.x, tree.y + 0.35 * tree.scale, tree.z);
        dummy.rotation.set(0, tree.rotation, 0);
        dummy.scale.setScalar(tree.scale);
        dummy.updateMatrix();
        trunks.setMatrixAt(index, dummy.matrix);
      });
      trunks.instanceMatrix.needsUpdate = true;
      trunks.computeBoundingSphere();
    }

    const lower = pineLowerRef.current;
    if (lower) {
      pines.forEach((tree, index) => {
        dummy.position.set(tree.x, tree.y + 1.1 * tree.scale, tree.z);
        dummy.rotation.set(0, tree.rotation, 0);
        dummy.scale.setScalar(tree.scale);
        dummy.updateMatrix();
        lower.setMatrixAt(index, dummy.matrix);
        lower.setColorAt(index, color.set(tree.color));
      });
      lower.instanceMatrix.needsUpdate = true;
      if (lower.instanceColor) lower.instanceColor.needsUpdate = true;
      lower.computeBoundingSphere();
    }

    const upper = pineUpperRef.current;
    if (upper) {
      pines.forEach((tree, index) => {
        dummy.position.set(tree.x, tree.y + 1.68 * tree.scale, tree.z);
        dummy.rotation.set(0, tree.rotation + 0.2, 0);
        dummy.scale.setScalar(tree.scale);
        dummy.updateMatrix();
        upper.setMatrixAt(index, dummy.matrix);
        upper.setColorAt(
          index,
          color.set(tree.color).offsetHSL(0, -0.03, 0.055),
        );
      });
      upper.instanceMatrix.needsUpdate = true;
      if (upper.instanceColor) upper.instanceColor.needsUpdate = true;
      upper.computeBoundingSphere();
    }

    const roundCanopies = roundRef.current;
    if (roundCanopies) {
      rounds.forEach((tree, index) => {
        dummy.position.set(tree.x, tree.y + 1.25 * tree.scale, tree.z);
        dummy.rotation.set(0, tree.rotation, 0);
        dummy.scale.set(tree.scale, tree.scale * 0.9, tree.scale);
        dummy.updateMatrix();
        roundCanopies.setMatrixAt(index, dummy.matrix);
        roundCanopies.setColorAt(index, color.set(tree.color));
      });
      roundCanopies.instanceMatrix.needsUpdate = true;
      if (roundCanopies.instanceColor) roundCanopies.instanceColor.needsUpdate = true;
      roundCanopies.computeBoundingSphere();
    }

    const shrubMesh = shrubRef.current;
    if (shrubMesh) {
      shrubs.forEach((shrub, index) => {
        dummy.position.set(shrub.x, shrub.y + 0.32 * shrub.scale, shrub.z);
        dummy.rotation.set(0, shrub.rotation, 0);
        dummy.scale.set(shrub.scale * 1.3, shrub.scale * 0.72, shrub.scale);
        dummy.updateMatrix();
        shrubMesh.setMatrixAt(index, dummy.matrix);
        shrubMesh.setColorAt(index, color.set(shrub.color));
      });
      shrubMesh.instanceMatrix.needsUpdate = true;
      if (shrubMesh.instanceColor) shrubMesh.instanceColor.needsUpdate = true;
      shrubMesh.computeBoundingSphere();
    }

    const rockMesh = rockRef.current;
    if (rockMesh) {
      rocks.forEach((rock, index) => {
        dummy.position.set(rock.x, rock.y + 0.1, rock.z);
        dummy.rotation.set(0, rock.rotation, 0);
        dummy.scale.setScalar(rock.scale);
        dummy.updateMatrix();
        rockMesh.setMatrixAt(index, dummy.matrix);
        rockMesh.setColorAt(index, color.set(rock.color));
      });
      rockMesh.instanceMatrix.needsUpdate = true;
      if (rockMesh.instanceColor) rockMesh.instanceColor.needsUpdate = true;
      rockMesh.computeBoundingSphere();
    }
  }, [all, pines, rounds, rocks, shrubs]);

  const castShadows = tier !== "mobile";

  return (
    <group>
      <instancedMesh
        ref={trunksRef}
        args={[undefined, undefined, all.length]}
        castShadow={castShadows}
      >
        <cylinderGeometry args={[0.07, 0.11, 0.7, 6]} />
        <meshStandardMaterial color="#b0936f" roughness={1} metalness={0} />
      </instancedMesh>

      <instancedMesh
        ref={pineLowerRef}
        args={[undefined, undefined, pines.length]}
        castShadow={castShadows}
      >
        <coneGeometry args={[0.86, 1.6, 10]} />
        <meshStandardMaterial roughness={0.92} metalness={0} />
      </instancedMesh>

      <instancedMesh
        ref={pineUpperRef}
        args={[undefined, undefined, pines.length]}
        castShadow={castShadows}
      >
        <coneGeometry args={[0.58, 1.1, 10]} />
        <meshStandardMaterial roughness={0.92} metalness={0} />
      </instancedMesh>

      <instancedMesh
        ref={roundRef}
        args={[undefined, undefined, rounds.length]}
        castShadow={castShadows}
      >
        <sphereGeometry args={[0.76, 16, 12]} />
        <meshStandardMaterial roughness={0.92} metalness={0} />
      </instancedMesh>

      <instancedMesh
        ref={shrubRef}
        args={[undefined, undefined, shrubs.length]}
        castShadow={castShadows}
      >
        <sphereGeometry args={[1, 10, 8]} />
        <meshStandardMaterial roughness={0.96} metalness={0} />
      </instancedMesh>

      <instancedMesh
        ref={rockRef}
        args={[undefined, undefined, rocks.length]}
      >
        <dodecahedronGeometry args={[1, 0]} />
        <meshStandardMaterial roughness={1} metalness={0} />
      </instancedMesh>
    </group>
  );
}
