export const AVAILABLE_STATE_IDS = ["pb", "hr", "rj", "mp", "tn"] as const;

export type AvailableStateId = (typeof AVAILABLE_STATE_IDS)[number];

export interface AvailabilityState {
  id: AvailableStateId;
  name: string;
  hub: string;
  region: string;
  description: string;
  logoX: number;
  logoY: number;
  logoW: number;
  logoH: number;
}

export const availabilityStates: AvailabilityState[] = [
  {
    id: "pb",
    name: "Punjab",
    hub: "Ludhiana",
    region: "North India",
    description: "Authorized LexusTec distribution hub serving Punjab's precision machining and auto-component industries.",
    logoX: 168,
    logoY: 138,
    logoW: 72,
    logoH: 24,
  },
  {
    id: "hr",
    name: "Haryana",
    hub: "Gurugram",
    region: "North India",
    description: "Head office region with full catalog access, technical support, and rapid dispatch across NCR.",
    logoX: 188,
    logoY: 198,
    logoW: 80,
    logoH: 26,
  },
  {
    id: "rj",
    name: "Rajasthan",
    hub: "Jaipur",
    region: "West India",
    description: "Regional stocking partner for solid carbide tools and indexable inserts across western industrial belts.",
    logoX: 88,
    logoY: 278,
    logoW: 88,
    logoH: 28,
  },
  {
    id: "mp",
    name: "Madhya Pradesh",
    hub: "Indore",
    region: "Central India",
    description: "Central India service node covering MP's manufacturing clusters with on-ground dealer support.",
    logoX: 248,
    logoY: 358,
    logoW: 90,
    logoH: 30,
  },
  {
    id: "tn",
    name: "Tamil Nadu",
    hub: "Chennai",
    region: "South India",
    description: "Southern distribution center supporting aerospace, automotive, and heavy engineering sectors.",
    logoX: 248,
    logoY: 548,
    logoW: 88,
    logoH: 28,
  },
];

export const availabilityStateMap = Object.fromEntries(
  availabilityStates.map((state) => [state.id, state])
) as Record<AvailableStateId, AvailabilityState>;
