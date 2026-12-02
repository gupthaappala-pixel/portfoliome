# 🪐 The Lohith Voyage: A Lohith Venkata Guptha's Portfolio

My developer portfolio is a 3D space flight. You launch from mission control and fly past six planets. Each planet is one part of my story: who I am, my skills, where I've worked, what I've built, where I studied, and how to reach me.

Built with **React**, **Three.js** (through React Three Fiber) and **Vite**. Everything in space — planets, rings, moons, stations, nebulae and signs — is drawn in code, with no image or model files.

## 🌐 Live Demo

👉 https://alohith-portfolio.vercel.app

---

# 🚀 How it works

1. **Mission control.** A launch console lists the flight plan. Press **Launch**, watch the 3-2-1 countdown, and jump to hyperspace. You can also click any planet in the flight plan to launch straight to it.
2. **The flight.** Scroll, swipe or use the arrow keys to fly. The star chart at the bottom shows where you are, and you can click any planet to warp there.
3. **Orbit.** When you reach a planet, press **Enter** or click its sign to go into orbit. A panel opens with that section's content. Press **Esc** to get back to the ship.

| Code | Planet | Section | What orbits it |
|------|--------|---------|----------------|
| P-01 | Origin | About me | Clouds and a moon |
| P-02 | Stack Major | Skills & tooling | A ring with a glowing point for every skill |
| P-03 | Career Prime | Work experience | A space station with one module per job |
| P-04 | The Forge | Projects | One satellite per project |
| P-05 | Academia | Education & certificates | A moon per degree and a crystal per certificate |
| P-06 | Beacon | Contact | Pulsing signal rings |

### Controls

| Action | Keys / gesture |
|--------|----------------|
| Fly forward / back | Scroll, swipe, `↑` `↓`, `W` `S`, `Space`, `PageUp` / `PageDown` (hold `Shift` for bigger steps) |
| Go into orbit | `Enter` or click the planet's sign |
| Back to the ship | `Esc` or **Back to ship** |
| Previous / next planet | `Alt + ←` / `Alt + →` |
| Warp to any planet | Click it on the star chart |

---

# ✨ Features

- **Fully 3D solar system.** Six procedurally textured planets with atmospheres, a gas giant with rings, an asteroid belt, nebulae, a sun, thousands of stars, and hyperspace streaks on long jumps.
- **Built from real data.** The number of satellites, station modules, moons and crystals comes straight from the data files.
- **Day / night mode.** The sun/moon button switches between deep space and a bright, sky-blue daytime look. Your choice is remembered.
- **Typography.** Unbounded, Space Grotesk and JetBrains Mono.
- **Mobile friendly.** Touch to fly, full-screen panels on phones, and a compact mission control.
- **Deep links.** Each planet has its own link, for example `/#works` or `/#terminus`.
- **Accessible.** Keyboard controls work everywhere, and the page respects your system's reduced-motion setting (no warp, instant jumps).
- **Fallback page.** Browsers without WebGL get a standard scrolling page at `/classic`.
- **Also on board.** The earlier 3D metro ride, *The Lohith Line*, still runs at `/railway`.
- **Contact form.** Messages are sent with EmailJS.
- **Fast and safe.** Three.js only loads on the 3D pages, and every texture is drawn locally on canvases, so the page works under a strict Content Security Policy.
- **SEO.** Optimised with React Helmet.

---

# 🛠️ Tech Stack

## Frontend

- React 18
- Vite 6
- Three.js and React Three Fiber
- Tailwind CSS 4
- React Router 7
- Framer Motion (used on the fallback page)
- React Icons

## Services

- EmailJS
- Vercel Analytics

## Deployment

- Vercel

---

# 📂 Project Structure

```text
src/
├── space/                   # 3D space flight (home page "/")
│   ├── SpaceHome.jsx        # page shell: input, theme, phases, panels
│   ├── planets.js           # planet list, colours and positions
│   ├── rig.js               # shared ship/camera state and travel helpers
│   ├── space.css            # design system (day + night themes)
│   ├── scene/
│   │   ├── Universe.jsx     # stars, nebulae, planets, moons, stations, camera rig
│   │   └── textures.js      # planet surfaces, rings and signs drawn on canvases
│   └── ui/
│       ├── MissionControl.jsx # launch console and countdown
│       ├── Hud.jsx          # top bar, velocity, clock, star chart
│       ├── PlanetPanel.jsx  # slide-in panel for each planet
│       └── sections.jsx     # content of each planet
│
├── transit/                 # 3D metro ride ("/railway")
├── data/                    # skills, experience, projects, education, certs, socials
├── components/              # fallback page and shared components
├── pages/                   # project case studies, résumé, etc.
├── services/                # EmailJS
├── context/ hooks/ utils/
├── routes.jsx
├── App.jsx
└── main.jsx
```

All content comes from the files in `src/data/` (plus `heroData` and `aboutData` in `src/components`). Edit those files and the space flight, the railway and the fallback page all update.

---

# 🗺️ Routes

| Route | Page |
|-------|------|
| `/` | The Lohith Voyage (3D space flight) |
| `/#<planet>` | Flies straight to a planet, e.g. `/#works` |
| `/railway` | The Lohith Line (3D metro ride) |
| `/projects/:id` | Project case study |
| `/resume` | Résumé |
| `/classic` | Fallback page for browsers without WebGL |

---

# ⚙️ Installation

Clone the repository

```bash
git clone https://github.com/lohith895/developer-portfolio.git
cd developer-portfolio
```

Install dependencies

```bash
npm install
```

Start the development server (runs on **http://localhost:5160**)

```bash
npm run dev
```

Lint

```bash
npm run lint
```

Build for production

```bash
npm run build
```

Preview the production build (also on port 5160)

```bash
npm run preview
```

> If you see `Port 5160 is already in use`, a dev server is already running. Stop it, or find it with `lsof -i :5160` and kill it, then run the command again.

---

# 🔐 Environment Variables

Create a `.env` file in the project root to make the contact form work:

```env
VITE_EMAILJS_SERVICE_ID=
VITE_EMAILJS_TEMPLATE_ID=
VITE_EMAILJS_PUBLIC_KEY=
```

---

# 👨‍💼 About Me

I'm a **Software Engineer** who builds scalable, secure web applications with Java, Spring Boot, React and Node.js.

### Areas of Interest

- Full Stack Development
- Java & Spring Boot
- MERN Stack
- Flutter
- Artificial Intelligence & Computer Vision
- Cloud Technologies
- System Design

---

# 📬 Contact

- **Email:** lohi.valli@gmail.com
- **LinkedIn:** https://www.linkedin.com/in/a-lohith-venkata-guptha-56532a269/
- **GitHub:** https://github.com/lohith895
- **LeetCode:** https://leetcode.com/u/A_LOHITH_VENKATA_GUPTHA/

You can also ride to **Terminus** on the site and send a message from there.

---

# 🙏 Credits

The idea of a portfolio you walk through as a 3D space was inspired by [ITom's portfolio](https://github.com/ITomPoland/portfolio-itom). The metro concept, visual design and all code here are original.

---

# 📜 License

This project is licensed under the MIT License.

---

# ⭐ Support

If you like this project, consider giving it a ⭐ on GitHub.
