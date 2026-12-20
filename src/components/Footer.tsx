import Link from "next/link";
import { profile } from "@/content/profile";

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Open Source", href: "/open-source" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-graphite/80 bg-obsidian">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1.5">
          <Link
            href="/"
            className="font-heading text-xs font-semibold tracking-[0.18em] text-pearl transition-colors hover:text-silver"
          >
            {profile.wordmark}
          </Link>
          <p className="font-mono text-xs text-steel">
            &copy; 2026 {profile.name}
          </p>
        </div>

        <div className="flex flex-col gap-4 sm:items-end">
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs text-muted transition-colors hover:text-pearl"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-wrap items-center gap-6 font-mono text-xs text-steel">
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-silver"
            >
              GitHub
            </a>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-silver"
            >
              LinkedIn
            </a>
            <a
              href={profile.cv.path}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-silver"
            >
              RESUME &#8599;
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
