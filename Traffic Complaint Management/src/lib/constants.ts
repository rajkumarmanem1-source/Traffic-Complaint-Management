import type { ComplaintStatus } from "@/db/schema";

export const STATUS_META: Record<
  ComplaintStatus,
  { label: string; description: string; tone: "neutral" | "info" | "warning" | "success" | "danger" }
> = {
  submitted: {
    label: "Submitted",
    description: "Complaint received and queued for verification.",
    tone: "neutral",
  },
  under_review: {
    label: "Under Review",
    description: "A control room officer is verifying the submitted evidence.",
    tone: "info",
  },
  assigned: {
    label: "Assigned",
    description: "Routed to the responsible traffic zone team.",
    tone: "info",
  },
  in_progress: {
    label: "In Progress",
    description: "Field action is currently being carried out.",
    tone: "warning",
  },
  resolved: {
    label: "Resolved",
    description: "Action completed and the case has been closed.",
    tone: "success",
  },
  rejected: {
    label: "Rejected",
    description: "Insufficient or invalid information supplied.",
    tone: "danger",
  },
};

export const STATUS_FLOW: ComplaintStatus[] = [
  "submitted",
  "under_review",
  "assigned",
  "in_progress",
  "resolved",
];

export const SEED_CATEGORIES = [
  {
    slug: "signal-violation",
    name: "Signal & Lane Violations",
    description:
      "Red-light jumping, illegal turns, wrong-way driving and lane discipline breaches.",
    icon: "TrafficCone",
    responseTime: "24 hours",
  },
  {
    slug: "illegal-parking",
    name: "Illegal Parking",
    description:
      "Vehicles obstructing footpaths, junctions, emergency lanes, or private access.",
    icon: "CircleParking",
    responseTime: "12 hours",
  },
  {
    slug: "reckless-driving",
    name: "Reckless & Dangerous Driving",
    description:
      "Over-speeding, street racing, aggressive overtaking and intoxicated driving.",
    icon: "Gauge",
    responseTime: "6 hours",
  },
  {
    slug: "road-infrastructure",
    name: "Road & Infrastructure Hazards",
    description:
      "Potholes, broken dividers, missing signage and malfunctioning traffic signals.",
    icon: "Construction",
    responseTime: "72 hours",
  },
  {
    slug: "public-transport",
    name: "Public Transport Conduct",
    description:
      "Overcharging, refusal of service, unsafe boarding and rash bus or taxi operation.",
    icon: "Bus",
    responseTime: "48 hours",
  },
  {
    slug: "noise-pollution",
    name: "Noise & Emissions",
    description:
      "Modified silencers, pressure horns, excessive smoke and emission violations.",
    icon: "Volume2",
    responseTime: "48 hours",
  },
];

export const CITIES = [
  "Central District",
  "North Zone",
  "South Zone",
  "East Zone",
  "West Zone",
  "Harbour Ring",
];
