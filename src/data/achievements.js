import { FaCrown, FaBolt, FaShieldAlt, FaHospital, FaRobot } from 'react-icons/fa';

export const ACHIEVEMENTS_DATA = [
  {
    id: "ach-1",
    title: "President – Artificial Intelligence Inno Minds (AIIM) Club",
    description: "Led AI club initiatives, technical activities, events, and member engagement; coordinated student participation and supported execution of club activities.",
    icon: FaCrown,
    color: "text-amber-400",
    category: "Leadership & Position of Responsibility",
    period: "Oct 2024 – Jan 2026",
    featured: true
  },
  {
    id: "ach-2",
    title: "Enterprise Financial Dashboard & <5ms In-Memory Caching",
    description: "Synchronized accounting data across 26 business units at GNCS Private Limited with an in-memory cache reducing query latency to <5ms and Playwright E2E automation.",
    icon: FaBolt,
    color: "text-cyan-400",
    category: "Performance & Enterprise Systems",
    period: "Sep 2026 – Present"
  },
  {
    id: "ach-3",
    title: "Keycloak SSO (5 Roles) & Production Session Resilience",
    description: "Resolved OTP race conditions and PM2 clustering session issues using MongoDB TTL stores, integrated Keycloak SSO & Razorpay Payout API at B2B Infotech.",
    icon: FaShieldAlt,
    color: "text-emerald-400",
    category: "Security & Production Engineering",
    period: "Feb 2026 – Aug 2026"
  },
  {
    id: "ach-4",
    title: "Anti-Proxy Smart Appearance Monitoring System",
    description: "Built a real-time deep learning attendance system with YOLOv8 face detection, InsightFace verification, OpenCV alignment, FastAPI, and PostgreSQL.",
    icon: FaRobot,
    color: "text-blue-400",
    category: "AI & Computer Vision",
    period: "2025"
  },
  {
    id: "ach-5",
    title: "Hospital Management System Architecture",
    description: "Engineered a modular Java & Spring Boot healthcare platform with RBAC security, downloadable medical records, and an AI virtual assistant.",
    icon: FaHospital,
    color: "text-purple-400",
    category: "Java & Spring Boot",
    period: "2024 – 2025"
  }
];

export const achievements = ACHIEVEMENTS_DATA;
export default ACHIEVEMENTS_DATA;
