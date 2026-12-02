import { useEffect, useRef, useState } from "react";
import { STATIONS, stopZ, RIDE_START_Z } from "../stations";
import { rig, lineProgress, nearestStation, travelTo } from "../rig";
import { HERO_DATA } from "../../components/hero/heroData";

const gradient = `linear-gradient(90deg, ${STATIONS.map(
  (s, i) => `${s.color} ${(i / (STATIONS.length - 1)) * 100}%`
).join(", ")})`;

function Clock() {
  const [t, setT] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setT(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return <time className="lx-mono">{t.toLocaleTimeString([], { hour12: false })}</time>;
}

export default function Hud({ openId, onGo, toggle }) {
  const marker = useRef(null);
  const speedEl = useRef(null);
  const [near, setNear] = useState(null);
  const [moved, setMoved] = useState(false);

  // per-frame DOM updates without React re-renders
  useEffect(() => {
    let raf;
    let lastNear = null;
    let didMove = false;
    const loop = () => {
      if (marker.current) marker.current.style.left = `${lineProgress() * 100}%`;
      if (speedEl.current) speedEl.current.textContent = String(Math.round(Math.abs(rig.velocity) * 2.2)).padStart(3, "0");
      const n = nearestStation();
      const id = rig.mode === "riding" && !rig.pendingId && n.distance < 6 ? n.station.id : null;
      if (id !== lastNear) {
        lastNear = id;
        setNear(id);
      }
      if (!didMove && rig.z < RIDE_START_Z - 4) {
        didMove = true;
        setMoved(true);
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  const nearStation = STATIONS.find((s) => s.id === near);

  return (
    <div className={`lx-hud ${openId ? "has-panel" : ""}`}>
      <header className="lx-top">
        <div className="lx-brand">
          <span className="lx-roundel" aria-hidden="true"><b>L</b></span>
          <span>
            <strong>Lohith Line</strong>
            <small>A. Lohith Venkata Guptha · Software Engineer</small>
          </span>
        </div>
        <nav className="lx-top__right" aria-label="Utility">
          <span className="lx-speed" title="Train speed">
            <span ref={speedEl}>000</span><small>km/h</small>
          </span>
          <Clock />
          {toggle}
          <a className="lx-pill" href={HERO_DATA.resumeUrl} target="_blank" rel="noreferrer">Résumé</a>
        </nav>
      </header>

      {!moved && !openId && (
        <div className="lx-hint" aria-hidden="true">
          <span className="lx-hint__mouse"><i /></span>
          <span className="lx-mono">Scroll to ride</span>
        </div>
      )}

      {nearStation && !openId && (
        <button className="lx-arrive" style={{ "--c": nearStation.color }} onClick={() => travelTo(nearStation)}>
          <span className="lx-mono lx-dim">Now arriving</span>
          <strong>{nearStation.full}</strong>
          <span className="lx-arrive__cta">Alight <kbd>Enter</kbd></span>
        </button>
      )}

      <nav className="lx-map" aria-label="Line map — jump to a station">
        <div className="lx-map__track" style={{ background: gradient }}>
          <span className="lx-map__train" ref={marker} aria-hidden="true" />
          {STATIONS.map((s) => (
            <button
              key={s.id}
              className={`lx-map__stop ${openId === s.id ? "is-active" : ""}`}
              style={{ left: `${lineProgress(stopZ(s)) * 100}%`, "--c": s.color }}
              onClick={() => onGo(s)}
              aria-label={`Ride to ${s.full} — ${s.tag}`}
            >
              <span className="lx-map__dot" />
              <span className="lx-map__label">
                <b>{s.name}</b>
                <small>{s.tag}</small>
              </span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}
