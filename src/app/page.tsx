import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { SelectedProjects } from "@/components/home/SelectedProjects";
import { Expertise } from "@/components/home/Expertise";
import { OpenSourceHighlight } from "@/components/home/OpenSourceHighlight";
import { AboutPreview } from "@/components/home/AboutPreview";
import { ClosingCTA } from "@/components/home/ClosingCTA";

export const metadata: Metadata = {
  title: {
    absolute: "Menna Baligh | Backend Developer",
  },
  description:
    "Menna Baligh is a Backend Developer focused on Laravel, PHP, reliable backend systems, and scalable RESTful APIs.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Menna Baligh | Backend Developer",
    description:
      "Menna Baligh is a Backend Developer focused on Laravel, PHP, reliable backend systems, and scalable RESTful APIs.",
    type: "website",
  },
};

export default function Home() {
  return (
    <main>
      <Hero />
      <SelectedProjects />
      <Expertise />
      <OpenSourceHighlight />
      <AboutPreview />
      <ClosingCTA />
    </main>
  );
}
