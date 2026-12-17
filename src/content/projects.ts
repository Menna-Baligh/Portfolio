export interface ProjectCaseStudy {
  number: string;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  type: string;
  featured?: boolean;
  isClientProject?: boolean;
  summary: string;
  positioning?: string;
  role?: string;
  collaborationNote?: string;
  problem?: string;
  approach?: string[];
  features?: string[];
  architecture?: string;
  stack?: string[];
  repoUrl?: string;
  year?: string;
  needsVerification?: boolean;
}

export const projects: ProjectCaseStudy[] = [
  {
    number: "01",
    slug: "diagnosense",
    title: "DiagnoSense",
    subtitle: "AI-Assisted Clinical Decision Support Platform",
    category: "Clinical Decision Support System",
    type: "Graduation Project",
    featured: true,
    role: "Vice Team Leader & Backend Developer",
    positioning: "Not replace doctors, empower doctors.",
    summary:
      "An AI-assisted clinical decision support platform designed to support healthcare professionals through patient information management and AI-assisted clinical workflows.",
    approach: [
      "Backend development using Laravel 12 and MySQL.",
      "RESTful API development and backend integration.",
      "Coordination between backend, frontend, Flutter, and AI teams.",
    ],
    stack: [
      "Laravel 12",
      "PHP",
      "MySQL",
      "RESTful APIs",
      "Sanctum",
      "Firebase",
      "Scalar",
      "Pest",
      "Azure Blob Storage",
      "Laravel Reverb",
      "Railway",
      "GitHub Actions",
    ],
    repoUrl: "https://github.com/Menna-Baligh/DiagnoSense",
  },
  {
    number: "02",
    slug: "islamic-discovery",
    title: "Islamic Discovery",
    subtitle: "Islamic Educational Platform",
    category: "Islamic Educational Platform",
    type: "Real Client Project",
    featured: true,
    isClientProject: true,
    summary:
      "An Islamic educational platform helping new Muslims explore the Quran, Tafsir, scholars, and structured learning resources.",
    features: [
      "Holy Quran",
      "Quranic meanings",
      "Tafsir",
      "Interactive chatbot",
      "Access to scholars",
      "Educational lessons",
      "Islamic caravans",
    ],
    stack: [
      "Laravel 13",
      "PHP",
      "MySQL",
      "RESTful APIs",
      "Laravel Sanctum",
      "Spatie Laravel Permission",
      "Laravel Reverb",
      "Firebase",
      "Third-Party Integrations",
      "OpenAPI / Swagger",
      "Scalar",
      "cPanel",
    ],
  },
  {
    number: "03",
    slug: "workwise",
    title: "WorkWise",
    subtitle: "Smart HR Management System",
    category: "Smart HR Management System",
    type: "HR Management Platform",
    featured: true,
    summary:
      "A multi-tenant HR management system combining an employee mobile application with an administrative web portal.",
    features: [
      "Employee self-service",
      "Attendance management",
      "Geofenced attendance validation",
      "Leave management",
      "Task workflows",
      "Performance evaluations",
      "Real-time notifications",
      "Background jobs",
      "AI service integration",
    ],
    stack: [
      "Laravel 13",
      "PHP",
      "MySQL",
      "RESTful APIs",
      "JWT Authentication",
      "Spatie Laravel Permission",
      "Laravel Reverb",
      "Firebase",
      "Brevo Integration",
      "Scalar",
      "Pest",
      "Railway",
    ],
    repoUrl: "https://github.com/Menna-Baligh/HRMS",
  },
  {
    number: "04",
    slug: "collabspace",
    title: "CollabSpace",
    subtitle: "Backend-Focused Collaboration Platform",
    category: "Team Collaboration and Project Management",
    type: "Backend-Focused Platform",
    featured: true,
    summary:
      "A backend-focused collaboration platform supporting project organization, Kanban workflows, team communication, meetings, AI-assisted capabilities, and notifications.",
    features: [
      "Project and task management",
      "Kanban workflows",
      "Real-time messaging using Laravel Reverb",
      "Jitsi meetings",
      "AI transcription and summarization",
      "Gemini assistant",
      "Notifications and background jobs",
    ],
    stack: [
      "Laravel 13",
      "PHP",
      "MySQL",
      "RESTful APIs",
      "Laravel Sanctum",
      "Spatie Laravel Permission",
      "Laravel Reverb",
      "Groq API Integration",
      "Gemini API Integration",
      "Brevo Email Integration",
    ],
    repoUrl: "https://github.com/Menna-Baligh/CollabSpace",
  },
  {
    number: "05",
    slug: "supplime",
    title: "SuppliMe",
    subtitle: "Smart Online Supermarket Platform",
    category: "Smart Online Supermarket Platform",
    type: "Web Application",
    summary:
      "A multi-role supermarket platform supporting customers, administrators, and delivery staff through product, order, payment, and delivery workflows.",
    stack: ["Laravel", "PHP", "MySQL", "Filament"],
    repoUrl: "https://github.com/Menna-Baligh/SuppliMe",
  },
  {
    number: "06",
    slug: "mazaaq",
    title: "Mazaaq",
    subtitle: "Restaurant Management Web Application",
    category: "Restaurant Management Web Application",
    type: "Web Application",
    summary:
      "A restaurant management application supporting customer ordering, table reservations, order management, and administrative workflows.",
    stack: ["Laravel 12", "PHP", "MySQL", "Filament", "PayPal API"],
    repoUrl: "https://github.com/Menna-Baligh/Mazaaq",
  },
  {
    number: "07",
    slug: "iqra",
    title: "Iqra",
    subtitle: "Library Management System",
    category: "Library Management System",
    type: "ITI Graduation Project",
    summary:
      "A library management system developed as my ITI graduation project, supporting book lending and borrowing workflows.",
    stack: ["Laravel", "PHP", "MySQL"],
    repoUrl: "https://github.com/Menna-Baligh/Iqra",
  },
];

export const featuredProjects: ProjectCaseStudy[] = projects.filter(
  (project) => project.featured
);

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return projects.find((project) => project.slug === slug);
}
