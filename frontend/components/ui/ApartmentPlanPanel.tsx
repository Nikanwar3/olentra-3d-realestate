"use client";

import { useExperience } from "@/lib/store";
import { findApartment } from "@/lib/building-data";

export default function ApartmentPlanPanel() {
  const apartmentId = useExperience((s) => s.apartmentId);
  const backToFloorPlan = useExperience((s) => s.backToFloorPlan);
  const openTour = useExperience((s) => s.openTour);
  const openContact = useExperience((s) => s.openContact);

  const apartment = apartmentId ? findApartment(apartmentId) : undefined;
  if (!apartment) return null;

  const { plan } = apartment;
  const pad = 0.6;

  return (
    <div className="pointer-events-auto absolute inset-x-0 bottom-0 z-20 flex justify-center px-4 pb-6 sm:inset-y-0 sm:right-6 sm:left-auto sm:items-center sm:justify-end sm:px-0 sm:pb-0">
      <div className="w-full max-w-md rounded-3xl bg-white/95 p-5 shadow-2xl backdrop-blur sm:p-6">
        <button onClick={backToFloorPlan} className="mb-2 text-xs text-slate-500 underline-offset-2 hover:underline">
          ← Back to floor view
        </button>

        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs tracking-wide text-slate-500 uppercase">Unit {apartment.id.split("-")[1]}</p>
            <h2 className="text-xl font-semibold text-slate-900">{apartment.type}</h2>
          </div>
          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${apartment.available ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-600"}`}>
            {apartment.available ? "Available" : "Reserved"}
          </span>
        </div>

        <svg viewBox={`${-pad} ${-pad} ${plan.width + pad * 2} ${plan.height + pad * 2}`} className="mt-4 w-full rounded-xl bg-slate-50" style={{ maxHeight: 260 }}>
          <rect x={-pad} y={-pad} width={plan.width + pad * 2} height={plan.height + pad * 2} fill="#f8fafc" />
          {plan.rooms.map((room) => (
            <g key={room.id}>
              <rect
                x={room.x}
                y={room.y}
                width={room.w}
                height={room.h}
                fill="#e2e8f0"
                stroke="#334155"
                strokeWidth={0.08}
              />
              <text
                x={room.x + room.w / 2}
                y={room.y + room.h / 2}
                fontSize={0.42}
                textAnchor="middle"
                dominantBaseline="middle"
                fill="#1e293b"
              >
                {room.label}
              </text>
            </g>
          ))}
        </svg>

        <div className="mt-4 grid grid-cols-4 gap-2 text-center text-xs text-slate-600">
          <div className="rounded-lg bg-slate-100 py-2">
            <div className="text-sm font-semibold text-slate-900">{apartment.areaSqft}</div>
            sqft
          </div>
          <div className="rounded-lg bg-slate-100 py-2">
            <div className="text-sm font-semibold text-slate-900">{apartment.bedrooms}</div>
            bed
          </div>
          <div className="rounded-lg bg-slate-100 py-2">
            <div className="text-sm font-semibold text-slate-900">{apartment.bathrooms}</div>
            bath
          </div>
          <div className="rounded-lg bg-slate-100 py-2">
            <div className="text-sm font-semibold text-slate-900">{apartment.balconies}</div>
            balcony
          </div>
        </div>

        <div className="mt-4 flex gap-2">
          <button
            onClick={() => openTour(apartment.tourRooms[0].id)}
            className="flex-1 rounded-full bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700"
          >
            360° room tour
          </button>
          <button
            onClick={() => openContact(`${apartment.type} · Unit ${apartment.id}`)}
            className="flex-1 rounded-full bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-500"
          >
            Book a viewing
          </button>
        </div>
      </div>
    </div>
  );
}
