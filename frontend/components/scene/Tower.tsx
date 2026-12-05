"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";
import { Text } from "@react-three/drei";
import type { Tower as TowerData } from "@/lib/building-data";
import { FLOOR_HEIGHT } from "@/lib/building-data";
import { useExperience } from "@/lib/store";

const WIDTH = 7;
const DEPTH = 7;
const GAP = 0.22;

const BASE_COLOR = new THREE.Color("#b9c3c9");
const HOVER_COLOR = new THREE.Color("#e9c46a");
const SELECT_COLOR = new THREE.Color("#2a9d8f");

export default function Tower({ tower }: { tower: TowerData }) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const towerId = useExperience((s) => s.towerId);
  const level = useExperience((s) => s.level);
  const pickFloor = useExperience((s) => s.pickFloor);
  const step = useExperience((s) => s.step);

  const count = tower.floors.length;

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    tower.floors.forEach((floor, i) => {
      dummy.position.set(tower.position[0], (floor.level - 0.5) * FLOOR_HEIGHT, tower.position[2]);
      dummy.scale.set(WIDTH, FLOOR_HEIGHT - GAP, DEPTH);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  }, [tower, dummy, count]);

  const isActiveTower = towerId === tower.id && (step === "floors" || step === "floorplan" || step === "apartment" || step === "tour");

  useFrame(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    for (let i = 0; i < count; i++) {
      const floorLevel = i + 1;
      let color = BASE_COLOR;
      if (isActiveTower && level === floorLevel) color = SELECT_COLOR;
      else if (hovered === floorLevel) color = HOVER_COLOR;
      mesh.setColorAt(i, color);
    }
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  });

  function handlePointerMove(e: ThreeEvent<PointerEvent>) {
    e.stopPropagation();
    if (e.instanceId === undefined) return;
    setHovered(e.instanceId + 1);
  }

  function handleClick(e: ThreeEvent<MouseEvent>) {
    e.stopPropagation();
    if (e.instanceId === undefined) return;
    pickFloor(tower.id, e.instanceId + 1);
  }

  const labelLevel = isActiveTower ? level : hovered;

  return (
    <group>
      <instancedMesh
        ref={meshRef}
        args={[undefined, undefined, count]}
        castShadow
        receiveShadow
        onPointerMove={handlePointerMove}
        onPointerOut={() => setHovered(null)}
        onClick={handleClick}
      >
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial roughness={0.35} metalness={0.15} />
      </instancedMesh>

      {/* rooftop cap */}
      <mesh position={[tower.position[0], count * FLOOR_HEIGHT + 0.15, tower.position[2]]} castShadow>
        <boxGeometry args={[WIDTH + 0.4, 0.3, DEPTH + 0.4]} />
        <meshStandardMaterial color="#3d4a4f" />
      </mesh>

      {labelLevel && (
        <Text
          position={[tower.position[0] + WIDTH / 2 + 1.4, (labelLevel - 0.5) * FLOOR_HEIGHT, tower.position[2]]}
          fontSize={0.8}
          color="#1d2b2a"
          anchorX="left"
          anchorY="middle"
          outlineWidth={0.02}
          outlineColor="#ffffff"
        >
          {`${tower.name} · Level ${labelLevel}`}
        </Text>
      )}
    </group>
  );
}
