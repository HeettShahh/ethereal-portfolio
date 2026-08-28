/**
 * Public portfolio content exposed over MCP.
 * Mirrors what the site already renders publicly.
 */

export const profile = {
  name: "Heet Shah",
  headline: "Junior Full Stack Engineer • Data Analytics & Research Intern",
  location: "Birmingham, AL (Remote-friendly)",
  education:
    "University of Alabama at Birmingham (UAB) — Mathematics & Computer Science with a Finance focus",
  focus:
    "Systems thinking across three lenses: CS (the stack), Math (convergence), Finance (risk).",
  links: {
    linkedin: "https://www.linkedin.com/in/heetshahh",
    github: "https://github.com/HeettShahh",
  },
  summary:
    "Full stack engineer and analytics practitioner. Builds production features on React 18 / TypeScript / Node.js, designs domain-driven microservices, and runs end-to-end analytics pipelines (GA4, SQL ETL, Tableau) for global platforms.",
};

export const experience = [
  {
    role: "Junior Full Stack Engineer",
    company: "Y Stem and Chess",
    location: "Remote",
    period: "May 2026 – Present",
    highlights: [
      "Builds and maintains mission-critical features for an online chess education platform serving thousands of active users globally.",
      "Cut median page load 30% (800ms → 560ms) by eliminating N+1 queries with MongoDB aggregation pipelines and content caching.",
      "Designed domain-driven microservices for users, course content, lesson progression, and analytics with hardened REST APIs.",
      "Shipped Socket.io real-time notifications (lesson assignments, peer challenges, achievements) with reconnection and error recovery.",
      "Maintains 90%+ test coverage (Jest, Supertest) and CI/CD via GitHub Actions; reviews code and mentors junior devs.",
      "Contributed 5+ PRs to the open-source tutoring ecosystem; authors API docs, schema references, and ADRs.",
    ],
    stack: [
      "React 18",
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
      "PostgreSQL",
      "Firebase",
      "Socket.io",
      "Docker",
      "AWS EC2",
      "Redis",
    ],
  },
  {
    role: "Data Analytics & Research Intern",
    company: "The International Sibling Society (ISS)",
    location: "Remote",
    period: "May 2026 – Present",
    highlights: [
      "Owns the analytics pipeline for an international platform across 190+ countries and 50,000+ users, tracking 15+ KPIs end to end.",
      "Architected a four-module data collection system with GA4 custom events and SQL ETL consolidating web, mobile, and API logs.",
      "Found East Africa users engage 45% more with key features, driving localized feature and onboarding recommendations.",
      "Built Tableau + Looker Studio dashboards for 20+ stakeholders with daily refresh and anomaly alerts.",
      "Surveyed 2,000+ users (NPS 62) and ran 15+ interviews plus regional focus groups synthesized into product recommendations.",
      "Ensured GDPR / CCPA / PDPA compliance with anonymization, audit logging, and access controls.",
      "Ran A/B tests at 80% statistical power using t-tests and chi-square analysis.",
    ],
    stack: ["GA4", "SQL", "Tableau", "Looker Studio", "Python", "Statistics"],
  },
];

export const projects = [
  {
    name: "Anthem AI — Drone-Based Traffic Monitoring System",
    period: "May 2026",
    kind: "Group project",
    problem: "$500k+ roadside sensors are expensive and stationary.",
    solution:
      "An AI drone fleet ingests video, YOLOv8 detects vehicles at 95%+ accuracy, PostgreSQL stores detections, and a JavaFX dashboard renders live congestion, charts, and CSV reports at <200ms latency.",
    tech: ["Python", "FastAPI", "YOLOv8", "OpenCV", "PostgreSQL", "JavaFX", "Socket.io"],
    repo: "https://github.com/HeettShahh/Best_B4_CS422",
  },
  {
    name: "Portal — Full-Stack Logistics Marketplace",
    period: "In development",
    kind: "Solo project",
    problem: "Two-sided delivery matching is slow and opaque.",
    solution:
      "React 18 + TypeScript SPA (shadcn/ui, Zustand, Google Maps tracking) over a custom Socket.io matching engine with zone broadcasting, an optimistic-locking accept handshake, live status propagation, and encrypted in-app chat on Firebase.",
    tech: ["React 18", "TypeScript", "Zustand", "Socket.io", "Firebase", "Google Maps"],
    repo: null,
  },
  {
    name: "OOP C++ Tensor & Matrix Library",
    period: "Academic",
    kind: "Solo project",
    problem: "Numerical linear algebra without leaning on external libraries.",
    solution:
      "Templated tensor/matrix library with operator overloading, RAII memory management, and unit-tested decomposition routines.",
    tech: ["C++", "Templates", "Linear Algebra"],
    repo: "https://github.com/HeettShahh/OOP-Cpp-Tensor-Matrix-Library",
  },
  {
    name: "Sokoban — Systems Programming",
    period: "Academic",
    kind: "Solo project",
    problem: "Low-level game engine and OS-level resource handling.",
    solution:
      "Systems-programming implementation exercising processes, memory, and I/O primitives in C.",
    tech: ["C", "Systems Programming"],
    repo: "https://github.com/HeettShahh/CS332_system_programming",
  },
];

export const skills = [
  { category: "Frontend", items: [["React 18", 90], ["TypeScript", 88], ["Tailwind CSS", 87], ["Framer Motion", 84]] },
  { category: "Backend", items: [["Node.js", 88], ["Express", 86], ["FastAPI", 84], ["Socket.io", 85]] },
  { category: "Data", items: [["PostgreSQL", 86], ["MongoDB", 85], ["SQL / ETL", 87], ["Redis", 80]] },
  { category: "ML / CV", items: [["Python", 90], ["YOLOv8", 85], ["OpenCV", 82]] },
  { category: "Analytics", items: [["Tableau", 86], ["GA4", 85], ["Looker Studio", 82], ["A/B testing", 84]] },
  { category: "Cloud & DevOps", items: [["Docker", 83], ["AWS EC2", 80], ["GitHub Actions CI/CD", 85]] },
  { category: "Math & Finance", items: [["Applied Mathematics", 88], ["Statistics", 86], ["Quantitative Finance", 80]] },
] as const;

export const sections = [
  "Hero",
  "About",
  "Skills",
  "Experience",
  "Education",
  "Projects",
  "Certificates",
  "Hobbies",
  "Contact",
];

export const themes = [
  "Black Hole",
  "Tech",
  "Stock",
  "Math",
  "Minimalist",
  "Neon",
  "Nature",
];
