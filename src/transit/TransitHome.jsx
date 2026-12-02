import { Suspense, lazy, useCallback, useEffect, useMemo, useState } from "react";
import { Navigate } from "react-router-dom";
import { Canvas } from "@react-three/fiber";
import { HomeSEO } from "../seo";
import { STATIONS, RIDE_START_Z, stationById } from "./stations";
import { rig, nudge, travelTo, nearestStation } from "./rig";
import Departures from "./ui/Departures";
import Hud from "./ui/Hud";
import StationPanel from "./ui/StationPanel";
import ThemeToggle from "./ui/ThemeToggle";
import "./transit.css";

const World = lazy(() => import("./scene/World"));

const hasWebGL = () => {
  try {
    const c = document.createElement("canvas");
    return !!(window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl")));
  } catch {
    return false;
  }
};

function resetRig() {
  Object.assign(rig, {
    mode: "boarding",
    z: 24,
    targetZ: 24,
    velocity: 0,
    doors: 0,
    doorsTarget: 0,
    alightedId: null,
    pendingId: null,
    lastInput: 0,
  });
}

export default function TransitHome() {
  const webgl = useMemo(hasWebGL, []);
  const [phase, setPhase] = useState("board"); // board → ride
  const [openId, setOpenId] = useState(null);
  // "day" / "night", stored as the site-wide "light" / "dark" setting
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("portfolio-theme") === "light" ? "day" : "night";
    } catch {
      return "night";
    }
  });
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

  // fresh ride every time the page mounts
  useMemo(resetRig, []);

  const alight = useCallback((id) => {
    rig.mode = "alighted";
    rig.alightedId = id;
    rig.pendingId = null;
    setOpenId(id);
    window.history.replaceState(null, "", `#${id}`);
  }, []);

  const closePanel = useCallback(() => {
    if (rig.mode === "alighted") rig.mode = "riding";
    rig.alightedId = null;
    rig.lastInput = performance.now();
    setOpenId(null);
    window.history.replaceState(null, "", window.location.pathname);
  }, []);

  const goTo = useCallback(
    (station) => {
      if (!station) return;
      if (rig.mode === "alighted" && rig.alightedId === station.id) return;
      setOpenId(null);
      travelTo(station);
    },
    []
  );

  const board = useCallback(() => {
    rig.doorsTarget = 1;
    setPhase("ride");
    const deepLink = stationById(window.location.hash.slice(1));
    setTimeout(() => {
      rig.mode = "riding";
      rig.targetZ = RIDE_START_Z;
      if (deepLink) setTimeout(() => travelTo(deepLink), 900);
    }, rig.reducedMotion ? 0 : 700);
  }, []);

  useEffect(() => {
    rig.onArrive = alight;
    return () => {
      rig.onArrive = null;
    };
  }, [alight]);

  // lock page scroll — the wheel drives the train instead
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
    const insidePanel = (e) => e.target instanceof Element && e.target.closest(".lx-panel, .lx-board");

    const onWheel = (e) => {
      if (insidePanel(e)) return;
      const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 400 : 1;
      nudge(-e.deltaY * unit * 0.03);
    };
    let lastY = null;
    const onTouchStart = (e) => {
      lastY = insidePanel(e) ? null : e.touches[0].clientY;
    };
    const onTouchMove = (e) => {
      if (lastY == null) return;
      const y = e.touches[0].clientY;
      nudge(-(lastY - y) * 0.09);
      lastY = y;
    };
    const onKey = (e) => {
      if (e.target instanceof Element && e.target.closest("input, textarea, select")) return;
      const step = e.shiftKey ? 30 : 9;
      if (rig.mode === "riding") {
        if (["ArrowDown", "PageDown", "s", " "].includes(e.key)) {
          e.preventDefault();
          nudge(-step);
        } else if (["ArrowUp", "PageUp", "w"].includes(e.key)) {
          e.preventDefault();
          nudge(step);
        } else if (e.key === "Enter" && !(e.target instanceof HTMLButtonElement || e.target instanceof HTMLAnchorElement)) {
          const near = nearestStation();
          if (near.distance < 8) travelTo(near.station);
        }
      } else if (rig.mode === "alighted") {
        const cur = stationById(rig.alightedId);
        if (e.key === "Escape") closePanel();
        else if (e.key === "ArrowRight" && e.altKey) goTo(STATIONS[cur.index + 1]);
        else if (e.key === "ArrowLeft" && e.altKey) goTo(STATIONS[cur.index - 1]);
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
  }, [closePanel, goTo]);

  if (!webgl) return <Navigate to="/classic" replace />;

  return (
    <div className="lx" data-theme={theme}>
      <HomeSEO />
      <div className="lx-canvas" aria-hidden="true">
        <Canvas
          camera={{ fov: 60, near: 0.1, far: 120, position: [0, 1.7, 24] }}
          dpr={[1, 1.75]}
          gl={{ antialias: true, powerPreference: "high-performance" }}
        >
          <Suspense fallback={null}>
            <World theme={theme} />
          </Suspense>
        </Canvas>
      </div>

      {phase === "ride" && <Hud openId={openId} onGo={goTo} toggle={<ThemeToggle theme={theme} onToggle={toggleTheme} />} />}
      <StationPanel stationId={openId} onClose={closePanel} onGo={goTo} />
      {phase === "board" && <Departures onBoard={board} toggle={<ThemeToggle theme={theme} onToggle={toggleTheme} />} />}
    </div>
  );
}
