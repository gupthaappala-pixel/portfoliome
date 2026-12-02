import { Suspense, lazy, useCallback, useEffect, useMemo, useState } from "react";
import { Navigate } from "react-router-dom";
import { Canvas } from "@react-three/fiber";
import { HomeSEO } from "../seo";
import ThemeToggle from "../transit/ui/ThemeToggle";
import { PLANETS, RIDE_START_Z, LAUNCH_Z, planetById } from "./planets";
import { ship, resetShip, nudge, flyTo, nearestPlanet } from "./rig";
import MissionControl from "./ui/MissionControl";
import Hud from "./ui/Hud";
import PlanetPanel from "./ui/PlanetPanel";
import "./space.css";

const Universe = lazy(() => import("./scene/Universe"));

const hasWebGL = () => {
  try {
    const c = document.createElement("canvas");
    return !!(window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl")));
  } catch {
    return false;
  }
};

const loadTheme = () => {
  try {
    return localStorage.getItem("portfolio-theme") === "light" ? "day" : "night";
  } catch {
    return "night";
  }
};

// "The Lohith Voyage": the portfolio as a 3D flight past six planets.
export default function SpaceHome() {
  const webgl = useMemo(hasWebGL, []);
  const [phase, setPhase] = useState("mission"); // mission → flight
  const [openId, setOpenId] = useState(null);
  // "day" / "night", stored as the site-wide "light" / "dark" setting
  const [theme, setTheme] = useState(loadTheme);
  const toggleTheme = useCallback(() => {
    setTheme((t) => {
      const next = t === "day" ? "night" : "day";
      try {
        localStorage.setItem("portfolio-theme", next === "day" ? "light" : "dark");
      } catch {
        /* storage unavailable */
      }
      return next;
    });
  }, []);

  // fresh voyage every time the page mounts
  useMemo(resetShip, []);

  const orbit = useCallback((id) => {
    ship.mode = "orbiting";
    ship.orbitId = id;
    ship.pendingId = null;
    setOpenId(id);
    window.history.replaceState(null, "", `#${id}`);
  }, []);

  const leaveOrbit = useCallback(() => {
    if (ship.mode === "orbiting") ship.mode = "cruising";
    ship.orbitId = null;
    ship.lastInput = performance.now();
    setOpenId(null);
    window.history.replaceState(null, "", window.location.pathname);
  }, []);

  const goTo = useCallback((planet) => {
    if (!planet || ship.mode === "launch") return;
    if (ship.mode === "orbiting" && ship.orbitId === planet.id) return;
    setOpenId(null);
    flyTo(planet);
  }, []);

  const launch = useCallback((planet) => {
    setPhase("flight");
    ship.mode = "cruising";
    ship.launchedAt = performance.now();
    ship.targetZ = RIDE_START_Z;
    ship.lastInput = performance.now();
    if (!ship.reducedMotion) ship.warp = 1; // liftoff kick
    else ship.z = RIDE_START_Z;
    const deepLink = planet || planetById(window.location.hash.slice(1));
    if (deepLink) setTimeout(() => flyTo(deepLink), ship.reducedMotion ? 0 : 900);
  }, []);

  // in-page deep links (#works, #terminus …) fly to the planet, launching first if needed
  useEffect(() => {
    const onHash = () => {
      const target = planetById(window.location.hash.slice(1));
      if (!target || ship.orbitId === target.id) return;
      if (phase === "mission") launch(target);
      else goTo(target);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [phase, launch, goTo]);

  useEffect(() => {
    ship.onArrive = orbit;
    return () => {
      ship.onArrive = null;
    };
  }, [orbit]);

  // lock page scroll — the wheel flies the ship instead
  useEffect(() => {
    const html = document.documentElement;
    const prev = [html.style.overflow, document.body.style.overflow];
    html.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    return () => {
      [html.style.overflow, document.body.style.overflow] = prev;
      document.body.style.cursor = "";
    };
  }, []);

  // input: wheel / touch / keyboard
  useEffect(() => {
    const inUi = (e) => e.target instanceof Element && e.target.closest(".sp-panel, .sp-mc");

    const onWheel = (e) => {
      if (inUi(e)) return;
      const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 400 : 1;
      nudge(-e.deltaY * unit * 0.12);
    };
    let lastY = null;
    const onTouchStart = (e) => {
      lastY = inUi(e) ? null : e.touches[0].clientY;
    };
    const onTouchMove = (e) => {
      if (lastY == null) return;
      const y = e.touches[0].clientY;
      nudge(-(lastY - y) * 0.35);
      lastY = y;
    };
    const onKey = (e) => {
      if (e.target instanceof Element && e.target.closest("input, textarea, select")) return;
      const onControl = e.target instanceof HTMLButtonElement || e.target instanceof HTMLAnchorElement;
      const step = e.shiftKey ? 60 : 16;
      if (ship.mode === "cruising") {
        if (["ArrowDown", "PageDown", "s"].includes(e.key) || (e.key === " " && !onControl)) {
          e.preventDefault();
          nudge(-step);
        } else if (["ArrowUp", "PageUp", "w"].includes(e.key)) {
          e.preventDefault();
          nudge(step);
        } else if (e.key === "Enter" && !onControl) {
          const near = nearestPlanet();
          if (near.distance < 14) flyTo(near.planet);
        }
      } else if (ship.mode === "orbiting") {
        const cur = planetById(ship.orbitId);
        if (e.key === "Escape") leaveOrbit();
        else if (e.key === "ArrowRight" && e.altKey) goTo(PLANETS[cur.index + 1]);
        else if (e.key === "ArrowLeft" && e.altKey) goTo(PLANETS[cur.index - 1]);
      }
    };
    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("keydown", onKey);
    };
  }, [leaveOrbit, goTo]);

  if (!webgl) return <Navigate to="/classic" replace />;

  const controls = <ThemeToggle theme={theme} onToggle={toggleTheme} />;

  return (
    <div className="sp" data-theme={theme}>
      <HomeSEO />
      <div className="sp-canvas" aria-hidden="true">
        <Canvas
          camera={{ fov: 58, near: 0.1, far: 4000, position: [0, 0, LAUNCH_Z] }}
          dpr={[1, 1.75]}
          gl={{ antialias: true, powerPreference: "high-performance" }}
        >
          <Suspense fallback={null}>
            <Universe theme={theme} onSelect={goTo} />
          </Suspense>
        </Canvas>
      </div>

      {phase === "flight" && <Hud openId={openId} onGo={goTo} controls={controls} />}
      <PlanetPanel planetId={openId} onClose={leaveOrbit} onGo={goTo} />
      {phase === "mission" && <MissionControl onLaunch={launch} controls={controls} />}
    </div>
  );
}
