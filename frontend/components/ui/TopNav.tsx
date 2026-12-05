"use client";

import { useExperience } from "@/lib/store";
import { BUILDING } from "@/lib/building-data";

export default function TopNav() {
  const step = useExperience((s) => s.step);
  const goHero = useExperience((s) => s.goHero);
  const openContact = useExperience((s) => s.openContact);

  return (
    <header className="pointer-events-none absolute inset-x-0 top-0 z-30 flex items-center justify-between px-5 py-4 sm:px-8">
      <button
        onClick={goHero}
        className="pointer-events-auto text-sm font-semibold tracking-[0.2em] text-white uppercase drop-shadow-md"
      >
        {BUILDING.name}
      </button>

      <nav className="pointer-events-auto hidden items-center gap-6 text-sm text-white/90 sm:flex">
        <a href="#about" className="drop-shadow-md transition hover:text-white">
          About
        </a>
        <a href="#contact" onClick={(e) => { e.preventDefault(); openContact(); }} className="drop-shadow-md transition hover:text-white">
          Contact
        </a>
        <button
          onClick={() => openContact()}
          className="rounded-full bg-white px-4 py-2 text-xs font-semibold tracking-wide text-slate-900 uppercase shadow-lg transition hover:bg-amber-100"
        >
          Book a viewing
        </button>
      </nav>

      {step !== "hero" && (
        <button
          onClick={() => openContact()}
          className="pointer-events-auto rounded-full bg-white px-4 py-2 text-xs font-semibold tracking-wide text-slate-900 uppercase shadow-lg sm:hidden"
        >
          Book
        </button>
      )}
    </header>
  );
}
