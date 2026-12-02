import { FaGithub, FaLinkedin, FaCode, FaWhatsapp } from 'react-icons/fa';
import { SiGmail, SiSpringboot, SiMongodb, SiPostgresql } from 'react-icons/si';
import { FaReact, FaJava, FaAws } from 'react-icons/fa';

export const HERO_DATA = {
  greeting: "Hi, I'm",
  name: "Appala Lohith Venkata Guptha",
  titles: [
    "Software Engineer",
    "Java & Spring Boot Developer",
    "Full-Stack Developer",
    "React & Node.js Engineer",
    "AI & Computer Vision Builder"
  ],
  description:
    "Software Engineer specializing in Java, Spring Boot, React.js, Node.js, MongoDB, and PostgreSQL. Building production web applications with <5ms caching, JWT/Argon2 & Keycloak SSO security, and automated end-to-end reliability.",
  resumeUrl: "/resume/Appala_Lohith_Resume.pdf",
};

export const HERO_SOCIALS = [
  {
    name: "GitHub",
    url: "https://github.com/lohith895",
    icon: FaGithub,
    color: "#ffffff",
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/a-lohith-venkata-guptha-56532a269",
    icon: FaLinkedin,
    color: "#0A66C2",
  },
  {
    name: "WhatsApp",
    url: "https://wa.me/919121946531",
    icon: FaWhatsapp,
    color: "#25D366",
  },
  {
    name: "LeetCode",
    url: "https://leetcode.com/u/A_LOHITH_VENKATA_GUPTHA/",
    icon: FaCode,
    color: "#FFA116",
  },
  {
    name: "Gmail",
    url: "https://mail.google.com/mail/?view=cm&fs=1&to=lohi.valli@gmail.com",
    icon: SiGmail,
    color: "#EA4335",
  },
];

export const FLOATING_TECH_ITEMS = [
  { name: "Java", icon: FaJava, color: "#5382A1", position: "top-1/2 -left-12 -translate-y-1/2" },
  { name: "Spring Boot", icon: SiSpringboot, color: "#6DB33F", position: "-top-5 -right-4" },
  { name: "React", icon: FaReact, color: "#61DAFB", position: "-top-5 -left-4" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1", position: "top-1/2 -right-12 -translate-y-1/2" },
  { name: "MongoDB", icon: SiMongodb, color: "#47A248", position: "-bottom-5 -left-4" },
  { name: "AWS", icon: FaAws, color: "#FF9900", position: "-bottom-5 -right-4" },
];

export default HERO_DATA;
