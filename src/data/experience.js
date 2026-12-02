export const EXPERIENCES = [
  {
    id: 1,
    company: "GNCS Private Limited",
    logoPlaceholder: "GNCS",
    role: "Software Engineer",
    duration: "Sep 2026 – Present",
    location: "Vijayawada, India",
    type: "Full-Time",
    liveUrl: "https://appfinancedashboard.com",
    linkLabel: "Live Site",
    technologies: ["React.js", "Node.js", "MongoDB", "JWT", "Argon2", "RBAC", "Playwright", "In-Memory Cache"],
    achievements: [
      "Built and maintained an enterprise financial dashboard using React, Node.js, and MongoDB, synchronizing accounting data across 26 business units.",
      "Engineered an in-memory caching layer that reduced data query latency to <5ms and enabled continued access to cached data during connectivity interruptions.",
      "Implemented secure JWT and Argon2-based authentication with role-based access control (RBAC) to enforce authorization across the application.",
      "Developed forensic audit workflows with Excel export capabilities to support transaction-level analysis and audit tracking.",
      "Automated critical application workflows using Playwright end-to-end testing to improve regression coverage and release reliability."
    ],
    highlightAchievements: [
      { category: "Enterprise Sync", text: "Synchronized accounting data across 26 business units in real time." },
      { category: "Caching (<5ms)", text: "Engineered in-memory caching reducing query latency to <5ms with offline resilience." },
      { category: "Security & Auth", text: "Implemented JWT + Argon2 authentication with granular RBAC." },
      { category: "Audit & E2E QA", text: "Built forensic audit Excel exports and Playwright E2E regression suites." }
    ]
  },
  {
    id: 2,
    company: "B2B Infotech Pvt. Ltd.",
    logoPlaceholder: "B2B",
    role: "Trainee Software Employee",
    duration: "Feb 2026 – Aug 2026",
    location: "Vijayawada, India",
    type: "Full-Time",
    liveUrl: "https://ai1shopping.com",
    linkLabel: "Live Site",
    technologies: ["MERN Stack", "Flutter", "Keycloak SSO", "MongoDB", "PM2", "Razorpay Payout API", "RBAC", "GitLab"],
    achievements: [
      "Maintained a multi-portal B2B marketplace built with MERN and Flutter, resolving production issues across authentication, session management, and application workflows.",
      "Diagnosed and resolved a production OTP authentication race condition and a PM2 clustering session-management issue by implementing a MongoDB-backed store with TTL-based automatic expiry.",
      "Built a role-based authentication module and integrated Keycloak SSO supporting five user roles, while contributing to a three-phase security-hardening roadmap covering authentication, APIs, and infrastructure.",
      "Integrated the Razorpay Payout API for merchant settlements and designed MongoDB schemas for core marketplace entities.",
      "Collaborated in Agile development cycles using Git and GitLab for source control and team-based development."
    ],
    highlightAchievements: [
      { category: "Production Stability", text: "Resolved OTP race condition & PM2 session clustering via MongoDB TTL store." },
      { category: "Keycloak SSO & RBAC", text: "Integrated Keycloak SSO supporting 5 user roles & 3-phase security hardening." },
      { category: "Payments (Razorpay)", text: "Integrated Razorpay Payout API for automated merchant settlements." },
      { category: "Multi-Portal MERN & Flutter", text: "Maintained B2B marketplace portals and core MongoDB entity schemas." }
    ]
  },
  {
    id: 3,
    company: "Blackbucks Pvt. Ltd.",
    logoPlaceholder: "BB",
    role: "AI/ML Intern",
    duration: "May 2025 – Jul 2025",
    location: "Hyderabad, India",
    type: "Internship",
    liveUrl: "https://github.com/lohith895/Fuel-Efficiency-Prediction/blob/main/fuel.ipynb",
    linkLabel: "GitHub Notebook",
    technologies: ["Python", "Linear Regression", "Random Forest", "XGBoost", "Keras DNN", "Data Pipelines"],
    achievements: [
      "Developed a fuel-efficiency prediction system using Linear Regression, Random Forest, XGBoost, and Keras-based Deep Neural Networks, comparing multiple models to evaluate mileage prediction performance.",
      "Built end-to-end data pipelines covering data preprocessing, feature engineering, and statistical evaluation using real-world datasets.",
      "Automated model versioning and report generation across 4+ model variants, improving reproducibility and reducing manual tracking.",
      "Applied supervised learning and regression techniques to develop an end-to-end predictive analytics solution aligned with business requirements."
    ],
    highlightAchievements: [
      { category: "Predictive Modeling", text: "Benchmarked Linear Regression, Random Forest, XGBoost & Keras DNN." },
      { category: "Data Pipelines", text: "Built preprocessing, feature engineering & statistical evaluation pipelines." },
      { category: "MLOps Automation", text: "Automated model versioning & reporting across 4+ model variants." }
    ]
  }
];

export const experience = EXPERIENCES;
export default EXPERIENCES;
