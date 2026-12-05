"use client";

import { useMemo } from "react";
import { OrbitControls, PerspectiveCamera } from "@react-three/drei";
import * as THREE from "three";
import { getRoomPanorama } from "@/lib/panorama-textures";
import type { TourRoom } from "@/lib/building-data";

export default function TourViewer({ room }: { room: TourRoom }) {
  const texture = useMemo(() => getRoomPanorama(room.theme), [room.theme]);

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 0.01]} fov={95} />
      <OrbitControls
        makeDefault
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.12}
        rotateSpeed={-0.4}
        target={[0, 0, -1]}
      />
      <mesh>
        <sphereGeometry args={[40, 64, 64]} />
        <meshBasicMaterial map={texture} side={THREE.BackSide} toneMapped={false} />
      </mesh>
    </>
  );
}
