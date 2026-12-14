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
