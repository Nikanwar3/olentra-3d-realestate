"use client";

import { Sky, Stars } from "@react-three/drei";
import type { LightingMode } from "@/lib/store";

const SUN_POSITIONS: Record<LightingMode, [number, number, number]> = {
  day: [40, 60, 20],
  sunset: [60, 8, -10],
  night: [-30, 5, -40],
};

const SKY_TURBIDITY: Record<LightingMode, number> = {
  day: 4,
  sunset: 8,
  night: 10,
};

const LIGHT_INTENSITY: Record<LightingMode, number> = {
  day: 2.2,
  sunset: 1.3,
  night: 0.25,
};

const LIGHT_COLOR: Record<LightingMode, string> = {
  day: "#ffffff",
  sunset: "#ffb37a",
  night: "#5c6ea8",
};

const AMBIENT_INTENSITY: Record<LightingMode, number> = {
  day: 0.65,
  sunset: 0.45,
  night: 0.18,
};

export default function LightingRig({ mode }: { mode: LightingMode }) {
  return (
    <>
      <ambientLight intensity={AMBIENT_INTENSITY[mode]} color={mode === "night" ? "#3a4a7a" : "#ffffff"} />
      <directionalLight
        position={SUN_POSITIONS[mode]}
        intensity={LIGHT_INTENSITY[mode]}
        color={LIGHT_COLOR[mode]}
        castShadow
        shadow-mapSize={[2048, 2048]}
      />
      {mode === "night" ? (
        <Stars radius={120} depth={60} count={3000} factor={3} fade speed={0.5} />
      ) : (
        <Sky sunPosition={SUN_POSITIONS[mode]} turbidity={SKY_TURBIDITY[mode]} rayleigh={mode === "sunset" ? 3 : 1} />
      )}
    </>
  );
}
