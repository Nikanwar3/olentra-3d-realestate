export interface PlanRoom {
  id: string;
  label: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface TourRoom {
  id: string;
  label: string;
  theme: "living" | "bedroom" | "kitchen" | "bath";
}

export interface Apartment {
  id: string;
  type: string;
  areaSqft: number;
  bedrooms: number;
  bathrooms: number;
  balconies: number;
  available: boolean;
  footprint: { x: number; z: number; w: number; d: number };
  plan: { width: number; height: number; rooms: PlanRoom[] };
  tourRooms: TourRoom[];
}

export interface Floor {
  level: number;
  name: string;
  apartments: Apartment[];
}

export interface Tower {
  id: string;
  name: string;
  position: [number, number, number];
  floors: Floor[];
}

export interface BuildingData {
  name: string;
  tagline: string;
  towers: Tower[];
}

const UNIT_TYPES = [
  { type: "1 Bed Skyline", bedrooms: 1, bathrooms: 1, balconies: 1, area: 620 },
  { type: "2 Bed Garden", bedrooms: 2, bathrooms: 2, balconies: 1, area: 980 },
  { type: "3 Bed Corner", bedrooms: 3, bathrooms: 2, balconies: 2, area: 1420 },
  { type: "Penthouse Duplex", bedrooms: 4, bathrooms: 3, balconies: 2, area: 2600 },
];

function makePlan(unit: (typeof UNIT_TYPES)[number]): Apartment["plan"] {
  if (unit.type === "1 Bed Skyline") {
    return {
      width: 10,
      height: 7,
      rooms: [
        { id: "living", label: "Living / Dining", x: 0, y: 0, w: 6, h: 7 },
        { id: "bed1", label: "Bedroom", x: 6, y: 0, w: 4, h: 4 },
        { id: "bath1", label: "Bathroom", x: 6, y: 4, w: 4, h: 3 },
      ],
    };
  }
  if (unit.type === "2 Bed Garden") {
    return {
      width: 12,
      height: 8,
      rooms: [
        { id: "living", label: "Living / Kitchen", x: 0, y: 0, w: 7, h: 8 },
        { id: "bed1", label: "Bedroom 1", x: 7, y: 0, w: 5, h: 4 },
        { id: "bed2", label: "Bedroom 2", x: 7, y: 4, w: 5, h: 2.5 },
        { id: "bath1", label: "Bathroom", x: 7, y: 6.5, w: 5, h: 1.5 },
      ],
    };
  }
  if (unit.type === "3 Bed Corner") {
    return {
      width: 14,
      height: 10,
      rooms: [
        { id: "living", label: "Living / Dining", x: 0, y: 0, w: 8, h: 6 },
        { id: "kitchen", label: "Kitchen", x: 8, y: 0, w: 6, h: 4 },
        { id: "bed1", label: "Primary Bedroom", x: 0, y: 6, w: 6, h: 4 },
        { id: "bed2", label: "Bedroom 2", x: 6, y: 6, w: 4, h: 4 },
        { id: "bed3", label: "Bedroom 3", x: 10, y: 4, w: 4, h: 6 },
        { id: "bath1", label: "Bathroom", x: 6, y: 9, w: 4, h: 1 },
      ],
    };
  }
  return {
    width: 16,
    height: 12,
    rooms: [
      { id: "living", label: "Great Room", x: 0, y: 0, w: 9, h: 7 },
      { id: "kitchen", label: "Chef's Kitchen", x: 9, y: 0, w: 7, h: 4 },
      { id: "bed1", label: "Primary Suite", x: 0, y: 7, w: 6, h: 5 },
      { id: "bed2", label: "Bedroom 2", x: 6, y: 7, w: 5, h: 5 },
      { id: "bed3", label: "Bedroom 3", x: 11, y: 4, w: 5, h: 4 },
      { id: "bed4", label: "Study", x: 11, y: 8, w: 5, h: 4 },
    ],
  };
}

function makeTourRooms(unit: (typeof UNIT_TYPES)[number]): TourRoom[] {
  const rooms: TourRoom[] = [
    { id: "living", label: "Living + Kitchen", theme: "living" },
    { id: "bedroom", label: "Primary Bedroom", theme: "bedroom" },
  ];
  if (unit.bathrooms > 1) rooms.push({ id: "bath", label: "Bathroom", theme: "bath" });
  return rooms;
}

function buildFloors(towerId: string, floorCount: number): Floor[] {
  const floors: Floor[] = [];
  for (let level = 1; level <= floorCount; level++) {
    const isPenthouseFloor = level === floorCount;
    const apartments: Apartment[] = [];
    const unitsOnFloor = isPenthouseFloor ? [UNIT_TYPES[3], UNIT_TYPES[3]] : [UNIT_TYPES[2], UNIT_TYPES[1], UNIT_TYPES[2], UNIT_TYPES[0]];

    const positions: [number, number][] = [
      [-5, -5],
      [5, -5],
      [-5, 5],
      [5, 5],
    ];

    unitsOnFloor.forEach((unit, idx) => {
      const [x, z] = positions[idx % positions.length];
      const letter = String.fromCharCode(65 + idx);
      apartments.push({
        id: `${towerId}-${level}${letter}`,
        type: unit.type,
        areaSqft: unit.area + ((level * 7 + idx * 13) % 40),
        bedrooms: unit.bedrooms,
        bathrooms: unit.bathrooms,
        balconies: unit.balconies,
        available: (level + idx) % 5 !== 0,
        footprint: { x, z, w: 4.4, d: 4.4 },
        plan: makePlan(unit),
        tourRooms: makeTourRooms(unit),
      });
    });

    floors.push({
      level,
      name: `Level ${level}`,
      apartments,
    });
  }
  return floors;
}

export const BUILDING: BuildingData = {
  name: "Aurelia Heights",
  tagline: "Where skyline meets sanctuary.",
  towers: [
    { id: "north", name: "North Tower", position: [-9, 0, 0], floors: buildFloors("N", 16) },
    { id: "south", name: "South Tower", position: [9, 0, 0], floors: buildFloors("S", 13) },
  ],
};

export const FLOOR_HEIGHT = 3;

export function findApartment(apartmentId: string): Apartment | undefined {
  for (const tower of BUILDING.towers) {
    for (const floor of tower.floors) {
      const apt = floor.apartments.find((a) => a.id === apartmentId);
      if (apt) return apt;
    }
  }
  return undefined;
}

export function findFloor(towerId: string, level: number): Floor | undefined {
  return BUILDING.towers.find((t) => t.id === towerId)?.floors.find((f) => f.level === level);
}
