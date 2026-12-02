import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { PLANETS, planetById, stopZ, LAUNCH_Z, SPACE_END_Z } from "../planets";
import { ship, nearestPlanet } from "../rig";
import {
  planetTexture,
  forgeGlowTexture,
  cloudTexture,
  ringTexture,
  dotTexture,
  glowTexture,
  nebulaTexture,
  labelTexture,
  heroTexture,
} from "./textures";
import { HERO_DATA } from "../../components/hero/heroData";
import { SKILLS_LIST } from "../../data/skills";
import { EXPERIENCES } from "../../data/experience";
import { PROJECTS } from "../../data/projects";
import { EDUCATION_DATA } from "../../data/education";
import { CERTIFICATIONS_DATA } from "../../data/certifications";

const damp = THREE.MathUtils.damp;
const smooth = (t) => {
  const x = Math.min(1, Math.max(0, t));
  return x * x * (3 - 2 * x);
};

// Scene look per theme. "night" = deep space; "day" = sun-side orbit with a bright haze.
const LOOK = {
  night: { bg: "#04050D", fog: [220, 620], ambient: 0.22, sun: 2.8, nebula: 0.55, stars: 1, sky: 0.9 },
  day: { bg: "#9FB9F0", fog: [200, 560], ambient: 0.95, sun: 3.4, nebula: 0.32, stars: 0.35, sky: 0.25 },
};

// deterministic random so the universe looks the same on every visit
function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

const hoverOn = (e) => {
  e.stopPropagation();
  document.body.style.cursor = "pointer";
};
const hoverOff = () => {
  document.body.style.cursor = "";
};

// ───────────────────────── sky ─────────────────────────
function Starfield({ look }) {
  const near = useRef();
  const far = useRef();
  const { nearGeo, farGeo } = useMemo(() => {
    const r = seeded(7);
    const palette = [new THREE.Color("#FFFFFF"), new THREE.Color("#BFD8FF"), new THREE.Color("#FFE6C2"), new THREE.Color("#D9C9FF")];
    const count = 5200;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      let x, y;
      do {
        x = (r() - 0.5) * 640;
        y = (r() - 0.5) * 420;
      } while (Math.hypot(x, y) < 22);
      pos.set([x, y, 140 + r() * (SPACE_END_Z - 140)], i * 3);
      const c = palette[(r() * palette.length) | 0].clone().multiplyScalar(0.55 + r() * 0.45);
      col.set([c.r, c.g, c.b], i * 3);
    }
    const nearGeo = new THREE.BufferGeometry();
    nearGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    nearGeo.setAttribute("color", new THREE.BufferAttribute(col, 3));

    const farCount = 2600;
    const fpos = new Float32Array(farCount * 3);
    const v = new THREE.Vector3();
    for (let i = 0; i < farCount; i++) {
      v.set(r() * 2 - 1, r() * 2 - 1, r() * 2 - 1).normalize().multiplyScalar(1600);
      fpos.set([v.x, v.y, v.z], i * 3);
    }
    const farGeo = new THREE.BufferGeometry();
    farGeo.setAttribute("position", new THREE.BufferAttribute(fpos, 3));
    return { nearGeo, farGeo };
  }, []);

  useFrame((state) => {
    // the far shell travels with the camera so the sky never runs out
    if (far.current) far.current.position.copy(state.camera.position);
    if (near.current) near.current.material.size = 0.7 + Math.sin(state.clock.elapsedTime * 2) * 0.05;
  });

  const tex = dotTexture();
  return (
    <>
      <points ref={near} geometry={nearGeo} frustumCulled={false}>
        <pointsMaterial map={tex} size={0.7} sizeAttenuation vertexColors transparent opacity={look.stars} depthWrite={false} blending={THREE.AdditiveBlending} fog={false} />
      </points>
      <points ref={far} geometry={farGeo} frustumCulled={false}>
        <pointsMaterial map={tex} size={2.2} sizeAttenuation={false} color="#DDE6FF" transparent opacity={look.sky} depthWrite={false} fog={false} />
      </points>
    </>
  );
}

/** Hyperspace streaks — fade in with speed and during long jumps. */
function WarpStreaks() {
  const mat = useRef();
  const geo = useMemo(() => {
    const r = seeded(21);
    const count = 1400;
    const pos = new Float32Array(count * 6);
    for (let i = 0; i < count; i++) {
      const a = r() * Math.PI * 2;
      const rad = 7 + r() ** 0.7 * 110;
      const x = Math.cos(a) * rad, y = Math.sin(a) * rad * 0.7;
      const z = LAUNCH_Z + 40 + r() * (SPACE_END_Z - LAUNCH_Z);
      const len = 10 + r() * 22;
      pos.set([x, y, z, x, y, z + len], i * 6);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return g;
  }, []);
  useFrame(() => {
    if (!mat.current) return;
    const speed = Math.min(Math.abs(ship.velocity) / 160, 1);
    mat.current.opacity = Math.min(0.9, ship.warp * 0.85 + speed * 0.35);
  });
  return (
    <lineSegments geometry={geo} frustumCulled={false}>
      <lineBasicMaterial ref={mat} color="#BFE9FF" transparent opacity={0} depthWrite={false} blending={THREE.AdditiveBlending} fog={false} />
    </lineSegments>
  );
}

function Nebulae({ look }) {
  const clouds = useMemo(() => {
    const r = seeded(99);
    const colors = ["#6A4CFF", "#2BD9FF", "#FF4FA0", "#4F7CFF", "#9B5CFF"];
    return Array.from({ length: 16 }, (_, i) => {
      const side = i % 2 ? 1 : -1;
      return {
        key: i,
        pos: [side * (160 + r() * 260), (r() - 0.4) * 260, 60 - r() * (60 - SPACE_END_Z + 200)],
        scale: 260 + r() * 340,
        color: colors[i % colors.length],
        seed: i % 4,
        rot: r() * Math.PI,
      };
    });
  }, []);
  return clouds.map((c) => (
    <sprite key={c.key} position={c.pos} scale={[c.scale, c.scale, 1]}>
      <spriteMaterial map={nebulaTexture(c.seed)} color={c.color} rotation={c.rot} transparent opacity={look.nebula} depthWrite={false} blending={THREE.AdditiveBlending} fog={false} />
    </sprite>
  ));
}

function Sun() {
  const glow = glowTexture();
  return (
    <group position={[-520, 260, -820]}>
      <sprite scale={[520, 520, 1]}>
        <spriteMaterial map={glow} color="#FFD39A" transparent opacity={0.9} depthWrite={false} blending={THREE.AdditiveBlending} fog={false} />
      </sprite>
      <sprite scale={[160, 160, 1]}>
        <spriteMaterial map={glow} color="#FFF6E6" transparent opacity={1} depthWrite={false} blending={THREE.AdditiveBlending} fog={false} />
      </sprite>
    </group>
  );
}

/** Tumbling asteroid belt between Career Prime and The Forge. */
function AsteroidBelt() {
  const ref = useRef();
  const count = 240;
  const { geo, mat, matrices } = useMemo(() => {
    const r = seeded(314);
    const zc = (PLANETS[2].z + PLANETS[3].z) / 2;
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const e = new THREE.Euler();
    const s = new THREE.Vector3();
    const p = new THREE.Vector3();
    const list = [];
    for (let i = 0; i < count; i++) {
      const side = r() > 0.5 ? 1 : -1;
      p.set(side * (9 + r() ** 1.5 * 140), (r() - 0.5) * 60, zc + (r() - 0.5) * 70);
      e.set(r() * 6, r() * 6, r() * 6);
      q.setFromEuler(e);
      const k = 0.3 + r() ** 3 * 2.2;
      s.set(k, k * (0.7 + r() * 0.5), k);
      m.compose(p, q, s);
      list.push(m.clone());
    }
    return {
      geo: new THREE.DodecahedronGeometry(1, 0),
      mat: new THREE.MeshStandardMaterial({ color: "#8C7F78", roughness: 1, flatShading: true }),
      matrices: list,
    };
  }, []);
  useEffect(() => {
    matrices.forEach((mx, i) => ref.current.setMatrixAt(i, mx));
    ref.current.instanceMatrix.needsUpdate = true;
  }, [matrices]);
  useFrame((_, dt) => {
    if (ref.current && !ship.reducedMotion) ref.current.rotation.z += dt * 0.01;
  });
  return <instancedMesh ref={ref} args={[geo, mat, count]} frustumCulled={false} />;
}

function HeroBoard() {
  const mat = useRef();
  const tex = useMemo(() => heroTexture(HERO_DATA.name, "Software Engineer — Java · Spring Boot · React · AI"), []);
  useFrame(() => {
    if (mat.current) mat.current.opacity = smooth((ship.z - 32) / 18);
  });
  return (
    <mesh position={[0, 9, 30]}>
      <planeGeometry args={[34, 10.6]} />
      <meshBasicMaterial ref={mat} map={tex} transparent depthWrite={false} toneMapped={false} fog={false} side={THREE.DoubleSide} />
    </mesh>
  );
}

// ───────────────────────── planets ─────────────────────────
const haloVertex = /* glsl */ `
  varying vec3 vNormal;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;
const haloFragment = /* glsl */ `
  uniform vec3 uColor;
  uniform float uStrength;
  varying vec3 vNormal;
  void main() {
    // back faces: z≈0 at the outer rim, ≈-0.57 at the planet's limb → bright at the limb, fading outward
    float i = pow(clamp(-vNormal.z / 0.6, 0.0, 1.0), 2.6);
    gl_FragColor = vec4(uColor * i * uStrength * 0.55, 1.0);
  }
`;

/** Soft atmospheric halo around a planet (back faces of a slightly larger sphere). */
function Halo({ radius, color, strength = 2.2 }) {
  const uniforms = useMemo(() => ({ uColor: { value: new THREE.Color(color) }, uStrength: { value: strength } }), [color, strength]);
  return (
    <mesh scale={1.22}>
      <sphereGeometry args={[radius, 48, 32]} />
      <shaderMaterial vertexShader={haloVertex} fragmentShader={haloFragment} uniforms={uniforms} side={THREE.BackSide} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
    </mesh>
  );
}

function Label({ planet, onSelect }) {
  const tex = useMemo(() => labelTexture(planet), [planet]);
  const w = Math.max(14, planet.radius * 1.5);
  const ref = useRef();
  // hide the sign of the planet we orbit — the panel already names it
  useFrame(() => {
    if (ref.current) ref.current.visible = ship.orbitId !== planet.id;
  });
  return (
    <sprite
      ref={ref}
      position={[0, planet.radius + 4.2, 0]}
      scale={[w, w / 4, 1]}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(planet);
      }}
      onPointerOver={hoverOn}
      onPointerOut={hoverOff}
    >
      <spriteMaterial map={tex} transparent depthWrite={false} toneMapped={false} fog={false} />
    </sprite>
  );
}

/** Small body on a circular, tilted orbit around its parent. */
function Orbiter({ radius, speed, tilt = 0, phase = 0, children }) {
  const ref = useRef();
  useFrame((state) => {
    if (!ref.current) return;
    const t = ship.reducedMotion ? phase : state.clock.elapsedTime * speed + phase;
    ref.current.position.set(Math.cos(t) * radius, 0, Math.sin(t) * radius);
    ref.current.rotation.y = -t;
  });
  return (
    <group rotation={[tilt, 0, tilt * 0.6]}>
      <group ref={ref}>{children}</group>
    </group>
  );
}

function Origin({ p }) {
  const clouds = useRef();
  useFrame((_, dt) => {
    if (clouds.current && !ship.reducedMotion) clouds.current.rotation.y += dt * 0.03;
  });
  return (
    <>
      <mesh ref={clouds} scale={1.018}>
        <sphereGeometry args={[p.radius, 64, 48]} />
        <meshStandardMaterial map={cloudTexture()} transparent depthWrite={false} roughness={1} />
      </mesh>
      <Orbiter radius={p.radius * 2.3} speed={0.12} tilt={0.25} phase={1}>
        <mesh>
          <sphereGeometry args={[p.radius * 0.22, 32, 24]} />
          <meshStandardMaterial map={planetTexture("desert")} color="#9A9AA6" roughness={1} />
        </mesh>
      </Orbiter>
    </>
  );
}

function StackMajor({ p }) {
  const ringGroup = useRef();
  const { ringGeo, skillGeo } = useMemo(() => {
    const inner = p.radius * 1.35;
    const outer = p.radius * 2.35;
    const g = new THREE.RingGeometry(inner, outer, 180, 1);
    const pos = g.attributes.position;
    const uv = g.attributes.uv;
    const v = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i);
      uv.setXY(i, (v.length() - inner) / (outer - inner), 0.5);
    }
    // one glowing moonlet per skill, riding in the ring
    const r = seeded(42);
    const n = SKILLS_LIST.length;
    const sp = new Float32Array(n * 3);
    const sc = new Float32Array(n * 3);
    SKILLS_LIST.forEach((s, i) => {
      const a = (i / n) * Math.PI * 2 + r() * 0.1;
      const rad = p.radius * (1.45 + r() * 0.8);
      sp.set([Math.cos(a) * rad, Math.sin(a) * rad, (r() - 0.5) * 0.4], i * 3);
      const c = new THREE.Color(s.color?.startsWith("#") ? s.color : "#FFD08A");
      c.lerp(new THREE.Color("#FFFFFF"), 0.35);
      sc.set([c.r, c.g, c.b], i * 3);
    });
    const sg = new THREE.BufferGeometry();
    sg.setAttribute("position", new THREE.BufferAttribute(sp, 3));
    sg.setAttribute("color", new THREE.BufferAttribute(sc, 3));
    return { ringGeo: g, skillGeo: sg };
  }, [p.radius]);
  useFrame((_, dt) => {
    if (ringGroup.current && !ship.reducedMotion) ringGroup.current.rotation.z += dt * 0.05;
  });
  return (
    <group rotation={[-Math.PI / 2 + 0.42, 0.18, 0]}>
      <mesh geometry={ringGeo}>
        <meshStandardMaterial map={ringTexture()} transparent side={THREE.DoubleSide} depthWrite={false} roughness={1} />
      </mesh>
      <group ref={ringGroup}>
        <points geometry={skillGeo}>
          <pointsMaterial map={dotTexture()} size={1.6} vertexColors transparent depthWrite={false} blending={THREE.AdditiveBlending} />
        </points>
      </group>
    </group>
  );
}

function CareerPrime({ p }) {
  const blink = useRef();
  useFrame((state) => {
    if (blink.current) blink.current.material.opacity = (Math.sin(state.clock.elapsedTime * 4) > 0.6 ? 1 : 0.15);
  });
  const R = p.radius * 0.42;
  const pods = Math.max(1, EXPERIENCES.length);
  return (
    <Orbiter radius={p.radius * 1.85} speed={0.16} tilt={0.35} phase={2.2}>
      {/* space station: one docked module per role */}
      <group rotation={[Math.PI / 2.4, 0, 0]}>
        <mesh>
          <torusGeometry args={[R, R * 0.12, 12, 48]} />
          <meshStandardMaterial color="#C9CEDA" metalness={0.7} roughness={0.35} />
        </mesh>
        {[0, 1, 2, 3].map((i) => (
          <mesh key={i} rotation={[0, 0, (i * Math.PI) / 2]}>
            <boxGeometry args={[R * 2, R * 0.06, R * 0.06]} />
            <meshStandardMaterial color="#9AA1B2" metalness={0.6} roughness={0.4} />
          </mesh>
        ))}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[R * 0.22, R * 0.22, R * 0.7, 16]} />
          <meshStandardMaterial color="#E6E9F0" metalness={0.5} roughness={0.4} />
        </mesh>
        {Array.from({ length: pods }, (_, i) => {
          const a = (i / pods) * Math.PI * 2 + 0.4;
          return (
            <mesh key={i} position={[Math.cos(a) * R, Math.sin(a) * R, 0]} rotation={[0, 0, a]}>
              <boxGeometry args={[R * 0.38, R * 0.24, R * 0.24]} />
              <meshStandardMaterial color={p.color} emissive={p.color} emissiveIntensity={0.6} metalness={0.3} roughness={0.5} />
            </mesh>
          );
        })}
        <mesh ref={blink} position={[0, 0, R * 0.4]}>
          <sphereGeometry args={[R * 0.08, 8, 8]} />
          <meshBasicMaterial color="#FF3B3B" transparent toneMapped={false} />
        </mesh>
      </group>
    </Orbiter>
  );
}

function Satellite({ color }) {
  return (
    <group>
      <mesh>
        <boxGeometry args={[0.9, 0.9, 1.3]} />
        <meshStandardMaterial color="#D8D2C2" metalness={0.6} roughness={0.35} />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * 1.6, 0, 0]}>
          <boxGeometry args={[2.2, 0.06, 0.9]} />
          <meshStandardMaterial color="#2B4C9B" emissive="#1C2F66" emissiveIntensity={0.6} metalness={0.4} roughness={0.3} />
        </mesh>
      ))}
      <mesh position={[0, 0.65, 0]}>
        <sphereGeometry args={[0.16, 8, 8]} />
        <meshBasicMaterial color={color} toneMapped={false} />
      </mesh>
    </group>
  );
}

function TheForge({ p }) {
  const r = useMemo(() => seeded(88), []);
  const orbits = useMemo(
    () => PROJECTS.map((proj, i) => ({ key: proj.id, radius: p.radius * (1.55 + i * 0.12), speed: 0.12 + r() * 0.12, tilt: (r() - 0.5) * 1.4, phase: (i / PROJECTS.length) * Math.PI * 2 })),
    [p.radius, r]
  );
  return orbits.map((o) => (
    <Orbiter key={o.key} radius={o.radius} speed={o.speed} tilt={o.tilt} phase={o.phase}>
      <Satellite color={p.color} />
    </Orbiter>
  ));
}

function Academia({ p }) {
  const moons = EDUCATION_DATA.length;
  const certs = CERTIFICATIONS_DATA.length;
  const crystals = useRef();
  useFrame((_, dt) => {
    if (crystals.current && !ship.reducedMotion) crystals.current.rotation.y += dt * 0.12;
  });
  return (
    <>
      {Array.from({ length: moons }, (_, i) => (
        <Orbiter key={i} radius={p.radius * (1.9 + i * 0.55)} speed={0.2 - i * 0.04} tilt={0.2 + i * 0.25} phase={i * 2.1}>
          <mesh>
            <sphereGeometry args={[p.radius * (0.16 + i * 0.04), 24, 16]} />
            <meshStandardMaterial map={planetTexture("ice")} color={["#FFFFFF", "#D9CCFF", "#BFF5E6"][i % 3]} roughness={0.9} />
          </mesh>
        </Orbiter>
      ))}
      {/* one crystal per certification */}
      <group ref={crystals} rotation={[0.35, 0, 0]}>
        {Array.from({ length: certs }, (_, i) => {
          const a = (i / certs) * Math.PI * 2;
          const rad = p.radius * 1.45;
          return (
            <mesh key={i} position={[Math.cos(a) * rad, Math.sin(i * 1.7) * 0.6, Math.sin(a) * rad]} rotation={[a, a * 0.5, 0]}>
              <octahedronGeometry args={[0.55, 0]} />
              <meshStandardMaterial color={p.color} emissive={p.color} emissiveIntensity={0.9} metalness={0.2} roughness={0.2} />
            </mesh>
          );
        })}
      </group>
    </>
  );
}

function Beacon({ p }) {
  const rings = useRef([]);
  const core = useRef();
  const glow = glowTexture();
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    rings.current.forEach((m, i) => {
      if (!m) return;
      const k = ship.reducedMotion ? 0.4 + i * 0.2 : ((t * 0.35 + i / 3) % 1);
      const s = p.radius * (1.1 + k * 4.5);
      m.scale.set(s, s, s);
      m.material.opacity = (1 - k) * 0.7;
    });
    if (core.current) core.current.scale.setScalar(1 + Math.sin(t * 3) * 0.03);
  });
  return (
    <>
      <mesh ref={core}>
        <sphereGeometry args={[p.radius, 48, 32]} />
        <meshBasicMaterial color="#FFE3F1" toneMapped={false} />
      </mesh>
      <sprite scale={[p.radius * 7, p.radius * 7, 1]}>
        <spriteMaterial map={glow} color={p.color} transparent opacity={0.95} depthWrite={false} blending={THREE.AdditiveBlending} />
      </sprite>
      {[0, 1, 2].map((i) => (
        <mesh key={i} ref={(m) => (rings.current[i] = m)}>
          <ringGeometry args={[0.97, 1, 96]} />
          <meshBasicMaterial color={p.color} transparent opacity={0.5} side={THREE.DoubleSide} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
        </mesh>
      ))}
      <pointLight color={p.color} intensity={600} distance={160} decay={1.6} />
    </>
  );
}

const EXTRAS = { origin: Origin, stack: StackMajor, career: CareerPrime, works: TheForge, campus: Academia, terminus: Beacon };

function Planet({ p, onSelect }) {
  const body = useRef();
  const group = useRef();
  const glowMap = p.kind === "forge" ? forgeGlowTexture() : null;
  const surface = p.kind === "pulsar" ? null : planetTexture(p.kind);
  useFrame((state, dt) => {
    if (ship.reducedMotion) return;
    if (body.current) body.current.rotation.y += dt * (p.kind === "giant" ? 0.06 : 0.04);
    if (group.current) group.current.position.y = p.y + Math.sin(state.clock.elapsedTime * 0.3 + p.index) * 0.6;
    if (glowMap && body.current) body.current.material.emissiveIntensity = 1.1 + Math.sin(state.clock.elapsedTime * 1.5) * 0.35;
  });
  const Extra = EXTRAS[p.id];
  const select = (e) => {
    e.stopPropagation();
    onSelect(p);
  };
  return (
    <group ref={group} position={[p.x, p.y, p.z]}>
      {surface && (
        <mesh ref={body} rotation={[0.15, 0, 0.1]} onClick={select} onPointerOver={hoverOn} onPointerOut={hoverOff}>
          <sphereGeometry args={[p.radius, 64, 48]} />
          <meshStandardMaterial
            map={surface}
            roughness={p.kind === "ice" ? 0.6 : 0.95}
            metalness={0}
            emissive={glowMap ? "#B7A8FF" : "#000000"}
            emissiveMap={glowMap}
            emissiveIntensity={glowMap ? 1.2 : 0}
          />
        </mesh>
      )}
      {!surface && (
        <mesh onClick={select} onPointerOver={hoverOn} onPointerOut={hoverOff} visible={false}>
          <sphereGeometry args={[p.radius * 1.4, 16, 12]} />
        </mesh>
      )}
      {p.kind !== "pulsar" && <Halo radius={p.radius} color={p.color} />}
      <Extra p={p} />
      <Label planet={p} onSelect={onSelect} />
    </group>
  );
}

// ───────────────────────── camera ─────────────────────────
function CameraRig() {
  const look = useRef(new THREE.Vector3(0, 7, 0));
  const tmp = useMemo(() => ({ pos: new THREE.Vector3(), look: new THREE.Vector3(), ahead: new THREE.Vector3(), target: new THREE.Vector3() }), []);

  useFrame((state, rawDt) => {
    const dt = Math.min(rawDt, 0.05);
    const cam = state.camera;
    const t = state.clock.elapsedTime;
    const px = ship.reducedMotion ? 0 : state.pointer.x;
    const py = ship.reducedMotion ? 0 : state.pointer.y;
    ship.warp = damp(ship.warp, ship.warpTarget, 2.6, dt);
    let roll = 0;
    let speed = 0;

    if (ship.mode === "orbiting") {
      const p = planetById(ship.orbitId);
      const narrow = state.size.width < 900;
      const R = p.radius * (p.kind === "pulsar" ? 1.6 : 1);
      const drift = ship.reducedMotion ? 0 : Math.sin(t * 0.15);
      // hover in front of the planet; on wide screens frame it in the left half,
      // clear of the info panel on the right
      tmp.pos.set(p.x - p.side * R * 0.7 + drift * R * 0.25 + px * 0.8, p.y + R * 0.35 + py * 0.6, p.z + R * 2.75);
      tmp.look.set(narrow ? p.x : p.x + R * 1.25, p.y + (narrow ? -R * 0.35 : 0), p.z);
    } else if (ship.mode === "launch") {
      tmp.pos.set(px * 1.5, py * 1 + Math.sin(t * 0.7) * 0.3, ship.z);
      tmp.look.set(px * 4, 7 + py * 2, 0);
    } else {
      // settle at the nearest planet when the pilot stops scrolling close to one
      if (!ship.pendingId && performance.now() - ship.lastInput > 700) {
        const near = nearestPlanet(ship.targetZ);
        if (near.distance < 32) ship.targetZ = stopZ(near.planet);
      }
      const prev = ship.z;
      const lambda = ship.pendingId ? 1.5 : 2.4;
      const next = damp(ship.z, ship.targetZ, lambda, dt);
      const maxStep = 420 * dt;
      ship.z = prev + THREE.MathUtils.clamp(next - prev, -maxStep, maxStep);
      ship.velocity = (ship.z - prev) / Math.max(dt, 1e-4);
      if (ship.warpTarget > 0 && Math.abs(ship.z - ship.targetZ) < 70) ship.warpTarget = 0;

      if (ship.pendingId && Math.abs(ship.z - ship.targetZ) < 1) {
        const id = ship.pendingId;
        ship.pendingId = null;
        ship.onArrive?.(id);
      }

      speed = Math.min(Math.abs(ship.velocity) / 120, 1);
      const sway = ship.reducedMotion ? 0 : speed;
      tmp.pos.set(Math.sin(t * 3.1) * 0.12 * sway + px * 1.4, Math.sin(t * 0.8) * 0.25 + Math.sin(t * 5.3) * 0.08 * sway + py * 0.9, ship.z);
      // bank and turn the nose toward the planet while closing in
      const near = nearestPlanet(ship.z);
      const w = smooth(1 - near.distance / 70) * 0.6;
      tmp.ahead.set(px * 5, py * 3, ship.z - 50);
      tmp.target.set(near.planet.x, near.planet.y, near.planet.z);
      tmp.look.copy(tmp.ahead).lerp(tmp.target, w);
      roll = ship.reducedMotion ? 0 : THREE.MathUtils.clamp(-ship.velocity * 0.00025, -0.05, 0.05) + near.planet.side * w * 0.06;
    }

    const orbit = ship.mode === "orbiting";
    const k = orbit ? 1.8 : 5;
    cam.position.x = damp(cam.position.x, tmp.pos.x, k, dt);
    cam.position.y = damp(cam.position.y, tmp.pos.y, k, dt);
    cam.position.z = damp(cam.position.z, tmp.pos.z, orbit ? 1.8 : 14, dt);
    look.current.x = damp(look.current.x, tmp.look.x, orbit ? 2.2 : 3, dt);
    look.current.y = damp(look.current.y, tmp.look.y, orbit ? 2.2 : 3, dt);
    look.current.z = damp(look.current.z, tmp.look.z, orbit ? 2.2 : 10, dt);
    cam.lookAt(look.current);
    cam.rotateZ(roll);

    const fov = 58 + ship.warp * 30 + speed * 6;
    if (Math.abs(cam.fov - fov) > 0.01) {
      cam.fov = fov;
      cam.updateProjectionMatrix();
    }
  });
  return null;
}

export default function Universe({ theme = "night", onSelect }) {
  const look = LOOK[theme] ?? LOOK.night;
  useEffect(() => () => {
    document.body.style.cursor = "";
  }, []);
  return (
    <>
      <color key={`bg-${theme}`} attach="background" args={[look.bg]} />
      <fog key={`fog-${theme}`} attach="fog" args={[look.bg, ...look.fog]} />
      <ambientLight intensity={look.ambient} />
      <hemisphereLight args={["#BFD0FF", "#2A1640", theme === "day" ? 0.6 : 0.25]} />
      <CameraRig />
      <Starfield look={look} />
      <WarpStreaks />
      <Nebulae look={look} />
      <Sun />
      {/* key light from the upper left, slightly toward the viewer, so planets show a lit face and a terminator */}
      <directionalLight position={[-420, 260, 320]} intensity={look.sun} color="#FFF1DE" />
      <AsteroidBelt />
      <HeroBoard />
      {PLANETS.map((p) => (
        <Planet key={p.id} p={p} onSelect={onSelect} />
      ))}
    </>
  );
}
