import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import {
  STATIONS,
  TRACK_START_Z,
  TRACK_END_Z,
  stopZ,
  stationById,
} from "../stations";
import { rig, nearestStation, travelTo } from "../rig";
import {
  tileTexture,
  concreteTexture,
  stationSignTexture,
  nameStripTexture,
  posterTexture,
  dotMatrixTexture,
  heroBoardTexture,
} from "./textures";
import { POSTERS } from "./posters";

// ---------- geometry constants ----------
const TUNNEL_HALF = 4.2;
const TUNNEL_H = 5.2;
const HALL_HALF_LEN = 16;
const HALL_BACK_X = -11;
const HALL_H = 7.5;
const PLATFORM_Y = 1.05;
const PLATFORM_EDGE_X = -1.6;
const DOOR_Z = 17;
const TRACK_LEN = TRACK_START_Z - TRACK_END_Z;
const TRACK_MID = (TRACK_START_Z + TRACK_END_Z) / 2;

const inHall = (z, pad = 0) =>
  STATIONS.some((s) => Math.abs(z - s.z) < HALL_HALF_LEN + pad);

const damp = THREE.MathUtils.damp;
const smooth = (x) => {
  const t = Math.min(1, Math.max(0, x));
  return t * t * (3 - 2 * t);
};

// ---------- shared materials ----------
// Per-theme colours. Night is the dusky tunnel; day is a sunlit, plaster-pink station.
const PALETTES = {
  night: {
    wall: "#1A1224", ceiling: "#1E1428", floor: "#261B30", rib: "#3A2B45", rail: "#D8C8D8",
    sleeper: "#3A2A30", platform: "#4A3B52", platformTop: "#6E5C75", frame: "#20162A",
    bench: "#B0705A", steel: "#B3A3BA", dark: "#1A1222",
  },
  day: {
    wall: "#F1DCD4", ceiling: "#FAEDE6", floor: "#D2B9B3", rib: "#E2C9C9", rail: "#7E6A78",
    sleeper: "#A08480", platform: "#DCC6C1", platformTop: "#EEDFD8", frame: "#3A2A47",
    bench: "#C07A60", steel: "#8E7A86", dark: "#6E5C75",
  },
};
const SCENE = {
  night: { bg: "#160F1E", fog: [10, 72], ambient: 0.55, hemi: ["#D6C2FF", "#3A1E2A", 0.45] },
  day: { bg: "#FBE6DA", fog: [18, 95], ambient: 1.25, hemi: ["#FFFFFF", "#F2C9B8", 0.9] },
};

function useMaterials() {
  return useMemo(() => {
    const concrete = concreteTexture();
    const c = PALETTES.night;
    return {
      wall: new THREE.MeshStandardMaterial({ color: c.wall, map: concrete, roughness: 0.95 }),
      ceiling: new THREE.MeshStandardMaterial({ color: c.ceiling, roughness: 1 }),
      floor: new THREE.MeshStandardMaterial({ color: c.floor, roughness: 1 }),
      rib: new THREE.MeshStandardMaterial({ color: c.rib, roughness: 0.7, metalness: 0.3 }),
      rail: new THREE.MeshStandardMaterial({ color: c.rail, roughness: 0.3, metalness: 0.9 }),
      sleeper: new THREE.MeshStandardMaterial({ color: c.sleeper, roughness: 1 }),
      lamp: new THREE.MeshBasicMaterial({ color: "#FFE2D0", toneMapped: false }),
      platform: new THREE.MeshStandardMaterial({ color: c.platform, roughness: 0.85 }),
      platformTop: new THREE.MeshStandardMaterial({ color: c.platformTop, roughness: 0.7 }),
      safety: new THREE.MeshBasicMaterial({ color: "#FFB86B" }),
      frame: new THREE.MeshStandardMaterial({ color: c.frame, roughness: 0.5, metalness: 0.4 }),
      bench: new THREE.MeshStandardMaterial({ color: c.bench, roughness: 0.6 }),
      steel: new THREE.MeshStandardMaterial({ color: c.steel, roughness: 0.35, metalness: 0.8 }),
      dark: new THREE.MeshStandardMaterial({ color: c.dark, roughness: 0.9 }),
    };
  }, []);
}

// ---------- instanced helper ----------
function Instances({ geometry, material, transforms }) {
  const ref = useRef();
  useLayoutEffect(() => {
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const s = new THREE.Vector3(1, 1, 1);
    transforms.forEach((p, i) => {
      m.compose(new THREE.Vector3(p[0], p[1], p[2]), q, s);
      ref.current.setMatrixAt(i, m);
    });
    ref.current.instanceMatrix.needsUpdate = true;
    ref.current.computeBoundingSphere();
  }, [transforms]);
  return <instancedMesh ref={ref} args={[geometry, material, transforms.length]} frustumCulled={false} />;
}

// ---------- tunnel ----------
function Tunnel({ mats }) {
  const geo = useMemo(
    () => ({
      column: new THREE.BoxGeometry(0.35, TUNNEL_H, 0.35),
      beam: new THREE.BoxGeometry(TUNNEL_HALF * 2, 0.35, 0.35),
      sleeper: new THREE.BoxGeometry(2.6, 0.12, 0.28),
      strip: new THREE.BoxGeometry(0.06, 0.08, 1.6),
    }),
    []
  );

  const { ribsL, ribsR, beams, sleepers, stripsL, stripsR } = useMemo(() => {
    const ribsL = [], ribsR = [], beams = [], sleepers = [], stripsL = [], stripsR = [];
    for (let z = TRACK_START_Z; z > TRACK_END_Z; z -= 4) {
      if (inHall(z, 1)) continue;
      ribsL.push([-TUNNEL_HALF + 0.2, TUNNEL_H / 2, z]);
      ribsR.push([TUNNEL_HALF - 0.2, TUNNEL_H / 2, z]);
      beams.push([0, TUNNEL_H - 0.2, z]);
    }
    for (let z = TRACK_START_Z; z > TRACK_END_Z; z -= 0.9) sleepers.push([0, 0.06, z]);
    for (let z = TRACK_START_Z - 2; z > TRACK_END_Z; z -= 8) {
      if (inHall(z, 2)) continue;
      stripsL.push([-TUNNEL_HALF + 0.05, 3.6, z]);
      stripsR.push([TUNNEL_HALF - 0.05, 3.6, z]);
    }
    return { ribsL, ribsR, beams, sleepers, stripsL, stripsR };
  }, []);

  // Left wall is broken by station halls; build it from segments.
  const leftSegments = useMemo(() => {
    const segs = [];
    let top = TRACK_START_Z;
    STATIONS.forEach((s) => {
      const a = s.z + HALL_HALF_LEN;
      segs.push([top, a]);
      top = s.z - HALL_HALF_LEN;
    });
    segs.push([top, TRACK_END_Z]);
    return segs;
  }, []);

  // Coloured "line stripe" — each run between stations glows in the colour of the next stop.
  const stripeSegments = useMemo(() => {
    let top = TRACK_START_Z;
    return STATIONS.map((s) => {
      const seg = { from: top, to: s.z - HALL_HALF_LEN, color: s.color };
      top = s.z - HALL_HALF_LEN;
      return seg;
    });
  }, []);

  return (
    <group>
      {/* floor / ballast */}
      <mesh rotation-x={-Math.PI / 2} position={[0, 0, TRACK_MID]} material={mats.floor}>
        <planeGeometry args={[TUNNEL_HALF * 2, TRACK_LEN]} />
      </mesh>
      {/* ceiling */}
      <mesh rotation-x={Math.PI / 2} position={[0, TUNNEL_H, TRACK_MID]} material={mats.ceiling}>
        <planeGeometry args={[TUNNEL_HALF * 2, TRACK_LEN]} />
      </mesh>
      {/* right wall (continuous) */}
      <mesh rotation-y={-Math.PI / 2} position={[TUNNEL_HALF, TUNNEL_H / 2, TRACK_MID]} material={mats.wall}>
        <planeGeometry args={[TRACK_LEN, TUNNEL_H]} />
      </mesh>
      {/* left wall segments */}
      {leftSegments.map(([a, b], i) => (
        <mesh key={i} rotation-y={Math.PI / 2} position={[-TUNNEL_HALF, TUNNEL_H / 2, (a + b) / 2]} material={mats.wall}>
          <planeGeometry args={[a - b, TUNNEL_H]} />
        </mesh>
      ))}

      {/* rails */}
      {[-0.75, 0.75].map((x) => (
        <mesh key={x} position={[x, 0.2, TRACK_MID]} material={mats.rail}>
          <boxGeometry args={[0.09, 0.16, TRACK_LEN]} />
        </mesh>
      ))}
      <Instances geometry={geo.sleeper} material={mats.sleeper} transforms={sleepers} />

      {/* ribs */}
      <Instances geometry={geo.column} material={mats.rib} transforms={ribsL} />
      <Instances geometry={geo.column} material={mats.rib} transforms={ribsR} />
      <Instances geometry={geo.beam} material={mats.rib} transforms={beams} />

      {/* light strips */}
      <Instances geometry={geo.strip} material={mats.lamp} transforms={stripsL} />
      <Instances geometry={geo.strip} material={mats.lamp} transforms={stripsR} />

      {/* cables */}
      {[2.7, 2.9, 3.05].map((y, i) => (
        <mesh key={y} position={[TUNNEL_HALF - 0.12, y, TRACK_MID]} material={mats.dark}>
          <boxGeometry args={[0.06 + i * 0.02, 0.06 + i * 0.02, TRACK_LEN]} />
        </mesh>
      ))}

      {/* coloured line stripe, both sides */}
      {stripeSegments.map((seg, i) => {
        const len = seg.from - seg.to;
        const mid = (seg.from + seg.to) / 2;
        return (
          <group key={i}>
            <mesh position={[TUNNEL_HALF - 0.03, 1.15, mid]}>
              <boxGeometry args={[0.04, 0.14, len]} />
              <meshBasicMaterial color={seg.color} toneMapped={false} />
            </mesh>
            <mesh position={[-TUNNEL_HALF + 0.03, 1.15, mid]}>
              <boxGeometry args={[0.04, 0.14, len]} />
              <meshBasicMaterial color={seg.color} toneMapped={false} />
            </mesh>
          </group>
        );
      })}

      {/* end-of-line buffer */}
      <group position={[0, 0, TRACK_END_Z + 1]}>
        <mesh position={[0, TUNNEL_H / 2, -0.5]} material={mats.wall}>
          <boxGeometry args={[TUNNEL_HALF * 2, TUNNEL_H, 0.5]} />
        </mesh>
        <mesh position={[0, 0.9, 0.3]}>
          <boxGeometry args={[2.4, 0.7, 0.5]} />
          <meshStandardMaterial color="#E0607E" />
        </mesh>
        {[-0.8, 0.8].map((x) => (
          <mesh key={x} position={[x, 0.9, 0.7]} material={mats.safety}>
            <cylinderGeometry args={[0.22, 0.22, 0.3, 20]} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

// ---------- a station hall ----------
function StationHall({ station, mats }) {
  const { z, color } = station;
  const [hover, setHover] = useState(false);
  const signTex = useMemo(() => stationSignTexture(station), [station]);
  const stripTex = useMemo(() => nameStripTexture(station), [station]);
  const backTiles = useMemo(() => tileTexture(16, 4), []);
  const sideTiles = useMemo(() => tileTexture(16, 3), []);
  const posters = useMemo(
    () => (POSTERS[station.id] || []).map((p, i) => posterTexture(`${station.id}-${i}`, { ...p, color })),
    [station, color]
  );
  const hallLen = HALL_HALF_LEN * 2;
  const platformW = PLATFORM_EDGE_X - HALL_BACK_X;
  const platformX = (PLATFORM_EDGE_X + HALL_BACK_X) / 2;
  const posterZ = [11.6, 7.4, -7.4, -11.6];
  const clickable = () => rig.mode === "riding";

  return (
    <group>
      {/* platform */}
      <mesh position={[platformX, PLATFORM_Y / 2, z]} material={mats.platform}>
        <boxGeometry args={[platformW, PLATFORM_Y, hallLen]} />
      </mesh>
      <mesh rotation-x={-Math.PI / 2} position={[platformX, PLATFORM_Y + 0.001, z]} material={mats.platformTop}>
        <planeGeometry args={[platformW, hallLen]} />
      </mesh>
      <mesh position={[PLATFORM_EDGE_X - 0.25, PLATFORM_Y + 0.005, z]} material={mats.safety}>
        <boxGeometry args={[0.3, 0.01, hallLen]} />
      </mesh>

      {/* back wall: tiles + colour band */}
      <mesh rotation-y={Math.PI / 2} position={[HALL_BACK_X, HALL_H / 2, z]}>
        <planeGeometry args={[hallLen, HALL_H]} />
        <meshStandardMaterial map={backTiles} roughness={0.35} />
      </mesh>
      <mesh rotation-y={Math.PI / 2} position={[HALL_BACK_X + 0.01, 1.9, z]}>
        <planeGeometry args={[hallLen, 0.42]} />
        <meshBasicMaterial color={color} toneMapped={false} />
      </mesh>
      {/* hall ceiling, end walls and fascia */}
      <mesh rotation-x={Math.PI / 2} position={[(HALL_BACK_X - TUNNEL_HALF) / 2, HALL_H, z]} material={mats.ceiling}>
        <planeGeometry args={[TUNNEL_HALF - HALL_BACK_X, hallLen]} />
      </mesh>
      <mesh rotation-y={-Math.PI / 2} position={[-TUNNEL_HALF, (TUNNEL_H + HALL_H) / 2, z]} material={mats.ceiling}>
        <planeGeometry args={[hallLen, HALL_H - TUNNEL_H]} />
      </mesh>
      {[1, -1].map((dir) => (
        <mesh key={dir} position={[(HALL_BACK_X - TUNNEL_HALF) / 2, HALL_H / 2, z + dir * HALL_HALF_LEN]} rotation-y={dir > 0 ? Math.PI : 0} material={mats.wall}>
          <planeGeometry args={[TUNNEL_HALF - HALL_BACK_X + 0.4, HALL_H]} />
        </mesh>
      ))}

      {/* station name board — click to alight */}
      <group position={[HALL_BACK_X + 0.06, 4.1, z]} rotation-y={Math.PI / 2}>
        <mesh position={[0, 0, -0.07]} material={mats.frame}>
          <boxGeometry args={[9.4, 2.0, 0.06]} />
        </mesh>
        <mesh
          onClick={(e) => {
            e.stopPropagation();
            if (clickable()) travelTo(station);
          }}
          onPointerOver={() => {
            if (!clickable()) return;
            setHover(true);
            document.body.style.cursor = "pointer";
          }}
          onPointerOut={() => {
            setHover(false);
            document.body.style.cursor = "";
          }}
          scale={hover ? 1.03 : 1}
        >
          <planeGeometry args={[9, 1.76]} />
          <meshBasicMaterial map={signTex} toneMapped={false} />
        </mesh>
      </group>

      {/* posters + benches */}
      {posters.map((tex, i) => (
        <group key={i} position={[HALL_BACK_X + 0.06, 3.5, z + posterZ[i]]} rotation-y={Math.PI / 2}>
          <mesh position={[0, 0, -0.07]} material={mats.frame}>
            <boxGeometry args={[2.3, 3.0, 0.06]} />
          </mesh>
          <mesh>
            <planeGeometry args={[2.1, 2.8]} />
            <meshStandardMaterial map={tex} roughness={0.5} emissive="#ffffff" emissiveMap={tex} emissiveIntensity={0.35} />
          </mesh>
        </group>
      ))}
      {[9.5, -9.5].map((dz) => (
        <group key={dz} position={[HALL_BACK_X + 1.0, PLATFORM_Y, z + dz]}>
          <mesh position={[0, 0.45, 0]} material={mats.bench}>
            <boxGeometry args={[0.6, 0.08, 2.6]} />
          </mesh>
          <mesh position={[-0.28, 0.8, 0]} material={mats.bench}>
            <boxGeometry args={[0.06, 0.6, 2.6]} />
          </mesh>
          {[-1.1, 1.1].map((lz) => (
            <mesh key={lz} position={[0, 0.22, lz]} material={mats.steel}>
              <boxGeometry args={[0.5, 0.44, 0.06]} />
            </mesh>
          ))}
        </group>
      ))}

      {/* pillars */}
      {[-14, -5.2, 5.2, 14].map((dz) => (
        <mesh key={dz} position={[-2.7, (PLATFORM_Y + HALL_H) / 2, z + dz]} material={mats.rib}>
          <boxGeometry args={[0.55, HALL_H - PLATFORM_Y, 0.55]} />
        </mesh>
      ))}

      {/* hanging lamp tubes */}
      {[-10, 0, 10].map((dz) => (
        <group key={dz} position={[-6.2, 6.3, z + dz]}>
          <mesh material={mats.lamp}>
            <boxGeometry args={[0.18, 0.08, 6.5]} />
          </mesh>
          <mesh position={[0, 0.6, 0]} material={mats.dark}>
            <boxGeometry args={[0.03, 1.2, 0.03]} />
          </mesh>
        </group>
      ))}
      <pointLight position={[-6, 5.6, z]} intensity={90} distance={40} decay={1.6} color="#FFD6C4" />
      <pointLight position={[1.5, 3.2, z]} intensity={18} distance={22} decay={1.6} color={color} />

      {/* opposite wall: tiles + repeating name strips */}
      <mesh rotation-y={-Math.PI / 2} position={[TUNNEL_HALF - 0.02, TUNNEL_H / 2, z]}>
        <planeGeometry args={[hallLen, TUNNEL_H]} />
        <meshStandardMaterial map={sideTiles} roughness={0.35} />
      </mesh>
      {[-11, 0, 11].map((dz) => (
        <mesh key={dz} rotation-y={-Math.PI / 2} position={[TUNNEL_HALF - 0.04, 2.7, z + dz]}>
          <planeGeometry args={[3.6, 0.7]} />
          <meshBasicMaterial map={stripTex} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}

// ---------- entrance: train doors ----------
function Entrance({ mats }) {
  const left = useRef();
  const right = useRef();
  const matrix = useMemo(() => dotMatrixTexture("entrance", "LOHITH LINE  ▸  ALL STATIONS TO TERMINUS"), []);

  useFrame(() => {
    const o = rig.doors * 1.55;
    if (left.current) left.current.position.x = -0.76 - o;
    if (right.current) right.current.position.x = 0.76 + o;
  });

  const Door = ({ innerRef, side }) => (
    <group ref={innerRef} position={[side * 0.76, 1.55, DOOR_Z - 0.15]}>
      <mesh material={mats.steel}>
        <boxGeometry args={[1.5, 3.1, 0.08]} />
      </mesh>
      <mesh position={[0, 0.5, 0.05]}>
        <planeGeometry args={[0.9, 1.2]} />
        <meshStandardMaterial color="#C9B8E8" roughness={0.1} metalness={0.2} emissive="#3A2A55" />
      </mesh>
      <mesh position={[-side * 0.72, 0, 0.05]} material={mats.safety}>
        <boxGeometry args={[0.06, 3.1, 0.02]} />
      </mesh>
    </group>
  );

  return (
    <group>
      {/* wall with the doorway cut out */}
      <mesh position={[-10.75, 5, DOOR_Z]} material={mats.frame}>
        <boxGeometry args={[18.5, 12, 0.3]} />
      </mesh>
      <mesh position={[10.75, 5, DOOR_Z]} material={mats.frame}>
        <boxGeometry args={[18.5, 12, 0.3]} />
      </mesh>
      <mesh position={[0, 7.05, DOOR_Z]} material={mats.frame}>
        <boxGeometry args={[3, 7.9, 0.3]} />
      </mesh>
      {/* glowing door surround */}
      {[[-1.55, 1.55, 0.08, 3.1], [1.55, 1.55, 0.08, 3.1], [0, 3.12, 3.18, 0.08]].map(([x, y, w, h], i) => (
        <mesh key={i} position={[x, y, DOOR_Z + 0.16]}>
          <boxGeometry args={[w, h, 0.02]} />
          <meshBasicMaterial color="#FF9E7A" toneMapped={false} />
        </mesh>
      ))}
      <Door innerRef={left} side={-1} />
      <Door innerRef={right} side={1} />
      {/* destination display */}
      <mesh position={[0, 3.95, DOOR_Z + 0.17]}>
        <planeGeometry args={[6.4, 0.69]} />
        <meshBasicMaterial map={matrix} toneMapped={false} />
      </mesh>
      {/* platform floor + mind-the-gap line on our side */}
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.002, DOOR_Z + 1.2]} material={mats.safety}>
        <planeGeometry args={[6, 0.25]} />
      </mesh>
      <pointLight position={[0, 4.5, DOOR_Z + 5]} intensity={40} distance={20} decay={1.6} color="#FFC9B0" />
    </group>
  );
}

// ---------- hero billboard you ride under ----------
function HeroBoard({ mats }) {
  const tex = useMemo(() => heroBoardTexture(), []);
  return (
    <group position={[0, 3.6, 2]}>
      <mesh position={[0, 0, -0.1]} material={mats.frame}>
        <boxGeometry args={[6.5, 2.45, 0.08]} />
      </mesh>
      <mesh>
        <planeGeometry args={[6.2, 2.18]} />
        <meshBasicMaterial map={tex} toneMapped={false} />
      </mesh>
      {[-2.6, 2.6].map((x) => (
        <mesh key={x} position={[x, 1.35, 0]} material={mats.dark}>
          <boxGeometry args={[0.04, 0.5, 0.04]} />
        </mesh>
      ))}
    </group>
  );
}

// ---------- camera ----------
function CameraRig() {
  const look = useRef(new THREE.Vector3(0, 1.7, 0));
  const tmp = useMemo(() => ({ pos: new THREE.Vector3(), look: new THREE.Vector3() }), []);

  useFrame((state, rawDt) => {
    const dt = Math.min(rawDt, 0.05);
    const cam = state.camera;
    const t = state.clock.elapsedTime;
    const px = rig.reducedMotion ? 0 : state.pointer.x;
    const py = rig.reducedMotion ? 0 : state.pointer.y;

    rig.doors = damp(rig.doors, rig.doorsTarget, 3.2, dt);
    let roll = 0;

    if (rig.mode === "alighted") {
      const s = stationById(rig.alightedId);
      const narrow = state.size.width < 900;
      // stand on the track facing the wall; on wide screens frame the sign
      // in the left half so the info panel (right) never covers it
      tmp.pos.set(1.2 + px * 0.15, 2.6 + py * 0.08, s.z - 2);
      tmp.look.set(HALL_BACK_X, 3.7, narrow ? s.z : s.z - 4.75);
    } else {
      // gently snap to a station when the rider stops scrolling near one
      if (rig.mode === "riding" && !rig.pendingId && performance.now() - rig.lastInput > 650) {
        const near = nearestStation(rig.targetZ);
        if (near.distance < 11) rig.targetZ = stopZ(near.station);
      }
      const prev = rig.z;
      const lambda = rig.pendingId ? 2.4 : 2.8;
      const next = damp(rig.z, rig.targetZ, lambda, dt);
      const maxStep = 140 * dt;
      rig.z = prev + THREE.MathUtils.clamp(next - prev, -maxStep, maxStep);
      rig.velocity = (rig.z - prev) / Math.max(dt, 1e-4);

      if (rig.pendingId && Math.abs(rig.z - rig.targetZ) < 0.6) {
        const id = rig.pendingId;
        rig.pendingId = null;
        rig.onArrive?.(id);
      }

      const speed = Math.min(Math.abs(rig.velocity) / 35, 1);
      const sway = rig.reducedMotion ? 0 : speed;
      tmp.pos.set(
        Math.sin(t * 6.3) * 0.03 * sway + px * 0.25,
        1.7 + Math.sin(t * 11.7) * 0.025 * sway + py * 0.12,
        rig.z
      );
      // turn the head toward the platform while pulling in
      const near = nearestStation(rig.z);
      const p = rig.mode === "riding" ? smooth(1 - near.distance / 26) : 0;
      tmp.look.set(-3.4 * p + px * 0.8, 1.7 + 0.55 * p + py * 0.3, rig.z - 10);
      roll = rig.reducedMotion ? 0 : THREE.MathUtils.clamp(-rig.velocity * 0.0006, -0.03, 0.03);
    }

    const k = rig.mode === "alighted" ? 2.6 : 5;
    cam.position.x = damp(cam.position.x, tmp.pos.x, k, dt);
    cam.position.y = damp(cam.position.y, tmp.pos.y, k, dt);
    cam.position.z = rig.mode === "alighted" ? damp(cam.position.z, tmp.pos.z, k, dt) : damp(cam.position.z, tmp.pos.z, 12, dt);
    look.current.x = damp(look.current.x, tmp.look.x, 3, dt);
    look.current.y = damp(look.current.y, tmp.look.y, 3, dt);
    look.current.z = damp(look.current.z, tmp.look.z, rig.mode === "alighted" ? 3 : 10, dt);
    cam.lookAt(look.current);
    cam.rotateZ(roll);
  });
  return null;
}

export default function World({ theme = "night" }) {
  const mats = useMaterials();
  const look = SCENE[theme] ?? SCENE.night;
  useEffect(() => {
    const colours = PALETTES[theme] ?? PALETTES.night;
    for (const [key, hex] of Object.entries(colours)) mats[key].color.set(hex);
  }, [theme, mats]);
  return (
    <>
      <color key={`bg-${theme}`} attach="background" args={[look.bg]} />
      <fog key={`fog-${theme}`} attach="fog" args={[look.bg, ...look.fog]} />
      <ambientLight intensity={look.ambient} />
      <hemisphereLight key={`hemi-${theme}`} args={look.hemi} />
      <CameraRig />
      <Entrance mats={mats} />
      <HeroBoard mats={mats} />
      <Tunnel mats={mats} />
      {STATIONS.map((s) => (
        <StationHall key={s.id} station={s} mats={mats} />
      ))}
    </>
  );
}
