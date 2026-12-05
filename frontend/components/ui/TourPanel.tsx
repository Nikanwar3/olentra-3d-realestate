"use client";

import { useExperience } from "@/lib/store";
import { findApartment } from "@/lib/building-data";

export default function TourPanel() {
  const apartmentId = useExperience((s) => s.apartmentId);
  const tourRoomId = useExperience((s) => s.tourRoomId);
  const setTourRoom = useExperience((s) => s.setTourRoom);
  const openApartment = useExperience((s) => s.openApartment);
  const openContact = useExperience((s) => s.openContact);

  const apartment = apartmentId ? findApartment(apartmentId) : undefined;
  if (!apartment) return null;

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex flex-col items-center gap-4 px-4 pb-8">
      <div className="pointer-events-auto flex gap-2 rounded-full bg-black/40 p-1.5 backdrop-blur">
        {apartment.tourRooms.map((room) => (
          <button
            key={room.id}
            onClick={() => setTourRoom(room.id)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              room.id === tourRoomId ? "bg-white text-slate-900" : "text-white/85 hover:text-white"
            }`}
          >
            {room.label}
          </button>
        ))}
      </div>

      <div className="pointer-events-auto flex flex-wrap justify-center gap-2">
        <button
          onClick={() => openApartment(apartment.id)}
          className="rounded-full bg-white/90 px-5 py-2.5 text-sm font-semibold text-slate-900 shadow-lg backdrop-blur transition hover:bg-white"
        >
          ← Back to floor plan
        </button>
        <button
          onClick={() => openContact(`${apartment.type} · Unit ${apartment.id}`)}
          className="rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition hover:bg-emerald-500"
        >
          Book a viewing
        </button>
      </div>
      <p className="pointer-events-none text-xs text-white/70">Drag to look around</p>
    </div>
  );
}
