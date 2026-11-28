import Link from "next/link";
import { Github, Linkedin } from "lucide-react";
import { navLinks, profile, socials } from "@/data/content";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-border bg-surface/40">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent"
      />
      <div className="container-page py-12">
        <div className="flex flex-col gap-10 md:flex-row md:justify-between">
          <div className="max-w-sm">
            <Link
              href="/"
              className="font-heading text-xl font-semibold text-fg"
            >
              {profile.name}
              <span className="text-gradient">.</span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {profile.title} based in {profile.location}. Building accessible,
              inclusive, and technologically advanced products.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href="https://github.com/aonontojahan"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-muted transition-colors hover:text-accent"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href="https://linkedin.com/in/aonontojahan"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-muted transition-colors hover:text-accent"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="text-sm text-muted transition-colors hover:text-accent"
              >
                {profile.email}
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            <div>
              <h3 className="font-heading text-sm font-semibold text-fg">
                Pages
              </h3>
              <ul className="mt-4 space-y-2">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted transition-colors hover:text-accent"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-heading text-sm font-semibold text-fg">
                Socials
              </h3>
              <ul className="mt-4 space-y-2">
                {socials.slice(0, 5).map((s) => (
                  <li key={s.platform}>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-muted transition-colors hover:text-accent"
                    >
                      {s.platform}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-heading text-sm font-semibold text-fg">
                Connect
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-muted">
                <li>{profile.location}</li>
                <li>
                  <a
                    href={`mailto:${profile.email}`}
                    className="transition-colors hover:text-accent"
                  >
                    {profile.email}
                  </a>
                </li>
                <li>
                  <a
                    href={profile.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-accent"
                  >
                    {profile.whatsapp}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-xs text-muted sm:flex-row">
          <p>
            © {year} {profile.name}. All rights reserved.
          </p>
          <p>
            Designed &amp; built with Next.js &amp; Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}