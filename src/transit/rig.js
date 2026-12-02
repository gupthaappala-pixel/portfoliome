import { STATIONS, stopZ, RIDE_START_Z, RIDE_END_Z } from "./stations";

// Shared, mutable ride state. The 3D loop and the HUD read it every frame
// without going through React renders.
export const rig = {
  mode: "boarding", // boarding | riding | alighted
  z: 24,
  targetZ: 24,
  velocity: 0,
  doors: 0, // 0 closed → 1 open
  doorsTarget: 0,
  alightedId: null,
  pendingId: null, // station we're travelling to (auto-alight on arrival)
  lastInput: 0,
  reducedMotion:
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,
  onArrive: null,
};

export const clampRide = (z) => Math.min(RIDE_START_Z, Math.max(RIDE_END_Z, z));

/** Nearest station to the camera and the distance to its stop point. */
export function nearestStation(z = rig.z) {
  let best = STATIONS[0];
  let bestD = Infinity;
  for (const s of STATIONS) {
    const d = Math.abs(z - stopZ(s));
    if (d < bestD) {
      bestD = d;
      best = s;
    }
  }
  return { station: best, distance: bestD };
}

/** 0 → 1 progress along the whole line. */
export const lineProgress = (z = rig.z) =>
  Math.min(1, Math.max(0, (RIDE_START_Z - z) / (RIDE_START_Z - RIDE_END_Z)));

export function travelTo(station, { alight = true } = {}) {
  if (rig.mode === "boarding") return;
  rig.mode = "riding";
  rig.alightedId = null;
  rig.targetZ = stopZ(station);
  rig.pendingId = alight ? station.id : null;
  if (rig.reducedMotion) rig.z = rig.targetZ;
}

export function nudge(dz) {
  if (rig.mode !== "riding") return;
  rig.pendingId = null;
  rig.targetZ = clampRide(rig.targetZ + dz);
  rig.lastInput = performance.now();
}
