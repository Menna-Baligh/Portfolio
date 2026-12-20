export interface ProfileLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface ProfileContent {
  name: string;
  wordmark: string;
  title: string;
  focus: string;
  location: string;
  heroHeadline: string;
  heroSupportingText: string;
  aboutSummary: string;
  aboutBio: string;
  contactHeadline: string;
  contactSupportingText: string;
  closingHeadline: string;
  closingSupportingText: string;
  email: string;
  phone: string;
  phoneHref: string;
  whatsappUrl: string;
  telegramUrl: string;
  githubUrl: string;
  linkedinUrl: string;
  cv: {
    path: string;
    fileName: string;
  };
  availability: string[];
  workPreferences: string[];
  languages: {
    language: string;
    proficiency: string;
  }[];
}

export const profile: ProfileContent = {
  name: "Menna Baligh Hamdy",
  wordmark: "MENNA BALIGH",
  title: "Backend Developer",
  focus: "Laravel & PHP",
  location: "Mansoura, Egypt",
  heroHeadline: "I build things that work beautifully.",
  heroSupportingText:
    "Backend Developer focused on building reliable systems, scalable APIs, and thoughtful digital experiences.",
  aboutSummary:
    "Backend Developer specializing in Laravel, PHP, and MySQL.",
  aboutBio:
    "I am a Backend Developer with hands-on experience building web applications and RESTful APIs using Laravel, PHP, and MySQL. I enjoy designing reliable backend systems, structuring databases, and turning complex requirements into maintainable solutions.",
  contactHeadline: "Let's start a conversation.",
  contactSupportingText:
    "I'm open to opportunities where I can contribute, learn, and build meaningful software.",
  closingHeadline: "Have a project in mind?",
  closingSupportingText: "Let's build something meaningful.",
  email: "mennabaligh317@gmail.com",
  phone: "01019018138",
  phoneHref: "tel:+201019018138",
  whatsappUrl: "https://wa.me/201019018138",
  telegramUrl: "https://t.me/MennaBaligh",
  githubUrl: "https://github.com/Menna-Baligh",
  linkedinUrl: "https://linkedin.com/in/menna-baligh-29643b348",
  cv: {
    path: "/cv/MennaBaligh.pdf",
    fileName: "MennaBaligh.pdf",
  },
  availability: ["Full-time", "Internship", "Part-time", "Freelance"],
  workPreferences: ["Remote", "On-site", "Hybrid"],
  languages: [
    { language: "Arabic", proficiency: "Native" },
    { language: "English", proficiency: "Intermediate" },
  ],
};
