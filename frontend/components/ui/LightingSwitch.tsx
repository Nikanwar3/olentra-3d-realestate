"use client";

import { useExperience, type LightingMode } from "@/lib/store";

const MODES: { id: LightingMode; label: string }[] = [
  { id: "day", label: "Day" },
  { id: "sunset", label: "Sunset" },
  { id: "night", label: "Night" },
];

export default function LightingSwitch() {
  const lighting = useExperience((s) => s.lighting);
  const setLighting = useExperience((s) => s.setLighting);

  return (
    <div className="pointer-events-auto absolute right-5 bottom-6 z-20 flex gap-1 rounded-full bg-black/35 p-1 backdrop-blur sm:right-8">
      {MODES.map((mode) => (
        <button
          key={mode.id}
          onClick={() => setLighting(mode.id)}
          className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
            lighting === mode.id ? "bg-white text-slate-900" : "text-white/80 hover:text-white"
          }`}
        >
          {mode.label}
        </button>
      ))}
    </div>
  );
}
