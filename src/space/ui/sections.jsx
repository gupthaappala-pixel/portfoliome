import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { HERO_DATA } from "../../components/hero/heroData";
import { ABOUT_DATA, STATS_DATA, HIGHLIGHTS, STRENGTHS } from "../../components/about/aboutData";
import { SKILLS_LIST, SKILL_CATEGORIES, CORE_STRENGTHS, CURRENTLY_LEARNING } from "../../data/skills";
import { EXPERIENCES } from "../../data/experience";
import { PROJECTS } from "../../data/projects";
import { EDUCATION_DATA } from "../../data/education";
import { CERTIFICATIONS_DATA } from "../../data/certifications";
import { ACHIEVEMENTS_DATA } from "../../data/achievements";
import { SOCIAL_LINKS } from "../../data/socials";
import { PERSONAL_INFO } from "../../utils/constants";
import { sendContactEmail } from "../../services/emailService";

// Everything from src/data (and the hero/about/contact data) appears on one of the six planets.

const Ext = ({ href, children, className = "sp-pill" }) => (
  <a className={className} href={href} target="_blank" rel="noreferrer">{children}</a>
);

const Icon = ({ icon: I }) => (typeof I === "function" || (I && typeof I === "object") ? <I aria-hidden="true" /> : null);

function Socials() {
  return (
    <ul className="sp-socials">
      {SOCIAL_LINKS.map(({ name, url, icon }) => (
        <li key={name}>
          <a href={url} target="_blank" rel="noreferrer" aria-label={name}>
            <Icon icon={icon} /> <span>{name}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

const H = ({ children }) => <h4 className="sp-h">{children}</h4>;

// ───────────────────────── P-01 · Origin (About) ─────────────────────────
function Origin({ onGo }) {
  return (
    <div className="sp-sec">
      <div className="sp-hero">
        <figure className="sp-portrait">
          <img src={PERSONAL_INFO.profileImage || "/images/profile.png"} alt={`Portrait of ${HERO_DATA.name}`} loading="lazy" />
          <figcaption className="sp-mono">Crew ID · ALVG-26</figcaption>
        </figure>
        <div>
          <p className="sp-kicker">{HERO_DATA.greeting}</p>
          <h3 className="sp-display">{HERO_DATA.name}</h3>
          <ul className="sp-tags">
            {HERO_DATA.titles.map((t) => <li key={t}>{t}</li>)}
          </ul>
          <p className="sp-meta">
            <span>Based in {PERSONAL_INFO.location}</span>
            {PERSONAL_INFO.availableForHire && <span className="sp-live">● Open to opportunities</span>}
          </p>
        </div>
      </div>

      <p className="sp-lead">{HERO_DATA.description}</p>

      <p className="sp-kicker">{ABOUT_DATA.badge} · {ABOUT_DATA.heading}</p>
      <p className="sp-lead sp-lead--sm">{ABOUT_DATA.subtitle}</p>
      {ABOUT_DATA.story.map((p, i) => <p key={i}>{p}</p>)}

      <dl className="sp-stats">
        {STATS_DATA.map((s) => (
          <div key={s.label}>
            <dt>{s.label}</dt>
            <dd>{s.prefix}{s.value}{s.suffix}</dd>
          </div>
        ))}
      </dl>

      <H>Mission highlights</H>
      <ul className="sp-cards">
        {HIGHLIGHTS.map((h) => (
          <li key={h.id || h.title}>
            <span className="sp-cards__icon"><Icon icon={h.icon} /></span>
            <b>{h.title}</b>
            <p>{h.description}</p>
          </li>
        ))}
      </ul>

      <H>Core systems</H>
      <ul className="sp-chips sp-chips--icon">
        {STRENGTHS.map((s) => (
          <li key={s.name}><Icon icon={s.icon} /> {s.name}</li>
        ))}
      </ul>

      <H>Flight checklist</H>
      <ul className="sp-checks">
        {ABOUT_DATA.checkmarks.map((c) => <li key={c}>{c}</li>)}
      </ul>

      <div className="sp-cta">
        <p>{ABOUT_DATA.ctaText}</p>
        <div className="sp-row">
          <Ext href={HERO_DATA.resumeUrl} className="sp-btn">Download résumé</Ext>
          <button type="button" className="sp-pill" onClick={() => onGo?.("terminus")}>Send a signal →</button>
        </div>
      </div>
      <Socials />
    </div>
  );
}

// ───────────────────────── P-02 · Stack Major (Skills) ─────────────────────────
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
    <div className="sp-sec">
      <p className="sp-lead">Every glowing moonlet in this planet's ring is a skill — {SKILLS_LIST.length} of them, grouped into {groups.length} orbits.</p>
      <div className="sp-orbits">
        {groups.map(({ cat, items }) => (
          <section key={cat} className="sp-orbit">
            <h4>{cat} <small>{items.length}</small></h4>
            <ul>
              {items.map(({ id, name, subtitle, icon, color }) => (
                <li key={id} style={{ "--k": color }}>
                  <Icon icon={icon} />
                  <span>
                    <b>{name}</b>
                    {subtitle && <small>{subtitle}</small>}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <div className="sp-split">
        <section>
          <H>Core strengths</H>
          <ul className="sp-checks">{CORE_STRENGTHS.map((c) => <li key={c}>{c}</li>)}</ul>
        </section>
        <section>
          <H>Currently learning</H>
          <ul className="sp-list">
            {CURRENTLY_LEARNING.map((c) => (
              <li key={c.name}><b>{c.name}</b><span>{c.description}</span></li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}

// ───────────────────────── P-03 · Career Prime (Experience) ─────────────────────────
function Career() {
  return (
    <div className="sp-sec">
      <p className="sp-lead">{EXPERIENCES.length} missions so far, newest first — each one is a module docked on the station orbiting this planet.</p>
      <ol className="sp-timeline">
        {EXPERIENCES.map((e) => (
          <li key={e.id}>
            <div className="sp-timeline__meta sp-mono">
              <span>{e.duration}</span>
              <span>{e.type} · {e.location}</span>
            </div>
            <h3>{e.role}</h3>
            <p className="sp-timeline__co">{e.company}</p>
            <ul className="sp-bullets">
              {e.achievements.map((a, i) => <li key={i}>{a}</li>)}
            </ul>
            {e.highlightAchievements?.length > 0 && (
              <ul className="sp-mini">
                {e.highlightAchievements.map((h, i) => (
                  <li key={i}><b>{h.category}</b><span>{h.text}</span></li>
                ))}
              </ul>
            )}
            <ul className="sp-chips">{e.technologies.map((t) => <li key={t}>{t}</li>)}</ul>
            {e.liveUrl && <Ext href={e.liveUrl}>{e.linkLabel || "Visit"} ↗</Ext>}
          </li>
        ))}
      </ol>
    </div>
  );
}

// ───────────────────────── P-04 · The Forge (Projects) ─────────────────────────
function Works() {
  const [open, setOpen] = useState(PROJECTS[0]?.id);
  return (
    <div className="sp-sec">
      <p className="sp-lead">{PROJECTS.length} satellites orbit the Forge — one per project. Open one for the problem, the fix, the architecture and the stack.</p>
      <ul className="sp-projects">
        {PROJECTS.map((p, i) => {
          const isOpen = open === p.id;
          const live = p.liveUrl || p.demo;
          const source = p.githubUrl || p.github;
          return (
            <li key={p.id} className={`sp-project ${isOpen ? "is-open" : ""}`}>
              <button type="button" className="sp-project__head" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : p.id)}>
                <span className="sp-project__no sp-mono">SAT-{String(i + 1).padStart(2, "0")}</span>
                <span className="sp-project__title">
                  <b>{p.title}</b>
                  <small>{p.category} · {p.duration}{p.featured ? " · Featured" : ""}</small>
                </span>
                <span className="sp-project__toggle" aria-hidden="true">{isOpen ? "−" : "+"}</span>
              </button>
              {isOpen && (
                <div className="sp-project__body">
                  {p.image && <img src={p.image} alt="" loading="lazy" />}
                  <p className="sp-strong">{p.shortDescription}</p>
                  {p.overview && <p>{p.overview}</p>}
                  {!p.overview && p.fullDescription && <p>{p.fullDescription}</p>}
                  {p.problem && (
                    <div className="sp-ps">
                      <div><h5>Problem</h5><p>{p.problem}</p></div>
                      <div><h5>Solution</h5><p>{p.solution}</p></div>
                    </div>
                  )}
                  {p.architecture?.length > 0 && (
                    <>
                      <h5 className="sp-h5">Architecture</h5>
                      <ol className="sp-arch">
                        {p.architecture.map((layer) => <li key={layer}>{layer}</li>)}
                      </ol>
                    </>
                  )}
                  {p.features?.length > 0 && (
                    <>
                      <h5 className="sp-h5">Features</h5>
                      <ul className="sp-bullets">
                        {p.features.map((f) => (
                          <li key={f.title}><b>{f.title}.</b> {f.description}</li>
                        ))}
                      </ul>
                    </>
                  )}
                  {p.challenges?.length > 0 && (
                    <>
                      <h5 className="sp-h5">Challenges solved</h5>
                      <ul className="sp-mini">
                        {p.challenges.map((c) => (
                          <li key={c.title}><b>{c.title}</b><span>{c.solution}</span></li>
                        ))}
                      </ul>
                    </>
                  )}
                  <ul className="sp-chips">{p.technologies.map((t) => <li key={t}>{t}</li>)}</ul>
                  <div className="sp-row">
                    {live && <Ext href={live}>Live ↗</Ext>}
                    {source && <Ext href={source}>Source ↗</Ext>}
                    {p.githubFrontend && <Ext href={p.githubFrontend}>Frontend source ↗</Ext>}
                    <Link className="sp-pill sp-pill--ghost" to={`/projects/${p.id}`}>Full case study</Link>
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ul>
      <Link className="sp-pill sp-pill--ghost" to="/projects">Browse all projects →</Link>
    </div>
  );
}

// ───────────────────────── P-05 · Academia (Education, certifications, achievements) ─────────────────────────
function Campus() {
  return (
    <div className="sp-sec">
      <H>Education · {EDUCATION_DATA.length} moons</H>
      <ol className="sp-timeline">
        {EDUCATION_DATA.map((e) => (
          <li key={e.id}>
            <div className="sp-timeline__meta sp-mono"><span>{e.period}</span><span>{e.grade}</span></div>
            <h3>{e.degree}</h3>
            <p className="sp-timeline__co">{e.field} · {e.institution}, {e.location}</p>
            <p>{e.description}</p>
            {e.highlights?.length > 0 && (
              <ul className="sp-bullets">{e.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
            )}
          </li>
        ))}
      </ol>

      <H>Certifications · {CERTIFICATIONS_DATA.length} crystals</H>
      <ul className="sp-certs">
        {CERTIFICATIONS_DATA.map(({ id, title, issuer, date, credentialId, credentialUrl, icon, color, skills }) => (
          <li key={id} style={{ "--k": color }}>
            <span className="sp-certs__icon"><Icon icon={icon} /></span>
            <div>
              <b>{title}</b>
              <small>{issuer}{date ? ` · ${date}` : ""}{credentialId ? ` · ID ${credentialId}` : ""}</small>
              {skills?.length > 0 && <ul className="sp-chips sp-chips--sm">{skills.map((s) => <li key={s}>{s}</li>)}</ul>}
            </div>
            {credentialUrl && <Ext href={credentialUrl} className="sp-link">Verify ↗</Ext>}
          </li>
        ))}
      </ul>

      <H>Achievements</H>
      <ul className="sp-list">
        {ACHIEVEMENTS_DATA.map((a) => (
          <li key={a.id}>
            <b><Icon icon={a.icon} /> {a.title}</b>
            <span className="sp-mono">{[a.category, a.period].filter(Boolean).join(" · ")}</span>
            <span>{a.description}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ───────────────────────── P-06 · Beacon (Contact) ─────────────────────────
function Terminus() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState({ state: "idle", msg: "" });
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setStatus({ state: "sending", msg: "Transmitting…" });
    try {
      await sendContactEmail(form);
      setStatus({ state: "ok", msg: "Signal received. I'll get back to you soon." });
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      setStatus({ state: "err", msg: err?.text || err?.message || "Transmission failed. Please try another channel below." });
    }
  };

  const phoneDigits = (PERSONAL_INFO.phone || "").replace(/[^0-9]/g, "");
  const channels = [
    PERSONAL_INFO.email && { label: "Email", value: PERSONAL_INFO.email, href: `mailto:${PERSONAL_INFO.email}` },
    PERSONAL_INFO.phone && { label: "Phone", value: PERSONAL_INFO.phone, href: `tel:${PERSONAL_INFO.phone.replace(/\s/g, "")}` },
    phoneDigits && { label: "WhatsApp", value: "Chat on WhatsApp", href: `https://wa.me/${phoneDigits}`, ext: true },
    PERSONAL_INFO.location && { label: "Location", value: PERSONAL_INFO.location },
  ].filter(Boolean);

  return (
    <div className="sp-sec">
      <p className="sp-lead">The end of the voyage, and the start of a conversation. Hiring, collaborating or just saying hi? Send a signal.</p>

      <ul className="sp-channels">
        {channels.map((c) => (
          <li key={c.label}>
            <small className="sp-mono">{c.label}</small>
            {c.href ? (
              <a href={c.href} {...(c.ext ? { target: "_blank", rel: "noreferrer" } : {})}>{c.value}</a>
            ) : (
              <span>{c.value}</span>
            )}
          </li>
        ))}
      </ul>

      <form className="sp-form" onSubmit={submit}>
        <label>
          <span>Name</span>
          <input required value={form.name} onChange={set("name")} autoComplete="name" />
        </label>
        <label>
          <span>Email</span>
          <input required type="email" value={form.email} onChange={set("email")} autoComplete="email" />
        </label>
        <label className="sp-form__wide">
          <span>Subject</span>
          <input value={form.subject} onChange={set("subject")} placeholder="Portfolio inquiry" />
        </label>
        <label className="sp-form__wide">
          <span>Message</span>
          <textarea required rows={5} value={form.message} onChange={set("message")} />
        </label>
        <div className="sp-form__wide sp-row">
          <button className="sp-btn" disabled={status.state === "sending"}>Transmit message →</button>
          {status.msg && <p className={`sp-status is-${status.state}`} role="status">{status.msg}</p>}
        </div>
      </form>

      <H>Other frequencies</H>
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
