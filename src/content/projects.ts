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
    subtitle: "Clinical Decision Support System",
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
    subtitle:
      "Islamic educational platform and mobile application for people who have recently embraced Islam",
    category: "Islamic Educational Platform",
    type: "Real Client Project",
    featured: true,
    isClientProject: true,
    summary:
      "Islamic Discovery is an Islamic educational platform designed to support people who have recently embraced Islam as they learn about their faith and build a strong foundation in Islamic knowledge. The platform combines a web experience and a mobile application, providing access to essential learning resources and guidance, including the Holy Quran, Quranic meanings, Tafsir, an interactive chatbot, access to scholars, educational lessons, and Islamic caravans. Its goal is to make learning about Islam more accessible, structured, and supportive for people beginning their journey as Muslims.",
    features: [
      "Holy Quran",
      "Quranic meanings",
      "Tafsir",
      "Interactive chatbot",
      "Access to scholars",
      "Educational lessons",
      "Islamic caravans",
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
    stack: ["Laravel 13", "PHP", "MySQL", "RESTful APIs"],
    repoUrl: "https://github.com/Menna-Baligh/HRMS",
  },
  {
    number: "04",
    slug: "collabspace",
    title: "CollabSpace",
    subtitle: "Team collaboration and project management platform",
    category: "Team Collaboration and Project Management",
    type: "Backend-Focused Platform",
    featured: true,
    summary:
      "A backend-focused collaboration platform supporting project organization, Kanban workflows, team communication, meetings, AI-assisted capabilities, and notifications.",
    // Detailed stack and features are marked for repository verification before UI publication.
    needsVerification: true,
    features: [
      "Project and task management",
      "Kanban workflows",
      "Real-time messaging using Laravel Reverb",
      "Jitsi meetings",
      "AI transcription and summarization",
      "Gemini assistant",
      "Notifications and background jobs",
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
    type: "Collaborative Project",
    collaborationNote:
      "Collaborative project developed with Hagar Abdelsattar Elbakry.",
    summary:
      "A library management application supporting book lending and borrowing workflows.",
    repoUrl: "https://github.com/Menna-Baligh/Iqra",
  },
];

export const featuredProjects: ProjectCaseStudy[] = projects.filter(
  (project) => project.featured
);

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return projects.find((project) => project.slug === slug);
}
