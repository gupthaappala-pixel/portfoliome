# 🚇 The Lohith Line: A Lohith Venkata Guptha's Portfolio

My developer portfolio is a 3D metro ride. You board a train and ride through a tunnel. Each station is one part of my story: who I am, my skills, where I've worked, what I've built, where I studied, and how to reach me.

Built with **React**, **Three.js** (through React Three Fiber) and **Vite**.

## 🌐 Live Demo

👉 https://alohith-portfolio.vercel.app

---

# 🚀 How it works

1. **Departures board.** A split-flap board lists every stop on the line. Press **Board the train** to start.
2. **The ride.** Scroll, swipe or use the arrow keys to ride the train through the tunnel. The line map at the bottom shows where you are, and you can click any stop to go straight there.
3. **Stations.** When the train pulls in, press **Enter** or click the station sign to get off. A panel opens with that section's content. Press **Esc** to get back on the train.

| Stop | Station | Section |
|------|---------|---------|
| L01 | Origin Central | About me |
| L02 | Stack Junction | Skills & tooling |
| L03 | Career Quay | Work experience |
| L04 | Works Yard | Projects |
| L05 | Campus Square | Education & certificates |
| L06 | Terminus | Contact |

### Controls

| Action | Keys / gesture |
|--------|----------------|
| Ride forward / back | Scroll, swipe, `↑` `↓`, `W` `S`, `Space`, `PageUp` / `PageDown` (hold `Shift` for bigger steps) |
| Get off at a station | `Enter` or click the station sign |
| Get back on the train | `Esc` or **Back on board** |
| Previous / next station | `Alt + ←` / `Alt + →` |
| Jump to any station | Click it on the line map |

---

# ✨ Features

- **Interactive 3D world.** A tunnel, six station halls with posters built from my real data, and a camera that sways with the train's speed.
- **Day / night mode.** The sun/moon button switches between a dusky night tunnel and a bright, sunlit station. Your choice is remembered.
- **Sunset pastel design.** Peach-cream signs, coral highlights and a pastel colour for each station line.
- **Typography.** Bricolage Grotesque, Outfit and Fira Code.
- **Mobile friendly.** Touch to ride, full-screen panels on phones, and a compact departures board.
- **Deep links.** Each station has its own link, for example `/#works` or `/#terminus`.
- **Accessible.** Keyboard controls work everywhere, and the page respects your system's reduced-motion setting.
- **Fallback page.** Browsers without WebGL get a standard scrolling page at `/classic`.
- **Contact form.** Messages are sent with EmailJS.
- **Fast and safe.** Three.js only loads on the home page, and all text in the 3D world is drawn locally, so the page works under a strict Content Security Policy.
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
├── transit/                 # 3D metro experience (home page "/")
│   ├── TransitHome.jsx      # page shell: input, theme, phases, panels
│   ├── stations.js          # station list, colours and positions on the line
│   ├── rig.js               # shared train/camera state and travel helpers
│   ├── transit.css          # design system (day + night themes)
│   ├── scene/
│   │   ├── World.jsx        # tunnel, stations, entrance, camera rig
│   │   ├── textures.js      # signs, posters and tiles drawn on canvases
│   │   └── posters.js       # poster content built from the data files
│   └── ui/
│       ├── Departures.jsx   # split-flap departures board (entrance)
│       ├── Hud.jsx          # top bar, speed, clock, line map
│       ├── StationPanel.jsx # slide-in panel for each station
│       ├── sections.jsx     # content of each station
│       └── ThemeToggle.jsx  # day / night switch
│
├── data/                    # skills, experience, projects, education, certs, socials
├── components/              # fallback page and shared components
├── pages/                   # project case studies, résumé, etc.
├── services/                # EmailJS
├── context/ hooks/ utils/
├── routes.jsx
├── App.jsx
└── main.jsx
```

All content comes from the files in `src/data/` (plus `heroData` and `aboutData` in `src/components`). Edit those files and both the 3D ride and the fallback page update.

---

# 🗺️ Routes

| Route | Page |
|-------|------|
| `/` | The Lohith Line (3D experience) |
| `/#<station>` | Opens a station directly, e.g. `/#works` |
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
