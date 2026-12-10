import { journeyCurve } from "./journey-curve";

const SAMPLE_COUNT = 180;

const roadSamples = Array.from({ length: SAMPLE_COUNT }, (_, index) =>
  journeyCurve.getPointAt(index / (SAMPLE_COUNT - 1)),
);

const hillBumps = [
  { x: -30, z: 0, radius: 18, height: 3.1 },
  { x: 30, z: 12, radius: 16, height: 2.8 },
  { x: 28, z: 38, radius: 17, height: 3.4 },
  { x: -29, z: 35, radius: 16, height: 3 },
  { x: 2, z: 60, radius: 22, height: 3.8 },
  { x: -38, z: -20, radius: 18, height: 2.5 },
  { x: 18, z: -16, radius: 14, height: 2.2 },
];

function smoothstep(edge0: number, edge1: number, value: number) {
  const t = Math.min(1, Math.max(0, (value - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

export function distanceToRoad(x: number, z: number) {
  let nearest = Number.POSITIVE_INFINITY;

  for (const sample of roadSamples) {
    const dx = x - sample.x;
    const dz = z - sample.z;
    const distance = Math.sqrt(dx * dx + dz * dz);
    if (distance < nearest) nearest = distance;
  }

  return nearest;
}

export function terrainHeight(x: number, z: number) {
  const distance = distanceToRoad(x, z);
  const awayFromRoad = smoothstep(3.2, 7.5, distance);

  if (awayFromRoad <= 0) return 0;

  const rolling =
    Math.sin(x * 0.12 + z * 0.075) * 0.22 +
    Math.cos(x * 0.06 - z * 0.1) * 0.2;

  let height = rolling * awayFromRoad;
  height += Math.min(2.4, Math.max(0, distance - 4) * 0.035) * awayFromRoad;

  for (const hill of hillBumps) {
    const dx = x - hill.x;
    const dz = z - hill.z;
    const influence = Math.exp(
      -(dx * dx + dz * dz) / (2 * hill.radius * hill.radius),
    );
    height += hill.height * influence * awayFromRoad;
  }

  return Math.min(4.2, Math.max(0, height));
}
