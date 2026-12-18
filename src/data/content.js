/**
 * Centralized portfolio content.
 * Edit this file to update profile details, engineering approach stages,
 * capabilities, work experience, and web projects.
 */

export const profile = {
  brand: "Muhammad Fajar",
  name: "Muhammad Fajar Ash Shiddiq",
  shortName: "Muhammad Fajar",
  role: "IT Automation & RPA Engineer",
  status: "Open to automation & full-stack roles",
  location: "Banda Aceh, Indonesia",
  email: "mhddfajar@gmail.com",
  avatar: "./img/profile.jpeg",
  formEndpoint: "https://formspree.io/f/xzbwbpwl",
  heroSummary:
    "I design reliable business process automations, AI-assisted document pipelines, and custom API integrations — backed by hands-on full-stack development experience.",
  bio: "Detail-oriented IT Automation & Full-Stack Developer focused on turning repetitive manual workflows into maintainable, observable systems. With a foundation in Information Systems, I combine RPA platforms (UiPath, Power Automate) with Python scripting, AI document extraction, and web/API engineering (ASP.NET Core, Vue.js, Laravel) to deliver practical end-to-end solutions.",
  socials: [
    {
      label: "GitHub",
      href: "https://github.com/mhddfajarr",
      icon: "github",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/muhammad-fajar-ash-shiddiq/",
      icon: "linkedin",
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/mhddfajar/",
      icon: "instagram",
    },
  ],
};

/**
 * Engineering stages shown in the editorial "How I Deliver Automations" selector.
 */
export const approachStages = [
  {
    id: "trigger",
    index: "01",
    label: "Intake & Scheduling",
    shortLabel: "Trigger",
    tone: "steel",
    focus: "Event & Queue Design",
    summary:
      "Initiates jobs from schedules, email attachments, webhooks, or Orchestrator queues with structured input validation before any downstream action runs.",
    tools: ["UiPath Orchestrator", "Power Automate Cloud", "REST Webhooks"],
  },
  {
    id: "extract",
    index: "02",
    label: "Document Intelligence",
    shortLabel: "AI Extract",
    tone: "accent",
    focus: "OCR & Structured Parsing",
    summary:
      "Reads unstructured PDFs, invoices, and operational files using document intelligence and LLM extraction pipelines with schema checks.",
    tools: ["Google Document AI", "OpenAI API", "Python"],
  },
  {
    id: "automate",
    index: "03",
    label: "Web & Desktop Execution",
    shortLabel: "Automate",
    tone: "sand",
    focus: "Resilient Bot Logic",
    summary:
      "Executes business rules across browser portals, desktop software, and Microsoft 365 apps with retries, timeouts, and structured exception handling.",
    tools: ["UiPath REFramework", "Playwright", "Selenium", "PyWinAuto"],
  },
  {
    id: "integrate",
    index: "04",
    label: "ERP & API Integration",
    shortLabel: "Integrate",
    tone: "steel",
    focus: "System Synchronization",
    summary:
      "Syncs validated payloads directly into SAP, SQL databases, and internal REST APIs with audit logs, authentication, and safe fallback paths.",
    tools: ["SAP Integration", "MSAL", "ASP.NET Core API", "SQL"],
  },
  {
    id: "report",
    index: "05",
    label: "Testing & Handover",
    shortLabel: "Verify",
    tone: "accent",
    focus: "Reliability & UAT",
    summary:
      "Delivers exception reports, execution logs, and clean handoffs verified through structured SIT and UAT cycles so teams can trust the output.",
    tools: ["SIT / UAT", "Power Automate Desktop", "Custom Dashboards"],
  },
];

export const capabilityGroups = [
  {
    code: "01",
    title: "RPA & Orchestration",
    tone: "accent",
    description:
      "Structured bot architecture, exception handling, and unattended job scheduling.",
    skills: [
      "UiPath",
      "REFramework",
      "Orchestrator",
      "Power Automate Desktop",
      "Power Automate Cloud",
    ],
  },
  {
    code: "02",
    title: "Scripting & UI Automation",
    tone: "sand",
    description:
      "Resilient automation across modern web portals, legacy desktop apps, and Office files.",
    skills: [
      "Python",
      "Playwright",
      "Selenium",
      "PyWinAuto",
      "PyWin32",
      "Pandas & NumPy",
    ],
  },
  {
    code: "03",
    title: "AI & System Integration",
    tone: "steel",
    description:
      "Connecting unstructured documents, enterprise ERPs, auth flows, and databases.",
    skills: [
      "Google Document AI",
      "OpenAI API",
      "SAP Integration",
      "MSAL",
      "REST APIs",
      "SQL / MySQL",
    ],
  },
  {
    code: "04",
    title: "Web & Full-Stack",
    tone: "accent",
    description:
      "Building internal portals, APIs, and admin dashboards around automated processes.",
    skills: [
      "ASP.NET Core API",
      "ASP.NET MVC",
      "Vue.js",
      "Laravel",
      "Filament",
      "CodeIgniter",
      "JavaScript",
      "Git & GitLab",
    ],
  },
];

export const education = [
  {
    institution: "AMIKOM University, Yogyakarta",
    period: "Nov 2019 – Aug 2023",
    degree: "Bachelor of Information Systems · GPA 3.6",
    note: "Concentration: E-commerce — design, build, and develop web systems.",
  },
  {
    institution: "AMIKOM Computer Club (AMCC)",
    period: "Organization",
    degree: "Web Development Learning Community",
    note: "Collaborated with peers to build foundational web development skills.",
  },
];

export const experiences = [
  {
    index: "03",
    company: "iForte Solusi Infotek",
    role: "RPA Developer",
    period: "Feb 2025 – Present",
    current: true,
    highlights: [
      "Developed end-to-end automation workflows using UiPath (REFramework and Orchestrator).",
      "Built Python automation solutions with Selenium, Playwright, MSAL, PyWinAuto, and PyWin32 across web, desktop, and Microsoft applications.",
      "Implemented document extraction pipelines using Google Document AI and OpenAI API to reduce manual data entry.",
      "Designed and maintained Power Automate flows (Desktop and Cloud) to streamline recurring operational tasks.",
      "Integrated SAP with web-based applications to automate cross-system data processing.",
      "Participated in SIT (System Integration Testing) and UAT (User Acceptance Testing) to verify workflow stability and accuracy.",
    ],
    tags: ["UiPath", "Python", "Document AI", "Power Automate", "SAP", "SQL"],
  },
  {
    index: "02",
    company: "PT Berca Hardayaperkasa",
    role: "Jr Fullstack Developer",
    period: "Sep 2024 – Feb 2025",
    current: false,
    highlights: [
      "Developed backend APIs and web features using ASP.NET Core API and ASP.NET MVC.",
      "Built interactive, responsive frontend interfaces with Vue.js.",
      "Applied Python with Pandas and NumPy for data processing and exploratory analysis.",
      "Automated business processes using UiPath to improve operational efficiency.",
    ],
    tags: ["ASP.NET Core", "ASP.NET MVC", "Vue.js", "Swagger", "SQL", "UiPath"],
  },
  {
    index: "01",
    company: "PT. Teknologi Indonesia (TLab)",
    role: "Full Stack Engineer Intern",
    period: "May 2024 – Aug 2024",
    current: false,
    highlights: [
      "Developed internal reporting features from Kiwi TCMS using Laravel and Filament.",
      "Collaborated via GitLab for version control, code review, and CI workflows.",
      "Held weekly technical reviews with the team lead to align deliverables with goals.",
      "Managed tasks in Taiga and maintained databases using Azimut.",
    ],
    tags: ["Laravel", "Filament", "GitLab", "Kiwi TCMS", "Taiga", "Azimut"],
  },
];

export const projects = [
  {
    title: "Movie App",
    category: "frontend",
    categoryLabel: "Frontend",
    image: "./img/movie-app.png",
    description:
      "Search movies, inspect synopses, cast, ratings, and embedded trailers in a responsive interface.",
    tags: ["Vue.js", "Tailwind CSS", "TMDB API"],
    demoUrl: "https://mhdd-movie.vercel.app/",
    repoUrl: "https://github.com/mhddfajarr/Movie-App",
  },
  {
    title: "Cek Ongkir Indonesia",
    category: "fullstack",
    categoryLabel: "Full-Stack",
    image: "./img/cek-ongkir.png",
    description:
      "Real-time shipping cost estimator between Indonesian cities with courier options and delivery estimates.",
    tags: ["Laravel", "Livewire", "Bootstrap", "Raja Ongkir API"],
    demoUrl: "https://raja-ongkir-production.up.railway.app/",
    repoUrl: "https://github.com/mhddfajarr/Cek-Ongkir-Indonesia",
  },
  {
    title: "Academic Information System",
    category: "fullstack",
    categoryLabel: "Full-Stack",
    image: "./img/siakad.png",
    description:
      "Web-based school academic management system covering structured administrative workflows.",
    tags: ["Laravel", "PHP", "MySQL", "Gentelella"],
    demoUrl: null,
    repoUrl: "https://github.com/mhddfajarr/Sistem-Informasi-Akademik",
  },
  {
    title: "Filament Admin Panel",
    category: "fullstack",
    categoryLabel: "Full-Stack",
    image: "./img/admin-panel.png",
    description:
      "Multi-tenant admin dashboard featuring CRUD management, import/export, bulk actions, and live charts.",
    tags: ["Laravel", "Filament", "Multi-tenancy"],
    demoUrl: null,
    repoUrl: "https://github.com/mhddfajarr/Filament",
  },
  {
    title: "Carbon Market Website",
    category: "fullstack",
    categoryLabel: "Full-Stack",
    image: "./img/divanusa.png",
    description:
      "Web platform built for carbon emission transactions using Laravel and MySQL.",
    tags: ["Laravel", "HTML/CSS", "MySQL"],
    demoUrl: null,
    repoUrl: null,
  },
];
