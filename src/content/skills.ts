export interface CapabilityItem {
  number: string;
  title: string;
  description: string;
}

export const capabilities: CapabilityItem[] = [
  {
    number: "01",
    title: "Backend Development",
    description: "Laravel · PHP 8.3 · Clean Architecture",
  },
  {
    number: "02",
    title: "API Engineering",
    description: "RESTful APIs · Versioning · Response Optimization",
  },
  {
    number: "03",
    title: "Database Design",
    description: "MySQL · Schema Modeling · Query Optimization",
  },
  {
    number: "04",
    title: "System Architecture",
    description: "Multi-tenancy · Services & Modular Design",
  },
  {
    number: "05",
    title: "Authentication & Authorization",
    description: "Sanctum · JWT · RBAC (Spatie)",
  },
  {
    number: "06",
    title: "Real-time Communication",
    description: "Laravel Reverb · WebSockets · Firebase",
  },
  {
    number: "07",
    title: "Testing & API Documentation",
    description: "Pest · Scalar · Swagger · Postman",
  },
  {
    number: "08",
    title: "Third-party Integrations",
    description:
      "Paymob · Stripe · PayPal · Brevo · Vonage · Azure Blob Storage · AI APIs",
  },
  {
    number: "09",
    title: "Deployment & Hosting",
    description: "Railway · cPanel · GitHub Actions",
  },
];

export interface SkillCategory {
  id: string;
  title: string;
  items: string[];
}

export const expertiseAreas: string[] = [
  "Backend Development",
  "API Engineering",
  "Database Design",
  "System Architecture",
  "Authentication & Authorization",
  "Real-time Communication",
  "Testing & API Documentation",
  "Third-party Integrations",
];

export const skillCategories: SkillCategory[] = [
  {
    id: "backend",
    title: "Backend",
    items: [
      "PHP",
      "Laravel",
      "RESTful APIs",
      "OOP",
      "MVC",
      "Queues & Jobs",
      "Laravel Reverb",
    ],
  },
  {
    id: "database",
    title: "Database",
    items: ["MySQL", "Eloquent ORM", "Database Design", "Query Optimization"],
  },
  {
    id: "frontend-basics",
    title: "Frontend Basics",
    items: ["HTML5", "CSS3", "Bootstrap", "JavaScript", "Blade"],
  },
  {
    id: "integrations",
    title: "Third-party Integrations",
    items: [
      "Paymob",
      "Stripe", // Flagged: verify against actual project experience before publishing
      "Firebase / FCM",
      "Azure Blob Storage",
      "Google OAuth",
      "OTP",
      "Email & SMS Services",
    ],
  },
  {
    id: "testing",
    title: "Testing",
    items: ["Pest", "Unit Testing", "Feature Testing"],
  },
  {
    id: "api-docs",
    title: "API Documentation",
    items: ["Postman", "Scribe", "Scalar"],
  },
  {
    id: "devops",
    title: "DevOps & Tools",
    items: [
      "Git",
      "GitHub",
      "VS Code",
      "Railway",
      "cPanel",
      "GitHub Actions",
      "CI/CD", // Flagged: verify against actual project experience before publishing
    ],
  },
];
