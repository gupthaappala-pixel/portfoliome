import { FaLaptopCode, FaCoffee, FaShieldAlt, FaRobot, FaCheckCircle, FaBrain, FaServer, FaCloud, FaRocket, FaCogs } from 'react-icons/fa';

export const ABOUT_DATA = {
  badge: "Discover My Journey",
  heading: "About Me",
  subtitle: "Engineering production systems that are fast, secure, and built to scale.",
  story: [
    "I am a Software Engineer specializing in Java, Spring Boot, and full-stack application development, with hands-on experience building and maintaining production web applications using Spring Boot, React.js, Node.js, MongoDB, and PostgreSQL.",
    "From engineering <5ms in-memory caching layers for 26 business units at GNCS Private Limited to resolving production OTP race conditions, PM2 clustering session bugs, and integrating Keycloak SSO & Razorpay Payouts at B2B Infotech, I focus on resilient backend architecture, security, and Agile delivery."
  ],
  checkmarks: [
    "Java, Spring Boot & Spring MVC REST APIs",
    "Full-Stack React.js, Node.js & Express.js",
    "JWT, Argon2, Keycloak SSO & RBAC Security",
    "PostgreSQL & MongoDB (TTL & Schema Design)",
    "In-Memory Caching (<5ms) & Playwright E2E",
    "AWS S3, CloudFront, PM2 & Linux"
  ],
  ctaText: "Let's Build Something Great Together",
};

export const HIGHLIGHTS = [
  {
    id: "h-1",
    title: "Java & Spring Boot",
    description: "Developing modular, enterprise-grade backend services, RESTful APIs, and RBAC architectures.",
    icon: FaCoffee,
    color: "text-amber-400"
  },
  {
    id: "h-2",
    title: "Full Stack Development",
    description: "Building production web dashboards and multi-portal apps with React.js, Node.js, MongoDB, and PostgreSQL.",
    icon: FaLaptopCode,
    color: "text-cyan-400"
  },
  {
    id: "h-3",
    title: "Security & Performance",
    description: "Implementing JWT, Argon2, Keycloak SSO, <5ms in-memory caching, and Playwright E2E automation.",
    icon: FaShieldAlt,
    color: "text-emerald-400"
  },
  {
    id: "h-4",
    title: "AI & Computer Vision",
    description: "Building real-time deep learning pipelines with YOLOv8, OpenCV, InsightFace, XGBoost, and Keras.",
    icon: FaRobot,
    color: "text-pink-400"
  }
];

export const STATS_DATA = [
  { label: "Business Units Synced", value: 26, suffix: "" },
  { label: "Cached Query Latency", value: 5, prefix: "<", suffix: "ms" },
  { label: "Verified Certifications", value: 8, suffix: "+" },
  { label: "Production Roles", value: 3, suffix: "+" }
];

export const STRENGTHS = [
  { name: "Problem Solving & DSA", icon: FaBrain },
  { name: "System & API Design", icon: FaCogs },
  { name: "Backend Engineering", icon: FaServer },
  { name: "Performance (<5ms Cache)", icon: FaRocket },
  { name: "AWS & Linux Infra", icon: FaCloud },
  { name: "Agile & Playwright QA", icon: FaCheckCircle }
];

export default ABOUT_DATA;
