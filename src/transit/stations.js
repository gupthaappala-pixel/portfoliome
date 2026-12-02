// The "Lohith Line" — every portfolio section is a station on one metro line.
// z = where the station hall sits along the tunnel (the train rides toward -Z).

export const STATION_GAP = 64;
export const FIRST_STATION_Z = -36;

const RAW = [
  { id: "origin",   name: "Origin",         full: "Origin Central",   tag: "About me",               color: "#FF8A65" },
  { id: "stack",    name: "Stack",          full: "Stack Junction",   tag: "Skills & tooling",       color: "#FFB86B" },
  { id: "career",   name: "Career",         full: "Career Quay",      tag: "Work experience",        color: "#7FD8BE" },
  { id: "works",    name: "Works",          full: "Works Yard",       tag: "Projects",               color: "#8EC5FF" },
  { id: "campus",   name: "Campus",         full: "Campus Square",    tag: "Education & certificates", color: "#B9A2FF" },
  { id: "terminus", name: "Terminus",       full: "Terminus",         tag: "Contact",                color: "#FF8FB1" },
];

export const STATIONS = RAW.map((s, i) => ({
  ...s,
  index: i,
  code: `L${String(i + 1).padStart(2, "0")}`,
  z: FIRST_STATION_Z - i * STATION_GAP,
}));

// Camera z where the train comes to rest beside a station.
export const stopZ = (station) => station.z + 7;

export const RIDE_START_Z = 10;
export const RIDE_END_Z = stopZ(STATIONS[STATIONS.length - 1]);
export const TRACK_START_Z = 40;
export const TRACK_END_Z = STATIONS[STATIONS.length - 1].z - 40;

export const stationById = (id) => STATIONS.find((s) => s.id === id);
