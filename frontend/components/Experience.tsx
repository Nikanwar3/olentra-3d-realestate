"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Loader } from "@react-three/drei";
import { useExperience } from "@/lib/store";
import { findApartment } from "@/lib/building-data";

import BuildingScene from "./scene/BuildingScene";
import FloorScene from "./scene/FloorScene";
import TourViewer from "./scene/TourViewer";

import TopNav from "./ui/TopNav";
import HeroOverlay from "./ui/HeroOverlay";
import FloorPicker from "./ui/FloorPicker";
import FloorPlanOverlay from "./ui/FloorPlanOverlay";
import ApartmentPlanPanel from "./ui/ApartmentPlanPanel";
import TourPanel from "./ui/TourPanel";
import LightingSwitch from "./ui/LightingSwitch";
import ContactModal from "./ui/ContactModal";

export default function Experience() {
  const step = useExperience((s) => s.step);
  const apartmentId = useExperience((s) => s.apartmentId);
  const tourRoomId = useExperience((s) => s.tourRoomId);

  const apartment = apartmentId ? findApartment(apartmentId) : undefined;
  const tourRoom = apartment?.tourRooms.find((r) => r.id === tourRoomId) ?? apartment?.tourRooms[0];

  const showSceneChrome = step === "hero" || step === "floors";

  return (
    <div className="relative h-dvh w-full overflow-hidden bg-slate-900">
      <Canvas shadows dpr={[1, 1.75]}>
        <Suspense fallback={null}>
          {(step === "hero" || step === "floors") && <BuildingScene />}
          {(step === "floorplan" || step === "apartment") && <FloorScene />}
          {step === "tour" && tourRoom && <TourViewer room={tourRoom} />}
        </Suspense>
      </Canvas>
      <Loader />

      {showSceneChrome ? (
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/40" />
      ) : (
        <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/45 to-transparent" />
      )}

      <TopNav />
      {step === "hero" && <HeroOverlay />}
      {step === "floors" && <FloorPicker />}
      {step === "floorplan" && <FloorPlanOverlay />}
      {step === "apartment" && <ApartmentPlanPanel />}
      {step === "tour" && <TourPanel />}
      {showSceneChrome && <LightingSwitch />}

      <ContactModal />
    </div>
  );
}
