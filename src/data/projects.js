export const PROJECT_CATEGORIES = [
  "All",
  "Full Stack",
  "Java",
  "AI & ML",
  "Automation",
  "Automation & AI"
];

export const PROJECTS = [
  {
    id: "gst-portal-enterprise-simulator",
    title: "GST Portal Enterprise Simulator & Compliance Engine",
    category: "Full Stack",
    duration: "2026",
    shortDescription: "Pixel-accurate replica & compliance simulation engine of the Indian GST Portal featuring 11-tab REG-01 registration, GSTR-1/2B/3B filing, IMS, and Rule 88A tax offset solver.",
    fullDescription: "An enterprise-grade, full-stack simulation platform replicating the statutory workflows, data architectures, and user journeys of the Goods and Services Tax Network (GSTN) portal. Engineered for hands-on tax compliance training, it covers end-to-end workflows from 11-tab registration (Part A/B with WebRTC selfie capture, Aadhaar/EVC verification, and REG-06 PDF certificates) to 22,616+ HSN/SAC search, triple electronic ledgers (Cash, Credit, Liability), Invoice Management System (IMS), and automated GSTR-3B Rule 88A tax set-off computation.",
    overview: "Replicates official GSTN statutory workflows end-to-end—including REG-01 registration, GSTR-1/2B/3B returns, IMS reconciliation, and PMT-06 challan payments.",
    problem: "Staging environments for tax compliance training are restricted and risky, while manual GST simulations fail to enforce Rule 88A credit hierarchies and 22,600+ HSN/SAC validations.",
    solution: "Built a React + Java Spring Boot + MongoDB compliance engine with compound-indexed HSN/SAC search (<15ms), a custom Rule 88A tax offset solver, non-destructive deep tab merging, and strict session inactivity watchdogs.",
    featured: true,
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=1000&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop"
    ],
    technologies: ["React.js", "Java 21+", "Spring Boot", "MongoDB", "Tailwind CSS", "WebRTC", "jsPDF", "Spring Mail"],
    features: [
      { title: "11-Tab Registration (GST REG-01)", description: "Part-A PAN/OTP/TRN flow & Part-B 11-tab wizard with WebRTC selfie capture, map jurisdiction, and instant REG-06 PDF generation." },
      { title: "GSTR-1, GSTR-2B, IMS & GSTR-3B", description: "Full outward supply tables (4–15), live Invoice Management System (Accept/Reject/Pending), and Rule 88A tax set-off solver." },
      { title: "22,616+ HSN/SAC Catalog (<15ms)", description: "Compound-indexed MongoDB search across 22,616+ authentic Goods & Services classification records." },
      { title: "Electronic Ledgers & PMT-06", description: "Cash, Credit, and Liability registers with SHA-256 HMAC payment validation and downloadable PMT-06 challans." },
      { title: "Session Inactivity Watchdog", description: "5-minute idle detector with a 2m 30s live countdown modal and automatic session invalidation on reload." }
    ],
    architecture: ["React + Vite + Tailwind UI", "Java Spring Boot REST API", "Rule 88A Set-Off Solver", "MongoDB Compound-Indexed Store"],
    challenges: [
      { title: "22,616 HSN/SAC Master Ingestion", solution: "Normalized excise datasets into MongoDB with compound indexes (code, description, type) for sub-15ms autocomplete." },
      { title: "Statutory Tax Offset Hierarchy (Rule 88A)", solution: "Engineered a Java/Spring set-off solver enforcing IGST-first utilization and CGST/SGST cross-utilization restrictions." },
      { title: "Multi-Tab Non-Destructive Merging", solution: "Built a backend delta-merger (mergeTaxpayerData) with TRN/ARN hydration so incremental tab saves never overwrite prior steps." }
    ],
    github: "https://gitlab.com/info4454/gst_demo_portal.git",
    githubUrl: "https://gitlab.com/info4454/gst_demo_portal.git",
    demo: "https://169.58.11.139/",
    liveUrl: "https://169.58.11.139/"
  },
  {
    id: "stepway-trainings",
    title: "Stepway Trainings",
    category: "Full Stack",
    duration: "2026",
    shortDescription: "Comprehensive EdTech platform bridging classroom accounting and real-world compliance execution with GST/ITR/TRACES sandboxes, automated admissions, and Meta WhatsApp Cloud API CRM.",
    fullDescription: "A comprehensive EdTech platform built to bridge the gap between classroom accounting and real-world compliance execution. Features interactive financial training sandboxes mimicking the GST Portal, Income Tax ITR, and TRACES, an automated role-based student admissions engine with instant credential provisioning and acceptance emails, and a real-time Meta WhatsApp Cloud API CRM with counselor alerts, scheduling reminders, and webhook delivery tracking.",
    overview: "Unifies interactive statutory accounting sandboxes (GST, ITR, TRACES), automated student lifecycle management, and real-time WhatsApp CRM in a single EdTech platform.",
    problem: "Accounting students lack hands-on exposure to live statutory portals, while institutes struggle with manual admission provisioning and delayed counselor follow-ups.",
    solution: "Built a React (Vite) + Java 21 / Spring Boot + Spring Data MongoDB platform with Server-Sent Events (SSE), server-side cron automation, and Meta WhatsApp Cloud API integration.",
    featured: true,
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1000&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=1000&auto=format&fit=crop"
    ],
    technologies: ["React.js", "Vite", "Java 21", "Spring Boot", "Spring Data MongoDB", "SSE", "WhatsApp Cloud API", "Cron Automation"],
    features: [
      { title: "Realistic Financial Sandboxes", description: "Interactive training sandboxes mimicking the GST Portal, Income Tax ITR, and TRACES." },
      { title: "Automated Student Lifecycle", description: "Role-based admissions engine with instant credential provisioning and automated acceptance emails." },
      { title: "Real-Time WhatsApp CRM", description: "Integrated Meta WhatsApp Cloud API for automated counselor alerts, scheduling reminders, and webhook delivery tracking." },
      { title: "SSE & Cron Automation", description: "Server-Sent Events for live updates paired with server-side cron jobs for scheduled reminders." }
    ],
    architecture: ["React (Vite) Frontend", "Java 21 / Spring Boot API", "Spring Data MongoDB", "SSE + Cron + Meta WhatsApp Cloud API"],
    challenges: [
      { title: "Real-Time CRM & Webhook Reliability", solution: "Combined Server-Sent Events (SSE) with Meta WhatsApp Cloud API webhook delivery tracking and server-side cron automation." }
    ],
    github: "https://gitlab.com/gncs-pvt-ltd-group/stepway_trainings.git",
    githubUrl: "https://gitlab.com/gncs-pvt-ltd-group/stepway_trainings.git",
    demo: "https://stepwaytrainings.com",
    liveUrl: "https://stepwaytrainings.com"
  },
  {
    id: "dgp-financial-asset-dashboard",
    title: "DGP Financial & Asset Dashboard",
    category: "Full Stack",
    duration: "2026",
    shortDescription: "Enterprise financial intelligence & asset tracking system for the Andhra Pradesh Police Department connecting 40 district units via Tally Prime TDL/XML bridges, sub-ms RAM caching, and 7-module forensic audit.",
    fullDescription: "Architected and deployed an enterprise financial intelligence and asset tracking system for the Andhra Pradesh Police Department, unifying 40 district units on a centralized portal. Features a bi-directional Node.js/Express to Tally Prime TDL/XML bridge with sub-millisecond RAM caching, a 7-module forensic audit suite with in-browser binary Excel parsing, multi-tenant Argon2id security with 20-minute inactivity timeouts, cadastral fuel/asset GIS tracking across 7 brands, and Playwright multi-browser E2E test suites.",
    overview: "Centralized financial intelligence, Tally Prime TDL/XML synchronization, 7-module forensic audit, and cadastral asset tracking across 40 district units for the Andhra Pradesh Police Department.",
    problem: "40 district accounting units relied on isolated on-premises Tally Prime servers with slow manual reconciliation, zero centralized forensic audit, and fragmented cadastral asset tracking.",
    solution: "Engineered a bi-directional Node.js/Express TDL/XML bridge with sub-millisecond RAM caching, in-browser binary Excel forensic auditing, Argon2id multi-tenant RBAC, and Playwright E2E regression suites.",
    featured: true,
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1000&auto=format&fit=crop"
    ],
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Tally TDL/XML", "Argon2id", "Playwright", "In-Memory Cache"],
    features: [
      { title: "Tally Prime TDL/XML Bridge", description: "Bi-directional Node.js/Express bridge to on-premises Tally Prime servers with sub-millisecond RAM caching across 40 district units." },
      { title: "7-Module Forensic Audit Suite", description: "In-browser binary Excel parsing for automated bank statement reconciliation, purchase scrutiny, and voucher discrepancy detection." },
      { title: "Multi-Tenant Argon2id Security", description: "Strict multi-tenant isolation, 7-admin role quotas, Argon2id hashing, and automated 20-minute inactivity session termination." },
      { title: "Cadastral & Fuel Station Tracking", description: "Captures GPS coordinates, underground tank capacities, and survey boundary records across 7 major fuel brands." },
      { title: "Playwright Multi-Browser E2E", description: "Automated regression suites covering authentication, XML calculation pipelines, and asset management." }
    ],
    architecture: ["React.js Portal", "Node.js / Express API", "Tally Prime TDL/XML Bridge + RAM Cache", "Multi-Tenant MongoDB + Playwright QA"],
    challenges: [
      { title: "On-Premises Tally Prime Sync & Latency", solution: "Built a custom TDL/XML bi-directional bridge backed by a sub-millisecond in-memory RAM caching layer." },
      { title: "Client-Side Forensic Reconciliation", solution: "Implemented in-browser binary Excel parsing across 7 audit modules to detect voucher and bank discrepancies without server bottlenecks." }
    ],
    github: "https://gitlab.com/gncs-pvt-ltd-group/dgp_dashboard.git",
    githubUrl: "https://gitlab.com/gncs-pvt-ltd-group/dgp_dashboard.git",
    demo: "https://appfinancedashboard.com",
    liveUrl: "https://appfinancedashboard.com"
  },
  {
    id: "hospital-management-system",
    title: "Hospital Management System",
    category: "Java",
    duration: "2024 – 2025",
    shortDescription: "Full-stack hospital management platform built with Java & Spring Boot, integrating doctor, nurse, and patient workflows with RBAC and an AI virtual assistant.",
    fullDescription: "A modular full-stack hospital management platform developed with Java and Spring Boot, unifying doctor, nurse, and patient workflows through RESTful APIs. Features role-based access control (RBAC), downloadable medical record reporting, modular appointment/prescription/EMR workflows, and an AI-powered virtual assistant.",
    overview: "Unifying hospital administrative processes, patient electronic medical records (EMR), prescriptions, and doctor scheduling into a secure Java & Spring Boot platform.",
    problem: "Fragmented patient medical files and manual documentation cause administrative bottlenecks, permission risks, and scheduling conflicts.",
    solution: "Built a modular Spring Boot REST API backend with PostgreSQL, role-based access control (RBAC), downloadable medical record reporting, and an AI-powered virtual assistant.",
    featured: true,
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=1000&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1504813184591-01552f359ff5?q=80&w=1000&auto=format&fit=crop"
    ],
    technologies: ["Java", "Spring Boot", "REST APIs", "PostgreSQL", "AI Integration", "RBAC"],
    features: [
      { title: "Multi-Role Healthcare Workflows", description: "Integrated doctor, nurse, and patient workflows through RESTful APIs." },
      { title: "Role-Based Access Control (RBAC)", description: "Granular permissions managing access across healthcare user roles." },
      { title: "Downloadable Medical Records", description: "Secure reporting functionality reducing manual documentation across workflows." },
      { title: "AI-Powered Virtual Assistant", description: "Contextual responses assisting users with system navigation." },
      { title: "Modular EMR Architecture", description: "Structured appointment, prescription, and electronic medical record (EMR) modules." }
    ],
    architecture: ["Java & Spring Boot REST API", "RBAC Security Layer", "PostgreSQL RDBMS", "AI Virtual Assistant"],
    challenges: [
      { title: "Workflow Maintainability & Security", solution: "Structured the backend into modular appointment, prescription, and EMR services with strict RBAC enforcement." }
    ],
    github: "https://github.com/lohith895/hospital-management",
    githubUrl: "https://github.com/lohith895/hospital-management"
  },
  {
    id: "anti-proxy-attendance",
    title: "Anti-Proxy Smart Appearance Monitoring System",
    category: "AI & ML",
    duration: "2025",
    shortDescription: "AI-powered attendance system using YOLOv8 real-time face detection, InsightFace verification, OpenCV alignment, and FastAPI + React.js.",
    fullDescription: "An AI-powered attendance system engineered to prevent proxy attendance using YOLOv8 for real-time face detection and InsightFace for facial verification. Built with a FastAPI backend connecting the React.js frontend, AI inference pipeline, and PostgreSQL database through REST APIs with JWT-based role-based access control.",
    overview: "Automates real-time attendance monitoring through computer vision stream analysis using YOLOv8 face detection and InsightFace verification.",
    problem: "Manual roll-call attendance is slow and vulnerable to proxy signing and identity spoofing.",
    solution: "Built a real-time YOLOv8 + InsightFace inference pipeline with OpenCV preprocessing/alignment, FastAPI REST APIs, PostgreSQL storage, and JWT RBAC.",
    featured: true,
    image: "/images/anti-proxy-banner.jpg",
    images: [
      "/images/anti-proxy-banner.jpg",
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1000&auto=format&fit=crop"
    ],
    technologies: ["Python", "FastAPI", "React.js", "OpenCV", "YOLOv8", "InsightFace", "PostgreSQL", "JWT", "REST APIs"],
    features: [
      { title: "Real-Time Face Detection (YOLOv8)", description: "Accurate real-time face detection preventing proxy attendance." },
      { title: "Face Verification (InsightFace)", description: "High-precision facial embedding verification across live streams." },
      { title: "OpenCV Preprocessing & Alignment", description: "Improves recognition reliability across varying lighting and pose conditions." },
      { title: "JWT Role-Based Access Control", description: "Dedicated access control for administrators, teachers, and students." },
      { title: "Concurrent Real-Time Reporting", description: "FastAPI backend engineered for concurrent requests and instant attendance logs." }
    ],
    architecture: ["React.js Frontend", "FastAPI REST Backend", "YOLOv8 + OpenCV + InsightFace Pipeline", "PostgreSQL Database"],
    challenges: [
      { title: "Lighting & Pose Variations", solution: "Implemented OpenCV image preprocessing and face alignment prior to InsightFace embedding extraction." }
    ],
    github: "https://github.com/lohith895/Attendance-frontend-",
    githubUrl: "https://github.com/lohith895/Attendance-frontend-",
    githubFrontend: "https://github.com/lohith895/Attendance-frontend-",
    demo: "https://attendai.support/",
    liveUrl: "https://attendai.support/"
  },
  {
    id: "gstflow-filing-reminder",
    title: "GSTFlow — Filing Reminder & Follow-Up",
    category: "Automation",
    duration: "2026",
    shortDescription: "Automated GST compliance reminder and client follow-up workflow engine built to eliminate missed filing deadlines and streamline CA/tax-practitioner follow-ups.",
    fullDescription: "GSTFlow is an automated tax-compliance reminder and follow-up system designed for accountants and tax practitioners. It schedules statutory GSTR-1, GSTR-3B, and return-filing reminders, tracks client document submission status, and automates multi-channel follow-ups so deadlines are never missed.",
    overview: "Automates statutory GST filing reminders, client status tracking, and scheduled follow-up workflows.",
    problem: "Tax practitioners managing dozens of GSTINs face manual follow-up overhead and late-fee risks from missed monthly/quarterly filing deadlines.",
    solution: "Built an automated scheduling and follow-up pipeline that tracks filing status per client and triggers timely reminders and escalations.",
    featured: false,
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop"
    ],
    technologies: ["Automation", "Node.js", "REST APIs", "Scheduled Jobs", "Workflow Engine"],
    features: [
      { title: "Automated Deadline Scheduling", description: "Tracks monthly and quarterly GSTR-1 & GSTR-3B statutory due dates." },
      { title: "Client Follow-Up Pipelines", description: "Automates recurring follow-ups for pending invoices and OTP/document confirmations." },
      { title: "Filing Status Dashboard", description: "Real-time visibility into pending, in-progress, and filed client returns." }
    ],
    architecture: ["Scheduler & Cron Engine", "Follow-Up Notification Pipeline", "Client Compliance Tracker"]
  },
  {
    id: "accountants-career-platform",
    title: "AccountantsCareer.com — AI Recruitment Platform",
    category: "Automation & AI",
    duration: "2026",
    shortDescription: "AI- and automation-driven career platform tailored for accountants and finance professionals, streamlining job matching, AI interviews, and candidate discovery.",
    fullDescription: "AccountantsCareer.com is a live Automation & AI-powered career and recruitment platform built specifically for accountants, tax professionals, and finance teams. It combines intelligent domain-specific role matching, automated HR/employer vacancy publishing, and real-time candidate workflows to connect accounting talent with employers faster.",
    overview: "Connects accounting and finance professionals with employers through AI-assisted matching and automated recruitment workflows at www.accountantscareer.com.",
    problem: "Generic job boards lack accounting-domain filtering (GST, Tally, statutory audit, taxation) and rely on slow manual candidate screening.",
    solution: "Engineered a full-stack Next.js + NestJS + MongoDB platform with domain-specific profile structuring, automated HR recruitment triggers, JWT RBAC, and AI-assisted screening.",
    featured: true,
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1000&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1000&auto=format&fit=crop"
    ],
    technologies: ["Next.js", "NestJS", "TypeScript", "MongoDB", "AI Matching", "JWT RBAC", "REST APIs"],
    features: [
      { title: "AI-Assisted Role Matching", description: "Matches accounting candidates to roles based on domain skills like GST, audit, Tally, and taxation." },
      { title: "Automated Employer & HR Workflows", description: "Instant vacancy publishing, candidate shortlisting, notifications, and end-to-end application tracking." },
      { title: "Domain-Specific Finance Profiles", description: "Structured profiles tailored for finance, tax, and chartered accounting careers across India." }
    ],
    architecture: ["Next.js Web Platform", "NestJS REST Backend", "MongoDB Store + JWT RBAC", "AI Matching & Automation Engine"],
    demo: "https://www.accountantscareer.com",
    liveUrl: "https://www.accountantscareer.com"
  }
];

export const projects = PROJECTS;
export default PROJECTS;
