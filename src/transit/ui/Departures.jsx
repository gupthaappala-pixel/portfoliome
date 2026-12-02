import { useEffect, useMemo, useRef, useState } from "react";
import { STATIONS } from "../stations";
import { rig } from "../rig";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789·:";

/** Split-flap text: each character riffles through glyphs before settling. */
function Flap({ text, delay = 0 }) {
  const target = text.toUpperCase();
  const [shown, setShown] = useState(() => (rig.reducedMotion ? target : target.replace(/\S/g, " ")));
  useEffect(() => {
    if (rig.reducedMotion) return undefined;
    let frame = 0;
    let id;
    const start = setTimeout(() => {
      id = setInterval(() => {
        frame += 1;
        const settled = Math.floor(frame / 1.6);
        setShown(
          target
            .split("")
            .map((ch, i) => (ch === " " || i < settled ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0]))
            .join("")
        );
        if (settled >= target.length) clearInterval(id);
      }, 38);
    }, delay);
    return () => {
      clearTimeout(start);
      clearInterval(id);
    };
  }, [target, delay]);
  return (
    <span className="lx-flap" aria-label={text}>
      {shown.split("").map((ch, i) => (
        <span key={i} aria-hidden="true">{ch === " " ? " " : ch}</span>
      ))}
    </span>
  );
}

const fmt = (d) => d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false });

export default function Departures({ onBoard, toggle }) {
  const [leaving, setLeaving] = useState(false);
  const [ready, setReady] = useState(false);
  const btn = useRef(null);
  const now = useMemo(() => new Date(), []);

  useEffect(() => {
    const t = setTimeout(() => setReady(true), rig.reducedMotion ? 0 : 1500);
    return () => clearTimeout(t);
  }, []);
  useEffect(() => {
    if (ready) btn.current?.focus();
  }, [ready]);

  const go = () => {
    if (leaving) return;
    setLeaving(true);
    setTimeout(onBoard, rig.reducedMotion ? 0 : 450);
  };

  return (
    <section className={`lx-board ${leaving ? "is-leaving" : ""}`} aria-labelledby="lx-board-title">
      <div className="lx-board__panel">
        <header className="lx-board__head">
          <span className="lx-roundel lx-roundel--lg" aria-hidden="true"><b>L</b></span>
          <div>
            <p className="lx-mono lx-dim">Platform 01 · {fmt(now)}</p>
            <h1 id="lx-board-title">Departures</h1>
          </div>
          <div className="lx-board__toggle">{toggle}</div>
        </header>

        <div className="lx-board__table" role="table" aria-label="Stations on the Lohith Line">
          <div className="lx-board__row lx-board__row--head" role="row">
            <span role="columnheader">Time</span>
            <span role="columnheader">Destination</span>
            <span role="columnheader">Line</span>
            <span role="columnheader" className="lx-hide-sm">Calling for</span>
          </div>
          {STATIONS.map((s, i) => (
            <div className="lx-board__row" role="row" key={s.id} style={{ "--c": s.color }}>
              <span role="cell" className="lx-mono">{fmt(new Date(now.getTime() + (i + 1) * 3 * 60000))}</span>
              <span role="cell" className="lx-board__dest"><Flap text={s.full} delay={120 + i * 140} /></span>
              <span role="cell"><i className="lx-chip-code">{s.code}</i></span>
              <span role="cell" className="lx-hide-sm lx-dim">{s.tag}</span>
            </div>
          ))}
        </div>

        <div className="lx-board__foot">
          <div>
            <p className="lx-board__who">Appala Lohith Venkata Guptha</p>
            <p className="lx-dim">Software Engineer · Java · Spring Boot · React · AI</p>
          </div>
          <div className="lx-board__actions">
            <button ref={btn} className="lx-btn lx-btn--board" onClick={go} disabled={!ready}>
              {ready ? "Board the train →" : "Train approaching…"}
            </button>
          </div>
        </div>
      </div>
      <p className="lx-board__hint lx-mono">Scroll or swipe to ride · Enter to alight · Esc to reboard</p>
    </section>
  );
}
