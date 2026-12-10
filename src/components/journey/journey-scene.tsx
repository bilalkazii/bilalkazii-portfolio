"use client";

import { JourneyCamera } from "./journey-camera";
import { JourneyCar } from "./journey-car";
import { JourneyClouds } from "./journey-clouds";
import { JourneyMilestones } from "./journey-milestone";
import { JourneyRoad } from "./journey-road";
import { JourneyTerrain } from "./journey-terrain";
import { JourneyTrees } from "./journey-trees";
import type { QualityTier } from "./journey-data";

type JourneySceneProps = {
  progressRef: { current: number };
  tier: QualityTier;
};

export function JourneyScene({ progressRef, tier }: JourneySceneProps) {
  const shadowMapSize =
    tier === "desktop" ? 2048 : tier === "tablet" ? 1024 : 512;

  return (
    <>
      <color attach="background" args={["#eff8f3"]} />
      <fog attach="fog" args={["#edf7f1", 34, 120]} />

      <ambientLight intensity={0.68} />
      <hemisphereLight args={["#ffffff", "#afd3c0", 0.58]} />
      <directionalLight
        position={[22, 30, 16]}
        intensity={2.3}
        color="#ffffff"
        castShadow={tier !== "mobile"}
        shadow-mapSize-width={shadowMapSize}
        shadow-mapSize-height={shadowMapSize}
        shadow-camera-left={-42}
        shadow-camera-right={42}
        shadow-camera-top={42}
        shadow-camera-bottom={-42}
        shadow-camera-near={1}
        shadow-camera-far={110}
        shadow-bias={-0.00025}
        shadow-normalBias={0.02}
      />
      <directionalLight
        position={[-18, 18, -8]}
        intensity={0.34}
        color="#dff3e7"
      />

      <JourneyTerrain tier={tier} />
      <JourneyRoad tier={tier} />
      <JourneyTrees tier={tier} />
      <JourneyClouds tier={tier} />
      <JourneyMilestones progressRef={progressRef} tier={tier} />
      <JourneyCar progressRef={progressRef} tier={tier} />
      <JourneyCamera progressRef={progressRef} tier={tier} />
    </>
  );
}
