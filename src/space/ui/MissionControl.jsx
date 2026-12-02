import { useEffect, useRef, useState } from "react";
import { HERO_DATA } from "../../components/hero/heroData";
import { PLANETS } from "../planets";
import { ship } from "../rig";

const pad = (n) => String(n).padStart(2, "0");
const utc = (d) => `${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())} UTC`;

// Launch screen: flight plan + countdown. Picking a planet launches straight to it.
export default function MissionControl({ onLaunch, controls }) {
  const [now, setNow] = useState(() => new Date());
  const [count, setCount] = useState(null); // null → idle; 3,2,1,0 → countdown
  const [leaving, setLeaving] = useState(false);
  const btn = useRef(null);
  const target = useRef(null);

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    btn.current?.focus({ preventScroll: true });
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (count == null) return undefined;
    if (count < 0) {
      setLeaving(true);
      const t = setTimeout(() => onLaunch(target.current), 380);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setCount((c) => c - 1), ship.reducedMotion ? 0 : 650);
    return () => clearTimeout(t);
  }, [count, onLaunch]);

  const launch = (planet = null) => {
    if (count != null) return;
    target.current = planet;
    setCount(ship.reducedMotion ? -1 : 3);
  };

  return (
    <section className={`sp-mc ${leaving ? "is-leaving" : ""}`} aria-labelledby="sp-mc-title">
      <div className={`sp-mc__panel ${count != null ? "is-counting" : ""}`}>
        <header className="sp-mc__head">
          <div>
            <p className="sp-kicker">Mission control · Voyage ALVG-26 · {utc(now)}</p>
            <h1 id="sp-mc-title">{HERO_DATA.name}</h1>
            <p className="sp-mc__sub">Software Engineer — Java · Spring Boot · React · AI</p>
          </div>
          <div className="sp-mc__controls">{controls}</div>
        </header>

        <p className="sp-kicker sp-mc__caption">Flight plan · {PLANETS.length} planets</p>
        <ol className="sp-plan">
          {PLANETS.map((p, i) => (
            <li key={p.id} style={{ "--c": p.color }}>
              <button type="button" onClick={() => launch(p)} disabled={count != null}>
                <span className="sp-plan__dot" aria-hidden="true" />
                <span className="sp-plan__code">{p.code}</span>
                <span className="sp-plan__name">{p.name}</span>
                <span className="sp-plan__tag">{p.tag}</span>
                <span className="sp-plan__eta sp-mono">T+{pad(i * 2 + 1)}:00</span>
              </button>
            </li>
          ))}
        </ol>

        <footer className="sp-mc__foot">
          <p className="sp-mc__status sp-mono">
            <span className="sp-live">● All systems go</span>
            <span>Fuel 100% · Crew 1 · Destination: your next hire</span>
          </p>
          <button ref={btn} type="button" className="sp-launch" onClick={() => launch(null)} disabled={count != null}>
            {count == null ? "Launch →" : "Launching…"}
          </button>
        </footer>

        {count != null && count >= 0 && (
          <div className="sp-count" aria-live="assertive">
            <span key={count}>{count === 0 ? "Liftoff" : count}</span>
          </div>
        )}
      </div>
      <p className="sp-mc__hint sp-mono">Scroll or swipe to fly · Enter to land · Esc to return to the ship</p>
    </section>
  );
}
