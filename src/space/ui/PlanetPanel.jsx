import { useEffect, useRef, useState } from "react";
import { PLANETS, planetById } from "../planets";
import { SECTIONS } from "./sections";

export default function PlanetPanel({ planetId, onClose, onGo }) {
  // keep the last planet rendered while the panel slides out
  const [shownId, setShownId] = useState(planetId);
  const closeBtn = useRef(null);
  const body = useRef(null);

  useEffect(() => {
    if (planetId) {
      setShownId(planetId);
      if (body.current) body.current.scrollTop = 0;
      const t = setTimeout(() => closeBtn.current?.focus({ preventScroll: true }), 350);
      return () => clearTimeout(t);
    }
    return undefined;
  }, [planetId]);

  const planet = planetById(shownId);
  if (!planet) return null;
  const Content = SECTIONS[planet.id];
  const prev = PLANETS[planet.index - 1];
  const next = PLANETS[planet.index + 1];
  const open = Boolean(planetId);

  return (
    <aside
      className={`sp-panel ${open ? "is-open" : ""}`}
      style={{ "--c": planet.color }}
      role="dialog"
      aria-modal="false"
      aria-labelledby="sp-panel-title"
      aria-hidden={!open}
      inert={open ? undefined : ""}
    >
      <header className="sp-panel__head">
        <div className="sp-panel__id">
          <span className="sp-panel__orb" aria-hidden="true" />
          <div>
            <p className="sp-kicker">{planet.code} · Planet {planet.index + 1} of {PLANETS.length} · {planet.tag}</p>
            <h2 id="sp-panel-title">{planet.name}</h2>
          </div>
        </div>
        <button ref={closeBtn} type="button" className="sp-panel__close" onClick={onClose}>
          <span aria-hidden="true">↩</span> Back to ship <kbd>Esc</kbd>
        </button>
      </header>

      <div className="sp-panel__body" ref={body}>
        <Content onGo={(id) => onGo(planetById(id))} />
      </div>

      <footer className="sp-panel__foot">
        {prev ? (
          <button type="button" className="sp-hop" style={{ "--c": prev.color }} onClick={() => onGo(prev)}>
            <small>← Previous planet</small>
            <b>{prev.name}</b>
          </button>
        ) : <span />}
        {next ? (
          <button type="button" className="sp-hop sp-hop--next" style={{ "--c": next.color }} onClick={() => onGo(next)}>
            <small>Next planet →</small>
            <b>{next.name}</b>
          </button>
        ) : (
          <button type="button" className="sp-hop sp-hop--next" style={{ "--c": PLANETS[0].color }} onClick={() => onGo(PLANETS[0])}>
            <small>Return voyage ↺</small>
            <b>{PLANETS[0].name}</b>
          </button>
        )}
      </footer>
    </aside>
  );
}
