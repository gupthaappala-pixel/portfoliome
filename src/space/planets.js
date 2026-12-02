// "The Lohith Voyage" — every portfolio section is a planet along one flight path.
// The ship flies toward -Z; planets sit to the left/right of the path.

export const PLANET_GAP = 120;
export const FIRST_PLANET_Z = -90;

const RAW = [
  { id: "origin",   name: "Origin",       tag: "About me",                 kind: "terran",  color: "#4FD1FF", radius: 11, y: 2 },
  { id: "stack",    name: "Stack Major",  tag: "Skills & tooling",         kind: "giant",   color: "#FFB547", radius: 14, y: -3 },
  { id: "career",   name: "Career Prime", tag: "Work experience",          kind: "desert",  color: "#FF6B5B", radius: 10, y: 4 },
  { id: "works",    name: "The Forge",    tag: "Projects",                 kind: "forge",   color: "#9B8CFF", radius: 12, y: -2 },
  { id: "campus",   name: "Academia",     tag: "Education & certificates", kind: "ice",     color: "#6EE7C8", radius: 10, y: 3 },
  { id: "terminus", name: "Beacon",       tag: "Contact",                  kind: "pulsar",  color: "#FF5FA2", radius: 8,  y: 0 },
];

export const PLANETS = RAW.map((p, i) => {
  const side = i % 2 === 0 ? -1 : 1; // -1 = left of the flight path
  return {
    ...p,
    index: i,
    code: `P-0${i + 1}`,
    side,
    x: side * (p.radius + 16),
    z: FIRST_PLANET_Z - i * PLANET_GAP,
  };
});

/** Where the ship comes to rest while approaching a planet. */
export const stopZ = (planet) => planet.z + planet.radius * 3 + 14;

export const LAUNCH_Z = 70; // camera before launch
export const RIDE_START_Z = 26; // first cruising point after launch
export const RIDE_END_Z = stopZ(PLANETS[PLANETS.length - 1]);
export const SPACE_END_Z = PLANETS[PLANETS.length - 1].z - 400;

export const planetById = (id) => PLANETS.find((p) => p.id === id);
