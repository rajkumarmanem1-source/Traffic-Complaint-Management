import { config } from "dotenv";
import pg from "pg";

config();

const categories = [
  ["signal-violation", "Signal & Lane Violations", "Red-light jumping, illegal turns, wrong-way driving and lane discipline breaches.", "TrafficCone", "24 hours"],
  ["illegal-parking", "Illegal Parking", "Vehicles obstructing footpaths, junctions, emergency lanes, or private access.", "CircleParking", "12 hours"],
  ["reckless-driving", "Reckless & Dangerous Driving", "Over-speeding, street racing, aggressive overtaking and intoxicated driving.", "Gauge", "6 hours"],
  ["road-infrastructure", "Road & Infrastructure Hazards", "Potholes, broken dividers, missing signage and malfunctioning traffic signals.", "Construction", "72 hours"],
  ["public-transport", "Public Transport Conduct", "Overcharging, refusal of service, unsafe boarding and rash bus or taxi operation.", "Bus", "48 hours"],
  ["noise-pollution", "Noise & Emissions", "Modified silencers, pressure horns, excessive smoke and emission violations.", "Volume2", "48 hours"],
];

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });

for (const [slug, name, description, icon, responseTime] of categories) {
  await pool.query(
    `insert into categories (slug, name, description, icon, response_time)
     values ($1,$2,$3,$4,$5)
     on conflict (slug) do update set name = excluded.name, description = excluded.description, icon = excluded.icon, response_time = excluded.response_time`,
    [slug, name, description, icon, responseTime],
  );
}

const demoRef = "TC-2026-DEMO1";
const existing = await pool.query("select id from complaints where reference = $1", [demoRef]);
if (existing.rowCount === 0) {
  const { rows } = await pool.query(
    `insert into complaints (reference, category_slug, title, description, location, city, vehicle_number, reporter_name, reporter_email, status)
     values ($1,'illegal-parking','Vehicle blocking pedestrian crossing at Civic Centre','A sedan has been parked across the pedestrian crossing outside the Civic Centre north gate since early morning, forcing pedestrians onto the carriageway.','Civic Centre north gate, 4th Avenue','Central District','MH 01 AB 1234','Demo Citizen','demo@trafficportal.gov','in_progress')
     returning id`,
    [demoRef],
  );
  const id = rows[0].id;
  const updates = [
    ["submitted", "Complaint received by the central control room and queued for verification.", "Intake System"],
    ["under_review", "CCTV footage from junction camera C-14 reviewed; violation confirmed.", "Control Room Officer Rao"],
    ["assigned", "Case assigned to Central District towing unit T-3.", "Zone Dispatch"],
    ["in_progress", "Towing unit dispatched to the location; challan preparation started.", "Unit T-3"],
  ];
  for (const [status, note, author] of updates) {
    await pool.query(
      "insert into complaint_updates (complaint_id, status, note, author) values ($1,$2,$3,$4)",
      [id, status, note, author],
    );
  }
}

await pool.end();
console.log("Seed complete");
