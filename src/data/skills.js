import {
  FaJava, FaPython, FaReact, FaNodeJs, FaAws, FaGitAlt, FaHtml5, FaCss3Alt,
  FaBrain, FaServer, FaShieldAlt, FaCode, FaLinux, FaCheckCircle, FaKey, FaTerminal
} from 'react-icons/fa';
import {
  SiSpringboot, SiFlutter, SiMongodb, SiPostgresql, SiExpress, SiCplusplus,
  SiGitlab, SiPostman, SiFirebase, SiOpencv, SiKeras, SiDart, SiJavascript
} from 'react-icons/si';

export const SKILL_CATEGORIES = [
  "All",
  "Programming Languages",
  "Backend Development",
  "Security & Auth",
  "Frontend & Mobile",
  "Databases",
  "Cloud & Infrastructure",
  "Testing & Tools",
  "AI & ML",
  "Software Engineering"
];

export const SKILLS_LIST = [
  // Programming Languages
  { id: "s-1", name: "Java", category: "Programming Languages", subtitle: "OOP & Enterprise Backend", icon: FaJava, color: "#5382A1" },
  { id: "s-2", name: "Python", category: "Programming Languages", subtitle: "AI, ML & FastAPI", icon: FaPython, color: "#3776AB" },
  { id: "s-3", name: "JavaScript (ES6+)", category: "Programming Languages", subtitle: "Modern Web & Node.js", icon: SiJavascript, color: "#F7DF1E" },
  { id: "s-4", name: "C++", category: "Programming Languages", subtitle: "DSA & Systems", icon: SiCplusplus, color: "#00599C" },
  { id: "s-5", name: "Dart", category: "Programming Languages", subtitle: "Flutter Mobile Apps", icon: SiDart, color: "#0175C2" },

  // Backend Development
  { id: "s-6", name: "Spring Boot", category: "Backend Development", subtitle: "Microservices & REST", icon: SiSpringboot, color: "#6DB33F" },
  { id: "s-7", name: "Spring MVC", category: "Backend Development", subtitle: "Enterprise Web Architecture", icon: FaServer, color: "#6DB33F" },
  { id: "s-8", name: "Node.js", category: "Backend Development", subtitle: "Event-Driven Runtime", icon: FaNodeJs, color: "#339933" },
  { id: "s-9", name: "Express.js", category: "Backend Development", subtitle: "REST API Services", icon: SiExpress, color: "#94A3B8" },
  { id: "s-10", name: "RESTful API Design", category: "Backend Development", subtitle: "Scalable Endpoint Architecture", icon: FaServer, color: "#3B82F6" },

  // Security & Authentication
  { id: "s-11", name: "JWT Authentication", category: "Security & Auth", subtitle: "Stateless Token Security", icon: FaShieldAlt, color: "#EC4899" },
  { id: "s-12", name: "Role-Based Access Control", category: "Security & Auth", subtitle: "Granular RBAC Authorization", icon: FaShieldAlt, color: "#8B5CF6" },
  { id: "s-13", name: "OAuth2 / SSO", category: "Security & Auth", subtitle: "Federated Identity", icon: FaKey, color: "#06B6D4" },
  { id: "s-14", name: "Keycloak", category: "Security & Auth", subtitle: "Multi-Role Identity Provider", icon: FaKey, color: "#38BDF8" },

  // Frontend & Mobile
  { id: "s-15", name: "React.js", category: "Frontend & Mobile", subtitle: "Component UI Library", icon: FaReact, color: "#61DAFB" },
  { id: "s-16", name: "HTML5", category: "Frontend & Mobile", subtitle: "Semantic Web Markup", icon: FaHtml5, color: "#E34F26" },
  { id: "s-17", name: "CSS3", category: "Frontend & Mobile", subtitle: "Modern Responsive Styling", icon: FaCss3Alt, color: "#1572B6" },
  { id: "s-18", name: "Responsive UI Design", category: "Frontend & Mobile", subtitle: "Mobile-First Interfaces", icon: FaReact, color: "#A855F7" },
  { id: "s-19", name: "Flutter", category: "Frontend & Mobile", subtitle: "Cross-Platform Mobile", icon: SiFlutter, color: "#02569B" },

  // Databases
  { id: "s-20", name: "PostgreSQL", category: "Databases", subtitle: "Relational RDBMS", icon: SiPostgresql, color: "#4169E1" },
  { id: "s-21", name: "MongoDB", category: "Databases", subtitle: "NoSQL & TTL Stores", icon: SiMongodb, color: "#47A248" },

  // Cloud & Infrastructure
  { id: "s-22", name: "AWS S3", category: "Cloud & Infrastructure", subtitle: "Cloud Object Storage", icon: FaAws, color: "#FF9900" },
  { id: "s-23", name: "AWS CloudFront", category: "Cloud & Infrastructure", subtitle: "Global Edge CDN", icon: FaAws, color: "#FF9900" },
  { id: "s-24", name: "AWS Security Groups", category: "Cloud & Infrastructure", subtitle: "Network & Firewall Rules", icon: FaShieldAlt, color: "#F59E0B" },
  { id: "s-25", name: "Firebase Admin SDK", category: "Cloud & Infrastructure", subtitle: "Auth & Cloud Messaging", icon: SiFirebase, color: "#FFCA28" },
  { id: "s-26", name: "Linux", category: "Cloud & Infrastructure", subtitle: "Server Administration", icon: FaLinux, color: "#FCC624" },
  { id: "s-27", name: "PM2", category: "Cloud & Infrastructure", subtitle: "Node.js Process Clustering", icon: FaTerminal, color: "#2B037A" },

  // Testing & Development Tools
  { id: "s-28", name: "Playwright", category: "Testing & Tools", subtitle: "End-to-End Test Automation", icon: FaCheckCircle, color: "#2EAD33" },
  { id: "s-29", name: "Postman", category: "Testing & Tools", subtitle: "API Testing & Docs", icon: SiPostman, color: "#FF6C37" },
  { id: "s-30", name: "Git", category: "Testing & Tools", subtitle: "Version Control", icon: FaGitAlt, color: "#F05032" },
  { id: "s-31", name: "GitLab", category: "Testing & Tools", subtitle: "CI/CD & Repositories", icon: SiGitlab, color: "#FC6D26" },
  { id: "s-32", name: "VS Code", category: "Testing & Tools", subtitle: "Development Environment", icon: FaCode, color: "#007ACC" },

  // AI & Machine Learning
  { id: "s-33", name: "YOLOv8", category: "AI & ML", subtitle: "Real-Time Object & Face Detection", icon: FaBrain, color: "#00FFFF" },
  { id: "s-34", name: "OpenCV", category: "AI & ML", subtitle: "Computer Vision & Alignment", icon: SiOpencv, color: "#5C3EE8" },
  { id: "s-35", name: "InsightFace", category: "AI & ML", subtitle: "Deep Face Verification", icon: FaBrain, color: "#EC4899" },
  { id: "s-36", name: "XGBoost", category: "AI & ML", subtitle: "Gradient Boosted Trees", icon: FaBrain, color: "#10B981" },
  { id: "s-37", name: "Keras", category: "AI & ML", subtitle: "Deep Neural Networks", icon: SiKeras, color: "#D00000" },

  // Software Engineering
  { id: "s-38", name: "Object-Oriented Programming", category: "Software Engineering", subtitle: "Clean Modular Design", icon: FaBrain, color: "#8B5CF6" },
  { id: "s-39", name: "Data Structures & Algorithms", category: "Software Engineering", subtitle: "Problem Solving & Complexity", icon: FaCode, color: "#10B981" },
  { id: "s-40", name: "SDLC & Agile Delivery", category: "Software Engineering", subtitle: "Sprints & Code Reviews", icon: FaCheckCircle, color: "#3B82F6" },
  { id: "s-41", name: "Unit Testing & Debugging", category: "Software Engineering", subtitle: "Production Troubleshooting", icon: FaCheckCircle, color: "#EC4899" },
  { id: "s-42", name: "Performance Optimization", category: "Software Engineering", subtitle: "In-Memory Caching (<5ms)", icon: FaServer, color: "#06B6D4" }
];

export const CORE_STRENGTHS = [
  "Object-Oriented Programming (OOP)",
  "Java & Spring Boot Backend Engineering",
  "Full-Stack Web (React, Node.js, MERN)",
  "JWT, Argon2, Keycloak SSO & RBAC",
  "In-Memory Caching & Performance Tuning",
  "Playwright E2E & Unit Testing",
  "Production Debugging & PM2 Clustering",
  "Agile Delivery & Code Reviews"
];

export const CURRENTLY_LEARNING = [
  { name: "Distributed Microservices", description: "Event-driven architecture with Spring Cloud, Kafka & Node.js" },
  { name: "AWS Cloud & Edge Infrastructure", description: "S3, CloudFront, Security Groups & zero-downtime deployments" },
  { name: "End-to-End Test Automation", description: "Playwright regression suites and CI/CD quality gates" },
  { name: "Database & Cache Optimization", description: "In-memory caching (<5ms) and PostgreSQL/MongoDB indexing" }
];

export const SKILLS = SKILLS_LIST;
export const skills = SKILLS_LIST;
export default skills;
