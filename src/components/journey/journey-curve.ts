import { CatmullRomCurve3, Vector3 } from "three";

const roadPoints = [
  new Vector3(-15, 0, 14),
  new Vector3(-12, 0, 7),
  new Vector3(-6, 0, 3),
  new Vector3(2, 0, 2),
  new Vector3(8, 0, 6),
  new Vector3(9, 0, 12),
  new Vector3(5, 0, 17),
  new Vector3(-1, 0, 18),
  new Vector3(-6, 0, 22),
  new Vector3(-6, 0, 29),
  new Vector3(-1, 0, 33),
  new Vector3(6, 0, 34),
  new Vector3(12, 0, 31),
];

export const journeyCurve = new CatmullRomCurve3(
  roadPoints,
  false,
  "catmullrom",
  0.5,
);

export function chapterProgress(index: number, total: number) {
  if (total <= 1) return 0;
  return Math.min(1, Math.max(0, index / (total - 1)));
}

export function chapterPoint(index: number, total: number) {
  return journeyCurve.getPointAt(chapterProgress(index, total));
}
