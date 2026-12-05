"use client";

import { useState } from "react";
import { OrbitControls, PerspectiveCamera, Html, Text } from "@react-three/drei";
import { useExperience } from "@/lib/store";
import { findFloor, type Apartment } from "@/lib/building-data";

function ApartmentBlock({
  apartment,
  selected,
  onHover,
  onSelect,
}: {
  apartment: Apartment;
  selected: boolean;
  onHover: (id: string | null) => void;
  onSelect: (id: string) => void;
}) {
  const { x, z, w, d } = apartment.footprint;
  const color = selected ? "#2a9d8f" : apartment.available ? "#8fb7c9" : "#b9b2a6";

  return (
    <group position={[x, 0, z]}>
      <mesh
        position={[0, 0.5, 0]}
        onPointerOver={(e) => {
          e.stopPropagation();
          onHover(apartment.id);
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          onHover(null);
        }}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(apartment.id);
        }}
      >
        <boxGeometry args={[w, 1, d]} />
        <meshStandardMaterial color={color} roughness={0.6} />
      </mesh>
      <Text position={[0, 1.1, 0]} fontSize={0.5} color="#1d2b2a" anchorX="center" anchorY="bottom">
        {apartment.id.split("-")[1]}
      </Text>
    </group>
  );
}

export default function FloorScene() {
  const towerId = useExperience((s) => s.towerId);
  const level = useExperience((s) => s.level);
  const apartmentId = useExperience((s) => s.apartmentId);
  const openApartment = useExperience((s) => s.openApartment);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const floor = level ? findFloor(towerId, level) : undefined;
  const hovered = hoveredId && hoveredId !== apartmentId ? floor?.apartments.find((a) => a.id === hoveredId) : undefined;

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 17, 11]} fov={42} />
      <OrbitControls
        makeDefault
        enablePan={false}
        minDistance={10}
        maxDistance={26}
        minPolarAngle={0.1}
        maxPolarAngle={Math.PI / 2.6}
        target={[0, 0, 0]}
      />
      <color attach="background" args={["#cfe3ea"]} />
      <ambientLight intensity={0.95} />
      <directionalLight position={[10, 20, 10]} intensity={0.9} />

      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[18, 18]} />
        <meshStandardMaterial color="#eef1ec" />
      </mesh>

      {floor?.apartments.map((apartment) => (
        <ApartmentBlock
          key={apartment.id}
          apartment={apartment}
          selected={apartment.id === apartmentId}
          onHover={setHoveredId}
          onSelect={openApartment}
        />
      ))}

      {hovered && (
        <Html position={[hovered.footprint.x, 2.2, hovered.footprint.z]} center distanceFactor={14}>
          <div className="rounded-lg bg-white/95 px-3 py-2 text-xs shadow-lg ring-1 ring-black/10 whitespace-nowrap">
            <div className="font-semibold text-slate-900">{hovered.type}</div>
            <div className="text-slate-600">
              {hovered.areaSqft} sqft · {hovered.bedrooms} bed · {hovered.bathrooms} bath · {hovered.balconies} balcony
            </div>
            <div className={hovered.available ? "text-emerald-600" : "text-rose-500"}>
              {hovered.available ? "Available" : "Reserved"}
            </div>
          </div>
        </Html>
      )}
    </>
  );
}
