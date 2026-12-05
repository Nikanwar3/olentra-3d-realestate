"use client";

import { BUILDING } from "@/lib/building-data";
import { useExperience } from "@/lib/store";

export default function HeroOverlay() {
  const pickFloor = useExperience((s) => s.pickFloor);
  const openContact = useExperience((s) => s.openContact);

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex flex-col items-start gap-4 px-6 pb-10 sm:px-10 sm:pb-16">
      <h1 className="max-w-xl text-4xl font-semibold text-white drop-shadow-lg sm:text-6xl">{BUILDING.name}</h1>
      <p className="max-w-md text-base text-white/90 drop-shadow sm:text-lg">{BUILDING.tagline}</p>
      <div className="pointer-events-auto flex flex-wrap gap-3">
        <button
          onClick={() => pickFloor(BUILDING.towers[0].id, Math.ceil(BUILDING.towers[0].floors.length / 2))}
          className="rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-xl transition hover:bg-emerald-500"
        >
          Explore the towers
        </button>
        <button
          onClick={() => openContact()}
          className="rounded-full bg-white/90 px-6 py-3 text-sm font-semibold text-slate-900 shadow-xl backdrop-blur transition hover:bg-white"
        >
          Book a viewing
        </button>
      </div>
      <p className="pointer-events-none text-xs text-white/70">Drag to orbit the towers · Scroll to zoom</p>
    </div>
  );
}
