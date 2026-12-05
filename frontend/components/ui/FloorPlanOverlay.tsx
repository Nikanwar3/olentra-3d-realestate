"use client";

import { useExperience } from "@/lib/store";
import { BUILDING } from "@/lib/building-data";

export default function FloorPlanOverlay() {
  const towerId = useExperience((s) => s.towerId);
  const level = useExperience((s) => s.level);
  const backToFloors = useExperience((s) => s.backToFloors);

  const tower = BUILDING.towers.find((t) => t.id === towerId);

  return (
    <div className="pointer-events-none absolute top-24 left-5 z-20 flex flex-col gap-2 sm:left-8">
      <button onClick={backToFloors} className="pointer-events-auto w-fit text-xs text-slate-700/80 underline-offset-2 hover:underline">
        ← Back to floor picker
      </button>
      <div className="pointer-events-none rounded-2xl bg-white/85 px-4 py-3 shadow backdrop-blur">
        <p className="text-xs tracking-wide text-slate-500 uppercase">{tower?.name}</p>
        <p className="text-lg font-semibold text-slate-900">Level {level}</p>
        <p className="text-xs text-slate-500">Hover or tap an apartment for details</p>
      </div>
    </div>
  );
}
