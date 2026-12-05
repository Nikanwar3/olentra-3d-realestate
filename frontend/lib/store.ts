import { create } from "zustand";

export type ViewStep = "hero" | "floors" | "floorplan" | "apartment" | "tour";
export type LightingMode = "day" | "sunset" | "night";

interface ExperienceState {
  step: ViewStep;
  towerId: string;
  level: number | null;
  apartmentId: string | null;
  tourRoomId: string | null;
  lighting: LightingMode;
  contactOpen: boolean;
  contactContext: string | null;

  goHero: () => void;
  pickTower: (towerId: string) => void;
  pickFloor: (towerId: string, level: number) => void;
  openFloorPlan: () => void;
  openApartment: (apartmentId: string) => void;
  openTour: (firstRoomId: string) => void;
  setTourRoom: (roomId: string) => void;
  backToFloors: () => void;
  backToFloorPlan: () => void;
  setLighting: (mode: LightingMode) => void;
  openContact: (context?: string) => void;
  closeContact: () => void;
}

export const useExperience = create<ExperienceState>((set) => ({
  step: "hero",
  towerId: "north",
  level: null,
  apartmentId: null,
  tourRoomId: null,
  lighting: "day",
  contactOpen: false,
  contactContext: null,

  goHero: () => set({ step: "hero", level: null, apartmentId: null }),
  pickTower: (towerId) => set({ towerId }),
  pickFloor: (towerId, level) => set({ step: "floors", towerId, level }),
  openFloorPlan: () => set({ step: "floorplan" }),
  openApartment: (apartmentId) => set({ step: "apartment", apartmentId }),
  openTour: (firstRoomId) => set({ step: "tour", tourRoomId: firstRoomId }),
  setTourRoom: (roomId) => set({ tourRoomId: roomId }),
  backToFloors: () => set({ step: "floors", apartmentId: null }),
  backToFloorPlan: () => set({ step: "floorplan", apartmentId: null }),
  setLighting: (mode) => set({ lighting: mode }),
  openContact: (context) => set({ contactOpen: true, contactContext: context ?? null }),
  closeContact: () => set({ contactOpen: false }),
}));
