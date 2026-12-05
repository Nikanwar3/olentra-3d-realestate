"use client";

import { BUILDING } from "@/lib/building-data";
import { useExperience } from "@/lib/store";

export default function FloorPicker() {
  const towerId = useExperience((s) => s.towerId);
  const level = useExperience((s) => s.level);
  const pickTower = useExperience((s) => s.pickTower);
  const pickFloor = useExperience((s) => s.pickFloor);
  const openFloorPlan = useExperience((s) => s.openFloorPlan);
  const goHero = useExperience((s) => s.goHero);

  const tower = BUILDING.towers.find((t) => t.id === towerId) ?? BUILDING.towers[0];
  const floors = [...tower.floors].sort((a, b) => b.level - a.level);

  return (
    <div className="pointer-events-auto absolute top-24 left-5 z-20 flex w-56 flex-col gap-3 sm:left-8">
      <button onClick={goHero} className="w-fit text-xs text-white/80 underline-offset-2 hover:underline">
        ← Back to overview
      </button>

      <div className="flex rounded-full bg-black/30 p-1 backdrop-blur">
        {BUILDING.towers.map((t) => (
          <button
            key={t.id}
            onClick={() => pickTower(t.id)}
            className={`flex-1 rounded-full px-3 py-1.5 text-xs font-medium transition ${
              t.id === towerId ? "bg-white text-slate-900" : "text-white/80 hover:text-white"
            }`}
          >
            {t.name}
          </button>
        ))}
      </div>

      <div className="max-h-[52vh] overflow-y-auto rounded-2xl bg-black/35 p-2 backdrop-blur">
        {floors.map((floor) => (
          <button
            key={floor.level}
            onClick={() => pickFloor(tower.id, floor.level)}
            className={`block w-full rounded-xl px-3 py-2 text-left text-sm transition ${
              floor.level === level ? "bg-emerald-600 text-white" : "text-white/85 hover:bg-white/10"
            }`}
          >
            {floor.name}
            <span className="ml-2 text-xs text-white/60">{floor.apartments.length} units</span>
          </button>
        ))}
      </div>

      {level && (
        <button
          onClick={openFloorPlan}
          className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 shadow-lg transition hover:bg-amber-100"
        >
          View floor plan →
        </button>
      )}
    </div>
  );
}
