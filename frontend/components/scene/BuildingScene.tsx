"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import * as THREE from "three";
import Site from "./Site";
import Tower from "./Tower";
import LightingRig from "./LightingRig";
import { BUILDING, FLOOR_HEIGHT } from "@/lib/building-data";
import { useExperience } from "@/lib/store";

const TALLEST_FLOORS = Math.max(...BUILDING.towers.map((t) => t.floors.length));
const BUILDING_HEIGHT = TALLEST_FLOORS * FLOOR_HEIGHT;
const DEFAULT_TARGET_Y = BUILDING_HEIGHT * 0.45;

function CameraFocus() {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const step = useExperience((s) => s.step);
  const level = useExperience((s) => s.level);

  useFrame(() => {
    const controls = controlsRef.current;
    if (!controls) return;
    const targetY = step === "floors" && level ? (level - 0.5) * FLOOR_HEIGHT : DEFAULT_TARGET_Y;
    const desired = new THREE.Vector3(0, targetY, 0);
    controls.target.lerp(desired, 0.06);
    controls.update();
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enablePan={false}
      minDistance={20}
      maxDistance={90}
      maxPolarAngle={Math.PI / 2.1}
      target={[0, DEFAULT_TARGET_Y, 0]}
    />
  );
}

export default function BuildingScene() {
  const lighting = useExperience((s) => s.lighting);

  return (
    <>
      <PerspectiveCamera makeDefault position={[48, 42, 64]} fov={40} />
      <CameraFocus />
      <LightingRig mode={lighting} />
      <Site />
      {BUILDING.towers.map((tower) => (
        <Tower key={tower.id} tower={tower} />
      ))}
    </>
  );
}
