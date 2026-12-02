import { useEffect, useRef, useState } from "react";
import { STATIONS, stationById } from "../stations";
import { SECTIONS } from "./sections";

export default function StationPanel({ stationId, onClose, onGo }) {
  // keep the last station rendered while the panel slides out
  const [shownId, setShownId] = useState(stationId);
  const closeBtn = useRef(null);
  const body = useRef(null);

  useEffect(() => {
    if (stationId) {
      setShownId(stationId);
      if (body.current) body.current.scrollTop = 0;
      const t = setTimeout(() => closeBtn.current?.focus({ preventScroll: true }), 350);
      return () => clearTimeout(t);
    }
    return undefined;
  }, [stationId]);

  const station = stationById(shownId);
  if (!station) return null;
  const Content = SECTIONS[station.id];
  const prev = STATIONS[station.index - 1];
  const next = STATIONS[station.index + 1];
  const open = Boolean(stationId);

  return (
    <aside
      className={`lx-panel ${open ? "is-open" : ""}`}
      style={{ "--c": station.color }}
      role="dialog"
      aria-modal="false"
      aria-labelledby="lx-panel-title"
      aria-hidden={!open}
      inert={open ? undefined : ""}
    >
      <header className="lx-panel__head">
        <div className="lx-panel__id">
          <span className="lx-roundel lx-roundel--ink" aria-hidden="true"><b>{station.code}</b></span>
          <div>
            <p className="lx-mono">Stop {station.index + 1} of {STATIONS.length} · {station.tag}</p>
            <h2 id="lx-panel-title">{station.full}</h2>
          </div>
        </div>
        <button ref={closeBtn} className="lx-panel__close" onClick={onClose}>
          <span aria-hidden="true">↩</span> Back on board <kbd>Esc</kbd>
        </button>
      </header>

      <div className="lx-panel__body" ref={body}>
        <Content />
      </div>

      <footer className="lx-panel__foot">
        {prev ? (
          <button className="lx-hop" style={{ "--c": prev.color }} onClick={() => onGo(prev)}>
            <small>← Previous stop</small>
            <b>{prev.full}</b>
          </button>
        ) : <span />}
        {next ? (
          <button className="lx-hop lx-hop--next" style={{ "--c": next.color }} onClick={() => onGo(next)}>
            <small>Next stop →</small>
            <b>{next.full}</b>
          </button>
        ) : (
          <button className="lx-hop lx-hop--next" style={{ "--c": STATIONS[0].color }} onClick={() => onGo(STATIONS[0])}>
            <small>Return service ↺</small>
            <b>{STATIONS[0].full}</b>
          </button>
        )}
      </footer>
    </aside>
  );
}
