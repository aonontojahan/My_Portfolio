"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const primaryLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Expertise", href: "/expertise" },
  { label: "Blogs", href: "/blogs" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-white transition-shadow duration-300 ${
        scrolled ? "border-gray-200 shadow-sm" : "border-gray-100"
      }`}
    >
      <nav className="container-page flex h-[76px] items-center justify-between gap-6">
        {/* Left: Logo */}
        <Link href="/" className="shrink-0 flex items-center gap-2">
          <span className="flex items-end gap-[3px]">
            <span className="flex h-10 w-9 items-center justify-center rounded bg-[#1e293b] font-heading text-lg font-bold text-white">
              A
            </span>
            <span className="flex h-11 w-9 items-center justify-center rounded bg-[#0f172a] font-heading text-lg font-bold text-[#2ee89e]">
              J
            </span>
          </span>
        </Link>

        {/* Center: Nav links */}
        <div className="flex-1 flex justify-center lg:justify-center">
          <ul className="hidden items-center gap-1 lg:flex">
            {primaryLinks.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`px-4 py-2 text-[17px] transition-colors ${
                      active
                        ? "font-semibold text-[#2ee89e]"
                        : "font-medium text-gray-600 hover:text-[#2ee89e]"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Right: Contact button + Mobile menu */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            href="/contact"
            className="hidden rounded-full border-2 border-[#2ee89e] px-7 py-2.5 text-[16px] font-semibold text-[#2ee89e] transition-all hover:bg-[#2ee89e] hover:text-white sm:inline-flex"
          >
            Contact Me
          </Link>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 text-gray-700 lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`overflow-hidden border-gray-100 bg-white transition-all duration-300 lg:hidden ${
          open ? "max-h-[32rem] border-b" : "max-h-0"
        }`}
      >
        <ul className="container-page flex flex-col gap-1 py-4">
          {primaryLinks.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`block rounded-lg px-4 py-2.5 text-lg transition-colors ${
                    active
                      ? "font-semibold text-[#2ee89e]"
                      : "font-medium text-gray-600 hover:text-[#2ee89e]"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
          <li className="mt-2 px-1">
            <Link
              href="/contact"
              className="flex w-full items-center justify-center rounded-full border-2 border-[#2ee89e] px-6 py-2.5 text-base font-semibold text-[#2ee89e]"
            >
              Contact Me
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
