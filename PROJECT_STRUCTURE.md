# Developer Portfolio - Complete Project Structure & Setup Guide

This document gives the installation steps, dependencies and full file tree for this portfolio.

The home page (`/`) is **The Lohith Voyage**, a 3D space flight past six planets built with Three.js and React Three Fiber (`src/space/`). The earlier 3D metro ride, **The Lohith Line** (`src/transit/`), runs at `/railway`. The original scrolling page is kept at `/classic` as a fallback for browsers without WebGL.

---

## 1. Installation & Quick Setup

### Step A: Initialize Vite React Project
```bash
npx -y create-vite@latest developer-portfolio --template react
cd developer-portfolio
```

### Step B: Install All Production Dependencies
```bash
npm install @emailjs/browser @react-three/fiber@^8 @tailwindcss/vite @vercel/analytics aos clsx framer-motion react@^18 react-countup react-dom@^18 react-helmet-async react-hot-toast react-icons react-intersection-observer react-router-dom react-scroll react-type-animation tailwindcss three@^0.170
```

### Step C: Install Dev Dependencies
```bash
npm install -D @types/react @types/react-dom @vitejs/plugin-react oxlint vite
```

> `@react-three/fiber` must stay on **v8** because the project uses React 18 (v9 needs React 19).

### Step D: Run
```bash
npm run dev      # http://localhost:5160
npm run build    # production build in dist/
npm run preview  # serves dist/ on http://localhost:5160
npm run lint     # oxlint
```

The port is fixed in `vite.config.js` (`server.port: 5160`, `strictPort: true`). If it says the port is already in use, stop the other dev server first (`lsof -i :5160`).

---

## 2. Dependencies List (`package.json`)

```json
{
  "name": "portfolio",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "lint": "oxlint",
    "preview": "vite preview"
  },
  "allowScripts": {
    "esbuild": true
  },
  "dependencies": {
    "@emailjs/browser": "^4.4.1",
    "@react-three/fiber": "^8.18.0",
    "@tailwindcss/vite": "^4.0.0",
    "@vercel/analytics": "^2.0.1",
    "aos": "^2.3.4",
    "clsx": "^2.1.1",
    "framer-motion": "^12.4.2",
    "react": "^18.3.1",
    "react-countup": "^6.5.3",
    "react-dom": "^18.3.1",
    "react-helmet-async": "^2.0.5",
    "react-hot-toast": "^2.5.0",
    "react-icons": "^5.5.0",
    "react-intersection-observer": "^9.15.1",
    "react-router-dom": "^7.1.5",
    "react-scroll": "^1.9.0",
    "react-type-animation": "^3.2.0",
    "tailwindcss": "^4.0.0",
    "three": "^0.170.0"
  },
  "devDependencies": {
    "@types/react": "^18.3.12",
    "@types/react-dom": "^18.3.1",
    "@vitejs/plugin-react": "^4.3.4",
    "oxlint": "^0.15.0",
    "vite": "^6.1.0"
  }
}
```

---

## 3. Complete Project Directory & File Tree

```
portfolio/
├── .env
├── .gitignore
├── .oxlintrc.json
├── index.html
├── LICENSE
├── PROJECT_STRUCTURE.md
├── README.md
├── emailjs_auto_reply_template.html
├── package.json
├── package-lock.json
├── vercel.json
├── vite.config.js
├── public/
│   ├── icons.svg
│   ├── robots.txt
│   ├── site.webmanifest
│   ├── sitemap.xml
│   ├── logos/
│   ├── images/
│   │   ├── profile.png
│   │   └── about.jpg
│   └── resume/
│       └── Appala_Lohith_Resume.pdf
└── src/
    ├── App.css
    ├── App.jsx
    ├── index.css
    ├── main.jsx
    ├── routes.jsx
    ├── space/                        # 3D space flight — home page "/"
    │   ├── SpaceHome.jsx             # page shell: input, day/night theme, phases, panels
    │   ├── planets.js                # 6 planets: ids, names, colours, sizes, positions
    │   ├── rig.js                    # shared ship/camera state + flight helpers
    │   ├── space.css                 # "sp-" design system, day + night themes
    │   ├── scene/
    │   │   ├── Universe.jsx          # stars, warp, nebulae, sun, asteroids, planets, camera rig
    │   │   └── textures.js           # canvas-drawn planet surfaces, rings, glows and signs
    │   └── ui/
    │       ├── MissionControl.jsx    # launch console + 3-2-1 countdown
    │       ├── Hud.jsx               # top bar, velocity, mission clock, star chart
    │       ├── PlanetPanel.jsx       # slide-in panel per planet
    │       └── sections.jsx          # content of each planet
    ├── transit/                      # 3D metro ride — "/railway"
    │   ├── TransitHome.jsx           # page shell: input, day/night theme, phases, panels
    │   ├── stations.js               # 6 stations: ids, names, colours, positions
    │   ├── rig.js                    # shared train/camera state + travel helpers
    │   ├── transit.css               # "lx-" design system, day + night themes
    │   ├── scene/
    │   │   ├── World.jsx             # tunnel, station halls, entrance doors, camera rig
    │   │   ├── textures.js           # canvas-drawn signs, posters, tiles, dot-matrix
    │   │   └── posters.js            # wall posters built from src/data
    │   └── ui/
    │       ├── Departures.jsx        # split-flap departures board (entrance)
    │       ├── Hud.jsx               # top bar, speed, clock, line map
    │       ├── StationPanel.jsx      # slide-in panel per station
    │       ├── ThemeToggle.jsx       # day / night switch
    │       └── sections.jsx          # content of each station
    ├── assets/
    ├── context/
    │   └── ThemeContext.jsx
    ├── data/
    │   ├── achievements.js
    │   ├── certifications.js
    │   ├── education.js
    │   ├── experience.js
    │   ├── projects.js
    │   ├── skills.js
    │   └── socials.js
    ├── hooks/
    │   ├── useScroll.js
    │   └── useTheme.js
    ├── services/
    │   └── emailService.js
    ├── seo/
    │   ├── HomeSEO.jsx
    │   ├── ProjectSEO.jsx
    │   ├── ResumeSEO.jsx
    │   ├── seoConfig.js
    │   └── index.js
    ├── styles/
    │   ├── animations.css
    │   └── globals.css
    ├── utils/
    │   ├── constants.js
    │   └── helpers.js
    ├── pages/
    │   ├── Home/
    │   │   └── Home.jsx              # fallback page, served at /classic
    │   ├── NotFound/
    │   │   └── NotFound.jsx
    │   ├── ProjectDetails/
    │   │   └── ProjectDetails.jsx
    │   ├── Projects/
    │   │   └── Projects.jsx
    │   └── Resume/
    │       └── Resume.jsx
    └── components/
        ├── about/
        │   ├── About.jsx
        │   ├── AboutContent.jsx
        │   ├── AboutImage.jsx
        │   ├── HighlightCard.jsx
        │   ├── Stats.jsx
        │   ├── aboutData.js
        │   └── index.js
        ├── achievements/
        │   ├── AchievementCard.jsx
        │   ├── Achievements.jsx
        │   ├── achievementData.js
        │   └── index.js
        ├── certifications/
        │   ├── CertificationCard.jsx
        │   ├── Certifications.jsx
        │   ├── certificationData.js
        │   └── index.js
        ├── contact/
        │   ├── Contact.jsx
        │   ├── ContactForm.jsx
        │   └── index.js
        ├── education/
        │   ├── Education.jsx
        │   ├── EducationCard.jsx
        │   ├── EducationTimeline.jsx
        │   ├── educationData.js
        │   └── index.js
        ├── experience/
        │   ├── AchievementCard.jsx
        │   ├── Experience.jsx
        │   ├── ExperienceCard.jsx
        │   ├── TechBadge.jsx
        │   ├── Timeline.jsx
        │   ├── TimelineItem.jsx
        │   ├── experienceData.js
        │   └── index.js
        ├── hero/
        │   ├── FloatingTech.jsx
        │   ├── Hero.jsx
        │   ├── HeroButtons.jsx
        │   ├── HeroContent.jsx
        │   ├── HeroImage.jsx
        │   ├── SocialLinks.jsx
        │   ├── heroData.js
        │   └── index.js
        ├── layout/
        │   ├── Footer/
        │   │   └── Footer.jsx
        │   ├── Layout/
        │   │   └── Layout.jsx
        │   ├── Navbar/
        │   │   ├── DesktopMenu.jsx
        │   │   ├── Logo.jsx
        │   │   ├── MobileMenu.jsx
        │   │   ├── Navbar.css
        │   │   ├── Navbar.jsx
        │   │   ├── ThemeToggle.jsx
        │   │   ├── index.js
        │   │   └── navLinks.js
        │   └── Sidebar/
        │       └── Sidebar.jsx
        ├── projects/
        │   ├── ArchitectureCard.jsx
        │   ├── FeatureList.jsx
        │   ├── FeaturedProject.jsx
        │   ├── GitHubButton.jsx
        │   ├── LiveDemoButton.jsx
        │   ├── ProjectCard.jsx
        │   ├── ProjectFilter.jsx
        │   ├── ProjectGallery.jsx
        │   ├── ProjectModal.jsx
        │   ├── ProjectsSection.jsx
        │   ├── TechStack.jsx
        │   └── index.js
        ├── skills/
        │   ├── CategoryTabs.jsx
        │   ├── LearningCard.jsx
        │   ├── SkillCard.jsx
        │   ├── SkillCategory.jsx
        │   ├── SkillGrid.jsx
        │   ├── Skills.jsx
        │   ├── StrengthCard.jsx
        │   └── index.js
        ├── ui/
        └── common/
            ├── Badge/
            ├── Button/
            ├── Card/
            ├── Container/
            ├── ErrorBoundary/
            ├── IntroSplash/
            │   ├── IntroSplash.jsx
            │   └── index.js
            ├── Loader/
            │   ├── Loader.css
            │   ├── Loader.jsx
            │   └── index.js
            ├── ScrollProgress/
            ├── ScrollToTop/
            │   ├── ScrollToTop.jsx
            │   └── ScrollToTopButton.jsx
            ├── Section/
            ├── SectionTitle/
            ├── SocialLinks/
            │   ├── SocialLinks.css
            │   ├── SocialLinks.jsx
            │   └── index.js
            ├── Subtitle/
            ├── Title/
            └── WhatsAppBot/
                ├── WhatsAppBot.jsx
                └── index.js
```

---

## 4. Key Component Architecture Summary

### The Lohith Voyage (home page `/`)

1. **`App.jsx`**: On `/` it lazy-loads `space/SpaceHome` and on `/railway` it lazy-loads `transit/TransitHome`, both full-screen without the site layout. Every other route uses the original `Layout` and `routes.jsx`.
2. **`SpaceHome.jsx`**: Runs the two phases (mission control → flight). It handles wheel, touch and keyboard input, stores the day/night theme in `localStorage` under `portfolio-theme` (shared with the other pages), syncs the orbited planet to the URL hash (`/#works`), follows hash changes, and redirects to `/classic` when WebGL is unavailable.
3. **`rig.js`**: A plain mutable `ship` object that both the 3D camera (`useFrame`) and the HUD (`requestAnimationFrame`) read every frame, so the flight never triggers React re-renders. `flyTo` turns on hyperspace for long jumps.
4. **`scene/Universe.jsx`**: Builds the starfield, warp streaks, nebulae, sun, asteroid belt (instanced) and six planets with fresnel atmospheres. Each planet's satellites are generated from `src/data`: a skill ring on Stack Major, one station module per job on Career Prime, one satellite per project around The Forge, moons and crystals for degrees and certificates around Academia. Fog, lights and backdrop switch between the `night` and `day` looks.
5. **`scene/textures.js`**: Draws every planet surface (seamless noise), ring, glow and sign on 2D canvases using the site fonts, so no texture files, font CDN or web workers are needed and the strict CSP in `vercel.json` is respected.
6. **`ui/PlanetPanel.jsx` + `ui/sections.jsx`**: The content of each planet, read from `src/data`. It includes expandable project dossiers linking to `/projects/:id` and the EmailJS contact form.
7. **Fonts / colours**: Unbounded (display), Space Grotesk (body), JetBrains Mono (mono). Night space `#04050D`, day sky `#9FB9F0`. Planet colours: cyan, amber, coral, violet, mint and pink.

### The Lohith Line (`/railway`)

The earlier metro ride in `src/transit/` (departures board, tunnel, six stations). It uses the same data files and theme setting.

### Classic site (`/classic`) and other pages

1. **`IntroSplash.jsx`**: Full-screen intro splash banner showing candidate's full name with auto scroll-up curtain transition on site entry.
2. **`Navbar.jsx` & `DesktopMenu.jsx`**: Clean desktop navbar (`Home`, `About`, `Experience`, `Education`, `Projects`, `Contact`) with responsive mobile 3-dash menu drawer.
3. **`WhatsAppBot.jsx`**: Round floating WhatsApp bot widget on the right side of the screen (`right-6 bottom-6`).
4. **`Contact.jsx` & `ContactForm.jsx`**: Contact details card with full name badge, single direct contact list, and EmailJS message form.
