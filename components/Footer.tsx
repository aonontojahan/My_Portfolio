import Link from "next/link";
import { ChevronRight, Download, Mail, MapPin } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import { profile } from "@/data/content";

const quickLinks = [
  { label: "About", href: "/about" },
  { label: "Experience", href: "/about#experience" },
  { label: "Expertise", href: "/expertise" },
  { label: "Services", href: "/services" },
];

const footerSocials = [
  {
    name: "Facebook",
    href: "https://facebook.com/aonontojahan",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5H17V5c-.3 0-1.4-.1-2.6-.1-2.6 0-4.4 1.6-4.4 4.5V11H7.3v3H10v8h3.5Z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://instagram.com/aonontojahan",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="2" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" className="fill-current stroke-none" />
      </svg>
    ),
  },
  {
    name: "X",
    href: "https://x.com/aonontojahan",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M18.244 3H21l-6.52 7.45L22 21h-5.95l-4.66-6.1L6.06 21H3.3l6.97-7.97L2 3h6.1l4.21 5.56L18.244 3Zm-1.04 16.2h1.53L7.02 4.7H5.38l11.824 14.5Z" />
      </svg>
    ),
  },
  {
    name: "Threads",
    href: "https://threads.net/@aonontojahan",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M19 12a7 7 0 1 0-2.6 5.45" />
        <path d="M15.2 12.2c0 2.1-1.3 3.3-3.2 3.3-1.8 0-3-1.1-3-2.7 0-1.6 1.2-2.7 3-2.7 1.3 0 2.5.4 3.2 1.2.4-2.5-.8-4.3-3.2-4.3-1.7 0-3 .7-3.8 1.9" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com/in/aonontojahan",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
      </svg>
    ),
  },
  {
    name: "GitHub",
    href: "https://github.com/aonontojahan",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.36 6.84 9.71.5.09.68-.22.68-.49 0-.24-.01-1.05-.01-1.9-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.89 1.57 2.34 1.12 2.91.85.09-.66.35-1.12.63-1.37-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.36 9.36 0 0 1 12 6.84c.85 0 1.71.12 2.5.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.59.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
      </svg>
    ),
  },
  {
    name: "Pinterest",
    href: "https://pinterest.com/aonontojahan",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M12.2 2C6.8 2 4 5.8 4 9.9c0 2.3 1.2 4.3 3.1 5 .3.1.5 0 .6-.3l.3-1.2c.1-.3 0-.4-.2-.7-.6-.7-.9-1.6-.9-2.8 0-3.5 2.6-6.6 6.7-6.6 3.7 0 5.7 2.3 5.7 5.3 0 4-1.8 7.3-4.4 7.3-1.4 0-2.5-1.2-2.2-2.6.4-1.7 1.2-3.6 1.2-4.8 0-1.1-.6-2-1.8-2-1.5 0-2.6 1.5-2.6 3.5 0 1.3.4 2.1.4 2.1l-1.7 7.1c-.4 1.8-.1 4 0 4.2 0 .1.2.2.3.1.1-.2 1.8-2.3 2.4-4.4l.9-3.4c.5.9 1.8 1.7 3.2 1.7 4.2 0 7.1-3.9 7.1-9C20.2 5.3 16.8 2 12.2 2Z" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: "https://youtube.com/@aonontojahan",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M21.6 7.2a2.75 2.75 0 0 0-1.94-1.95C17.95 4.8 12 4.8 12 4.8s-5.95 0-7.66.45A2.75 2.75 0 0 0 2.4 7.2 28.8 28.8 0 0 0 2 12a28.8 28.8 0 0 0 .4 4.8 2.75 2.75 0 0 0 1.94 1.95c1.71.45 7.66.45 7.66.45s5.95 0 7.66-.45a2.75 2.75 0 0 0 1.94-1.95A28.8 28.8 0 0 0 22 12a28.8 28.8 0 0 0-.4-4.8ZM10 15.1V8.9l5.2 3.1-5.2 3.1Z" />
      </svg>
    ),
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800/80 bg-[#0a1220] text-[#8b9bb4]">
      <div className="container-page py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_0.9fr_1fr_0.9fr]">
          {/* Col 1: Brand + Bio + Socials */}
          <div>
            <Link href="/" className="inline-block">
              <BrandLogo variant="footer" />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#8b9bb4]">
              Full Stack Developer &amp; Software Engineer based in Bangladesh.
              Building digital experiences that inspire.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              {footerSocials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${s.name} (@aonontojahan)`}
                  title={`${s.name} (@aonontojahan)`}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#1f2e47] bg-[#152033] text-[#94a3b8] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#4ef2c8]/50 hover:text-[#4ef2c8]"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h3 className="font-heading text-xs font-bold uppercase tracking-[0.14em] text-white">
              Quick Links
            </h3>
            <span
              aria-hidden="true"
              className="mt-2.5 block h-0.5 w-6 bg-[#4ef2c8]"
            />
            <ul className="mt-5 space-y-3 text-sm">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-1.5 text-[#8b9bb4] transition-colors hover:text-[#4ef2c8]"
                  >
                    <ChevronRight className="h-3.5 w-3.5 text-[#4ef2c8] transition-transform group-hover:translate-x-0.5" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Contact */}
          <div>
            <h3 className="font-heading text-xs font-bold uppercase tracking-[0.14em] text-white">
              Contact
            </h3>
            <span
              aria-hidden="true"
              className="mt-2.5 block h-0.5 w-6 bg-[#4ef2c8]"
            />
            <ul className="mt-5 space-y-3.5 text-sm">
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2.5 text-[#8b9bb4] transition-colors hover:text-[#4ef2c8]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#4ef2c8]" />
                  <span>{profile.email}</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5 text-[#8b9bb4]">
                <MapPin className="h-4 w-4 shrink-0 text-[#4ef2c8]" />
                <span>{profile.location}</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Action */}
          <div>
            <h3 className="font-heading text-xs font-bold uppercase tracking-[0.14em] text-white">
              Action
            </h3>
            <span
              aria-hidden="true"
              className="mt-2.5 block h-0.5 w-6 bg-[#4ef2c8]"
            />
            <div className="mt-5 flex flex-col items-start gap-3">
              <a
                href={profile.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-44 items-center justify-center gap-2 rounded-md bg-[#22c55e] px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#1db354]"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4 fill-current"
                  aria-hidden="true"
                >
                  <path d="M12.04 2C6.51 2 2.02 6.49 2.02 12.02c0 1.77.46 3.49 1.34 5.01L2 22l5.1-1.34a9.97 9.97 0 0 0 4.94 1.3h.01c5.52 0 10.01-4.49 10.01-10.02C22.06 6.49 17.57 2 12.04 2Zm5.84 14.23c-.25.7-1.45 1.34-2 1.42-.52.08-1.18.11-1.91-.12-.44-.14-1-.33-1.72-.64-3.02-1.3-4.99-4.34-5.14-4.54-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.6-.38.8-.38.2 0 .4 0 .57.01.18.01.43-.07.67.51.25.6.85 2.08.92 2.23.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.31.31-.13.62.18.3.78 1.29 1.68 2.09 1.15 1.03 2.13 1.35 2.43 1.5.3.15.48.13.66-.08.18-.2.76-.88.96-1.18.2-.3.4-.25.68-.15.28.1 1.76.83 2.06.98.3.15.5.23.58.35.08.13.08.73-.17 1.43Z" />
                </svg>
                <span>WhatsApp Me</span>
              </a>

              <a
                href={profile.cv}
                download
                className="inline-flex w-44 items-center justify-center gap-2 rounded-md border border-[#4ef2c8]/60 bg-transparent px-4 py-2.5 text-xs font-semibold text-[#4ef2c8] transition hover:bg-[#4ef2c8]/10"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download CV</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom copyright bar */}
      <div className="border-t border-slate-800/80">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-5 text-xs text-[#7c8ca3] sm:flex-row">
          <p>
            © {year}{" "}
            <span className="font-medium text-[#4ef2c8]">{profile.name}</span>.
            All Rights Reserved.
          </p>
          <p>
            Designed &amp; Built by{" "}
            <span className="font-medium text-[#4ef2c8]">{profile.name}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
