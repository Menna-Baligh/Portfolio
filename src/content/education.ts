export interface EducationEntry {
  degree: string;
  institution: string;
  period: string;
  grade: string;
  highlights: string[];
}

export interface TrainingEntry {
  title: string;
  organization: string;
  details?: string;
}

export const education: EducationEntry[] = [
  {
    degree: "Bachelor's Degree in Computer Science",
    institution:
      "Faculty of Computers and Information Science — Mansoura University",
    period: "October 2022 – July 2026",
    grade: "Excellent",
    highlights: [
      "Ranked among the top students throughout all four years.",
      "Ranked 4th in the final year.",
    ],
  },
];

export const trainings: TrainingEntry[] = [
  {
    title: "Backend Development Training",
    organization: "Serv5 Company",
  },
  {
    title: "Web Development Using PHP",
    organization: "ITI",
    details: "150 Hours",
  },
  {
    title: "Back-End (PHP & Laravel) Diploma",
    organization: "Route IT Training Center",
  },
];
