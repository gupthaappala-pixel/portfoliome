import { PROJECTS } from "../../data/projects";
import { EXPERIENCES } from "../../data/experience";

// Four wall posters per station hall (left → right as you face the wall).
const projectPoster = (p, i) => ({
  kicker: `Works · No.${String(i + 1).padStart(2, "0")}`,
  title: p.title.split(/[—–&]/)[0].trim(),
  body: p.overview || p.shortDescription,
  footer: p.technologies.slice(0, 3).join(" · "),
});

export const POSTERS = {
  origin: [
    { kicker: "Now arriving", title: "Software Engineer", body: "Java, Spring Boot and full-stack systems built to be fast, secure and dependable.", footer: "Vijayawada · India" },
    { kicker: "Line fact", title: "<5ms cached queries", body: "An in-memory caching layer serving 26 business units at GNCS.", footer: "Performance" },
    { kicker: "Line fact", title: "3 production roles", body: "GNCS · B2B Infotech · Blackbucks — shipping real software since 2025.", footer: "Experience" },
    { kicker: "Tip", title: "Click the sign to alight", body: "Or press Enter at any station. Esc gets you back on the train.", footer: "Lohith Line" },
  ],
  stack: [
    { kicker: "Backend", title: "Java & Spring Boot", body: "REST APIs, Spring MVC, Node.js and Express — modular services with RBAC.", footer: "Spring · Node · Express" },
    { kicker: "Security", title: "Auth done right", body: "JWT, Argon2, OAuth2 / SSO and Keycloak with five-role access control.", footer: "JWT · Keycloak · RBAC" },
    { kicker: "Frontend", title: "React & Flutter", body: "Responsive web dashboards and cross-platform mobile apps.", footer: "React · Flutter · CSS" },
    { kicker: "AI & ML", title: "Vision pipelines", body: "YOLOv8, OpenCV and InsightFace, plus XGBoost and Keras models.", footer: "Python · FastAPI" },
  ],
  career: EXPERIENCES.slice(0, 3).map((e) => ({
    kicker: e.duration,
    title: e.company,
    body: `${e.role}. ${e.highlightAchievements?.[0]?.text || ""}`,
    footer: e.technologies.slice(0, 3).join(" · "),
  })).concat([
    { kicker: "Next service", title: "Your team?", body: "Open to software engineering roles — backend, full-stack and platform work.", footer: "Terminus · Contact" },
  ]),
  works: PROJECTS.slice(0, 4).map(projectPoster),
  campus: [
    { kicker: "2022 – 2026", title: "B.Tech CSE (AI)", body: "PSCMRCET, Vijayawada. GPA 7.82 / 10.", footer: "Education" },
    { kicker: "Leadership", title: "President, AIIM Club", body: "Led the Artificial Intelligence Inno Minds club, Oct 2024 – Jan 2026.", footer: "Campus life" },
    { kicker: "Certified", title: "8 certifications", body: "HackerRank Java, React, JavaScript, Node; Udemy MERN & DBMS; AWS & Accenture simulations.", footer: "HackerRank · Udemy · Forage" },
    { kicker: "SSC", title: "GPA 9.85", body: "Nellore Ravindra Bharati School — top academic distinction.", footer: "2019 – 2020" },
  ],
  terminus: [
    { kicker: "End of line", title: "Let's build something", body: "Send a message from the panel and it lands straight in my inbox.", footer: "Contact" },
    { kicker: "Find me", title: "GitHub · lohith895", body: "Code, experiments and side projects.", footer: "github.com/lohith895" },
    { kicker: "Find me", title: "LinkedIn", body: "A. Lohith Venkata Guptha — let's connect.", footer: "linkedin.com" },
    { kicker: "Thank you", title: "for riding", body: "Hope you enjoyed the journey on the Lohith Line.", footer: "Mind the gap" },
  ],
};
