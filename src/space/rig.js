import { PLANETS, stopZ, RIDE_START_Z, RIDE_END_Z, LAUNCH_Z } from "./planets";

// Shared, mutable flight state. The 3D loop and the HUD read it every frame
// without going through React renders.
export const ship = {
  mode: "launch", // launch → cruising ⇄ orbiting
  z: LAUNCH_Z,
  targetZ: LAUNCH_Z,
  velocity: 0,
  warp: 0, // 0..1 launch / jump effect
  warpTarget: 0,
  orbitId: null,
  pendingId: null, // planet we're flying to (enter orbit on arrival)
  lastInput: 0,
  launchedAt: 0,
  reducedMotion:
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,
  onArrive: null,
};

export function resetShip() {
  Object.assign(ship, {
    mode: "launch",
    z: LAUNCH_Z,
    targetZ: LAUNCH_Z,
    velocity: 0,
    warp: 0,
    warpTarget: 0,
    orbitId: null,
    pendingId: null,
    lastInput: 0,
    launchedAt: 0,
  });
}

export const clampFlight = (z) => Math.min(RIDE_START_Z, Math.max(RIDE_END_Z, z));

/** Nearest planet to the ship and the distance to its stop point. */
export function nearestPlanet(z = ship.z) {
  let best = PLANETS[0];
  let bestD = Infinity;
  for (const p of PLANETS) {
    const d = Math.abs(z - stopZ(p));
    if (d < bestD) {
      bestD = d;
      best = p;
    }
  }
  return { planet: best, distance: bestD };
}

/** 0 → 1 progress along the whole voyage. */
export const voyageProgress = (z = ship.z) =>
  Math.min(1, Math.max(0, (RIDE_START_Z - z) / (RIDE_START_Z - RIDE_END_Z)));

export function flyTo(planet, { orbit = true } = {}) {
  if (!planet || ship.mode === "launch") return;
  const far = Math.abs(ship.z - stopZ(planet)) > 150;
  ship.mode = "cruising";
  ship.orbitId = null;
  ship.targetZ = stopZ(planet);
  ship.pendingId = orbit ? planet.id : null;
  if (far && !ship.reducedMotion) ship.warpTarget = 1; // long jump → hyperspace streaks
  if (ship.reducedMotion) ship.z = ship.targetZ;
}

export function nudge(dz) {
  if (ship.mode !== "cruising") return;
  ship.pendingId = null;
  ship.targetZ = clampFlight(ship.targetZ + dz);
  ship.lastInput = performance.now();
}
