"use client";

import { PerformanceMonitor } from "@react-three/drei";
import { Canvas, useThree } from "@react-three/fiber";
import { Suspense, useEffect, useRef, useState } from "react";
import * as THREE from "three";

import { JourneyScene } from "./journey-scene";
import type { QualityTier } from "./journey-data";

type JourneyCanvasProps = {
  progressRef: { current: number };
  tier: QualityTier;
  active: boolean;
  onReady: () => void;
  onFallback: () => void;
};

function SceneReady({ onReady }: { onReady: () => void }) {
  const fired = useRef(false);

  useEffect(() => {
    if (fired.current) return;
    fired.current = true;

    let innerFrame = 0;
    const frame = requestAnimationFrame(() => {
      innerFrame = requestAnimationFrame(onReady);
    });

    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(innerFrame);
    };
  }, [onReady]);

  return null;
}

function ContextGuard({ onLost }: { onLost: () => void }) {
  const { gl } = useThree();

  useEffect(() => {
    const canvas = gl.domElement;
    const handleContextLost = (event: Event) => {
      event.preventDefault();
      onLost();
    };

    canvas.addEventListener("webglcontextlost", handleContextLost);
    return () => {
      canvas.removeEventListener("webglcontextlost", handleContextLost);
    };
  }, [gl, onLost]);

  return null;
}

export function JourneyCanvas({
  progressRef,
  tier,
  active,
  onReady,
  onFallback,
}: JourneyCanvasProps) {
  const maxDpr = tier === "desktop" ? 1.75 : tier === "tablet" ? 1.5 : 1.35;
  const [dpr, setDpr] = useState(tier === "mobile" ? 1.2 : 1.4);
  const effectiveDpr = Math.min(dpr, maxDpr);

  return (
    <Canvas
      className="absolute inset-0"
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        touchAction: "pan-y",
      }}
      shadows
      dpr={effectiveDpr}
      frameloop={active ? "always" : "demand"}
      camera={{
        position: [17, 18, 30],
        fov: tier === "mobile" ? 42 : tier === "tablet" ? 36 : 33,
        near: 0.1,
        far: 220,
      }}
      gl={{
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
        stencil: false,
      }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.NeutralToneMapping;
        gl.toneMappingExposure = 0.98;
        gl.shadowMap.type = THREE.PCFShadowMap;
      }}
    >
      <PerformanceMonitor
        onIncline={() => {
          setDpr((current) => Math.min(maxDpr, current + 0.15));
        }}
        onDecline={() => {
          setDpr((current) => Math.max(1, current - 0.25));
        }}
      />
      <SceneReady onReady={onReady} />
      <ContextGuard onLost={onFallback} />
      <Suspense fallback={null}>
        <JourneyScene progressRef={progressRef} tier={tier} />
      </Suspense>
    </Canvas>
  );
}
