import { useEffect, useRef, useState } from "react";
import { PLANETS, stopZ } from "../planets";
import { ship, voyageProgress, nearestPlanet, flyTo } from "../rig";
import { HERO_DATA } from "../../components/hero/heroData";

const pad = (n) => String(n).padStart(2, "0");

// Top bar (velocity, mission clock), "entering orbit" prompt and the star chart.
export default function Hud({ openId, onGo, controls }) {
  const marker = useRef(null);
  const speedEl = useRef(null);
  const clockEl = useRef(null);
  const [near, setNear] = useState(null);
  const [moved, setMoved] = useState(false);

  useEffect(() => {
    let raf;
    let lastNear = null;
    let didMove = false;
    const loop = () => {
      if (marker.current) marker.current.style.left = `${voyageProgress() * 100}%`;
      if (speedEl.current) speedEl.current.textContent = (Math.abs(ship.velocity) / 300 + ship.warp * 0.9).toFixed(2);
      if (clockEl.current && ship.launchedAt) {
        const s = Math.floor((performance.now() - ship.launchedAt) / 1000);
        clockEl.current.textContent = `T+${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}`;
      }
      const n = nearestPlanet();
      const id = ship.mode === "cruising" && !ship.pendingId && n.distance < 10 ? n.planet.id : null;
      if (id !== lastNear) {
        lastNear = id;
        setNear(id);
      }
      if (!didMove && ship.z < 20) {
        didMove = true;
        setMoved(true);
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  const nearPlanet = PLANETS.find((p) => p.id === near);

  return (
    <div className={`sp-hud ${openId ? "has-panel" : ""}`}>
      <header className="sp-top">
        <div className="sp-brand">
          <span className="sp-logo" aria-hidden="true"><i /></span>
          <span>
            <strong>Lohith Voyage</strong>
            <small>A. Lohith Venkata Guptha · Software Engineer</small>
          </span>
        </div>
        <nav className="sp-top__right" aria-label="Utility">
          <span className="sp-gauge" title="Ship velocity">
            <span ref={speedEl}>0.00</span><small>c</small>
          </span>
          <span className="sp-gauge sp-gauge--clock" ref={clockEl} title="Mission time">T+00:00:00</span>
          {controls}
          <a className="sp-pill" href={HERO_DATA.resumeUrl} target="_blank" rel="noreferrer">Résumé</a>
        </nav>
      </header>

      {!moved && !openId && (
        <div className="sp-hint" aria-hidden="true">
          <span className="sp-hint__mouse"><i /></span>
          <span className="sp-mono">Scroll to fly</span>
        </div>
      )}

      {nearPlanet && !openId && (
        <button type="button" className="sp-arrive" style={{ "--c": nearPlanet.color }} onClick={() => flyTo(nearPlanet)}>
          <span className="sp-kicker">Entering orbit · {nearPlanet.code}</span>
          <strong>{nearPlanet.name}</strong>
          <span className="sp-arrive__cta">{nearPlanet.tag} — Land <kbd>Enter</kbd></span>
        </button>
      )}

      <nav className="sp-chart" aria-label="Star chart — fly to a planet">
        <div className="sp-chart__track">
          <span className="sp-chart__ship" ref={marker} aria-hidden="true" />
          {PLANETS.map((p) => (
            <button
              key={p.id}
              type="button"
              className={`sp-chart__stop ${openId === p.id ? "is-active" : ""}`}
              style={{ left: `${voyageProgress(stopZ(p)) * 100}%`, "--c": p.color }}
              onClick={() => onGo(p)}
              aria-label={`Fly to ${p.name} — ${p.tag}`}
              aria-current={openId === p.id ? "true" : undefined}
            >
              <span className="sp-chart__dot" />
              <span className="sp-chart__label">
                <b>{p.name}</b>
                <small>{p.tag}</small>
              </span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}
