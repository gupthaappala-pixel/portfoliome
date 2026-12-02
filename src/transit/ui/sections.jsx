import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { HERO_DATA } from "../../components/hero/heroData";
import { ABOUT_DATA, STATS_DATA } from "../../components/about/aboutData";
import { SKILLS_LIST, SKILL_CATEGORIES, CORE_STRENGTHS, CURRENTLY_LEARNING } from "../../data/skills";
import { EXPERIENCES } from "../../data/experience";
import { PROJECTS } from "../../data/projects";
import { EDUCATION_DATA } from "../../data/education";
import { CERTIFICATIONS_DATA } from "../../data/certifications";
import { ACHIEVEMENTS_DATA } from "../../data/achievements";
import { SOCIAL_LINKS } from "../../data/socials";
import { sendContactEmail } from "../../services/emailService";

const Ext = ({ href, children, className = "lx-pill" }) => (
  <a className={className} href={href} target="_blank" rel="noreferrer">{children}</a>
);

function Socials() {
  return (
    <ul className="lx-socials">
      {SOCIAL_LINKS.map(({ name, url, icon: Icon }) => (
        <li key={name}>
          <a href={url} target="_blank" rel="noreferrer" aria-label={name}>
            <Icon aria-hidden="true" /> <span>{name}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

// ───────────────────────── L01 · Origin (About) ─────────────────────────
function Origin() {
  return (
    <div className="lx-sec">
      <div className="lx-origin">
        <figure className="lx-ticket-photo">
          <img src="/images/profile.png" alt="Portrait of Appala Lohith Venkata Guptha" loading="lazy" />
          <figcaption className="lx-mono">Pass holder · No. 0001</figcaption>
        </figure>
        <div>
          <p className="lx-kicker">{HERO_DATA.greeting}</p>
          <h3 className="lx-display">{HERO_DATA.name}</h3>
          <ul className="lx-tags">
            {HERO_DATA.titles.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </div>
      </div>

      <p className="lx-lead">{ABOUT_DATA.subtitle}</p>
      {ABOUT_DATA.story.map((p, i) => <p key={i}>{p}</p>)}

      <dl className="lx-stats">
        {STATS_DATA.map((s) => (
          <div key={s.label}>
            <dt>{s.label}</dt>
            <dd>{s.prefix}{s.value}{s.suffix}</dd>
          </div>
        ))}
      </dl>

      <h4 className="lx-h4">On board with</h4>
      <ul className="lx-checks">
        {ABOUT_DATA.checkmarks.map((c) => <li key={c}>{c}</li>)}
      </ul>

      <div className="lx-row">
        <Ext href={HERO_DATA.resumeUrl} className="lx-btn">Download résumé</Ext>
      </div>
      <Socials />
    </div>
  );
}

// ───────────────────────── L02 · Stack (Skills) ─────────────────────────
function Stack() {
  const groups = useMemo(
    () =>
      SKILL_CATEGORIES.filter((c) => c !== "All").map((cat) => ({
        cat,
        items: SKILLS_LIST.filter((s) => s.category === cat),
      })),
    []
  );
  return (
    <div className="lx-sec">
      <p className="lx-lead">Each branch of the stack is its own line. These are the stops I use every day.</p>
      <div className="lx-lines">
        {groups.map(({ cat, items }) => (
          <section key={cat} className="lx-line">
            <h4>{cat}</h4>
            <ul>
              {items.map(({ id, name, subtitle, icon: Icon, color }) => (
                <li key={id} style={{ "--k": color }} title={subtitle}>
                  <Icon aria-hidden="true" />
                  <span>{name}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <div className="lx-split">
        <section>
          <h4 className="lx-h4">Core strengths</h4>
          <ul className="lx-checks">{CORE_STRENGTHS.map((c) => <li key={c}>{c}</li>)}</ul>
        </section>
        <section>
          <h4 className="lx-h4">Under construction</h4>
          <ul className="lx-works">
            {CURRENTLY_LEARNING.map((c) => (
              <li key={c.name}><b>{c.name}</b><span>{c.description}</span></li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}

// ───────────────────────── L03 · Career (Experience) ─────────────────────────
function Career() {
  return (
    <div className="lx-sec">
      <p className="lx-lead">Three stops so far, newest first.</p>
      <ol className="lx-route">
        {EXPERIENCES.map((e) => (
          <li key={e.id} className="lx-route__stop">
            <div className="lx-route__meta lx-mono">
              <span>{e.duration}</span>
              <span>{e.type} · {e.location}</span>
            </div>
            <h3>{e.role}</h3>
            <p className="lx-route__co">{e.company}</p>
            <ul className="lx-bullets">
              {e.achievements.map((a, i) => <li key={i}>{a}</li>)}
            </ul>
            <ul className="lx-chips">{e.technologies.map((t) => <li key={t}>{t}</li>)}</ul>
            {e.liveUrl && <Ext href={e.liveUrl}>{e.linkLabel || "Visit"} ↗</Ext>}
          </li>
        ))}
      </ol>
    </div>
  );
}

// ───────────────────────── L04 · Works (Projects) ─────────────────────────
function Works() {
  const [open, setOpen] = useState(PROJECTS[0]?.id);
  return (
    <div className="lx-sec">
      <p className="lx-lead">Every project is a ticket. Open one to see the problem, the fix and the stack.</p>
      <ul className="lx-tickets">
        {PROJECTS.map((p, i) => {
          const isOpen = open === p.id;
          return (
            <li key={p.id} className={`lx-ticket ${isOpen ? "is-open" : ""}`}>
              <button className="lx-ticket__stub" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : p.id)}>
                <span className="lx-ticket__no lx-mono">No.{String(i + 1).padStart(2, "0")}</span>
                <span className="lx-ticket__title">
                  <b>{p.title}</b>
                  <small>{p.category} · {p.duration}</small>
                </span>
                <span className="lx-ticket__toggle" aria-hidden="true">{isOpen ? "−" : "+"}</span>
              </button>
              {isOpen && (
                <div className="lx-ticket__body">
                  {p.image && <img src={p.image} alt="" loading="lazy" />}
                  <p>{p.shortDescription}</p>
                  {p.problem && (
                    <div className="lx-ps">
                      <div><h5>Problem</h5><p>{p.problem}</p></div>
                      <div><h5>Solution</h5><p>{p.solution}</p></div>
                    </div>
                  )}
                  {p.features?.length > 0 && (
                    <ul className="lx-bullets">
                      {p.features.slice(0, 4).map((f) => (
                        <li key={f.title}><b>{f.title}.</b> {f.description}</li>
                      ))}
                    </ul>
                  )}
                  <ul className="lx-chips">{p.technologies.map((t) => <li key={t}>{t}</li>)}</ul>
                  <div className="lx-row">
                    {p.liveUrl && <Ext href={p.liveUrl}>Live ↗</Ext>}
                    {p.githubUrl && <Ext href={p.githubUrl}>Source ↗</Ext>}
                    <Link className="lx-pill lx-pill--ghost" to={`/projects/${p.id}`}>Full case study</Link>
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

// ───────────────────────── L05 · Campus (Education & certs) ─────────────────────────
function Campus() {
  return (
    <div className="lx-sec">
      <h4 className="lx-h4">Education</h4>
      <ol className="lx-route">
        {EDUCATION_DATA.map((e) => (
          <li key={e.id} className="lx-route__stop">
            <div className="lx-route__meta lx-mono"><span>{e.period}</span><span>{e.grade}</span></div>
            <h3>{e.degree}</h3>
            <p className="lx-route__co">{e.field} · {e.institution}, {e.location}</p>
            <p>{e.description}</p>
          </li>
        ))}
      </ol>

      <h4 className="lx-h4">Certifications</h4>
      <ul className="lx-certs">
        {CERTIFICATIONS_DATA.map(({ id, title, issuer, credentialUrl, icon: Icon, color }) => (
          <li key={id} style={{ "--k": color }}>
            <Icon aria-hidden="true" />
            <div>
              <b>{title}</b>
              <small>{issuer}</small>
            </div>
            {credentialUrl && <Ext href={credentialUrl} className="lx-link">Verify ↗</Ext>}
          </li>
        ))}
      </ul>

      <h4 className="lx-h4">Highlights</h4>
      <ul className="lx-works">
        {ACHIEVEMENTS_DATA.map((a) => (
          <li key={a.id}><b>{a.title}</b><span>{a.period} — {a.description}</span></li>
        ))}
      </ul>
    </div>
  );
}

// ───────────────────────── L06 · Terminus (Contact) ─────────────────────────
function Terminus() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState({ state: "idle", msg: "" });
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setStatus({ state: "sending", msg: "Sending…" });
    try {
      await sendContactEmail(form);
      setStatus({ state: "ok", msg: "Message delivered. I'll get back to you soon." });
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      setStatus({ state: "err", msg: err?.text || err?.message || "Something went wrong. Please try another channel below." });
    }
  };

  return (
    <div className="lx-sec">
      <p className="lx-lead">End of the line, but the start of a conversation. Hiring, collaborating or just saying hi? Send a message.</p>
      <form className="lx-form" onSubmit={submit}>
        <label>
          <span>Name</span>
          <input required value={form.name} onChange={set("name")} autoComplete="name" />
        </label>
        <label>
          <span>Email</span>
          <input required type="email" value={form.email} onChange={set("email")} autoComplete="email" />
        </label>
        <label className="lx-form__wide">
          <span>Subject</span>
          <input value={form.subject} onChange={set("subject")} placeholder="Portfolio inquiry" />
        </label>
        <label className="lx-form__wide">
          <span>Message</span>
          <textarea required rows={5} value={form.message} onChange={set("message")} />
        </label>
        <div className="lx-form__wide lx-row">
          <button className="lx-btn" disabled={status.state === "sending"}>Send message →</button>
          {status.msg && <p className={`lx-status is-${status.state}`} role="status">{status.msg}</p>}
        </div>
      </form>
      <h4 className="lx-h4">Other lines</h4>
      <Socials />
    </div>
  );
}

export const SECTIONS = {
  origin: Origin,
  stack: Stack,
  career: Career,
  works: Works,
  campus: Campus,
  terminus: Terminus,
};
