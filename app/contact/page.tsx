"use client";

import Link from "next/link";
import { Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import { profile } from "@/data/content";

export const socialIcons: Record<string, React.ReactNode> = {
  GitHub: (
    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.36 6.84 9.71.5.09.68-.22.68-.49 0-.24-.01-1.05-.01-1.9-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.89 1.57 2.34 1.12 2.91.85.09-.66.35-1.12.63-1.37-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.36 9.36 0 0 1 12 6.84c.85 0 1.71.12 2.5.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.59.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
    </svg>
  ),
  LinkedIn: (
    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
      <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
    </svg>
  ),
  Facebook: (
    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
      <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5H17V5c-.3 0-1.4-.1-2.6-.1-2.6 0-4.4 1.6-4.4 4.5V11H7.3v3H10v8h3.5Z" />
    </svg>
  ),
  Instagram: (
    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current" strokeWidth="2" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" className="fill-current stroke-none" />
    </svg>
  ),
  YouTube: (
    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
      <path d="M21.6 7.2a2.75 2.75 0 0 0-1.94-1.95C17.95 4.8 12 4.8 12 4.8s-5.95 0-7.66.45A2.75 2.75 0 0 0 2.4 7.2 28.8 28.8 0 0 0 2 12a28.8 28.8 0 0 0 .4 4.8 2.75 2.75 0 0 0 1.94 1.95c1.71.45 7.66.45 7.66.45s5.95 0 7.66-.45a2.75 2.75 0 0 0 1.94-1.95A28.8 28.8 0 0 0 22 12a28.8 28.8 0 0 0-.4-4.8ZM10 15.1V8.9l5.2 3.1-5.2 3.1Z" />
    </svg>
  ),
};

export default function ContactPage() {
  return (
    <section className="pt-20 pb-20 sm:pt-24 sm:pb-24 bg-[#ffffff] text-[#0f172a]">
      {/* Hero */}
      <div className="container-page text-center mb-20">
        <h1 className="font-heading text-4xl font-bold text-[#10b981] sm:text-6xl tracking-tight mb-6">
          Let&apos;s start a project together
        </h1>
        <p className="mx-auto max-w-2xl text-base text-[#64748b] leading-relaxed">
          You&apos;re just one click away from improving your Website rankings,
          increasing sales and growing your brand&apos;s market share against
          competitors.
        </p>
      </div>

      {/* Contact Card */}
      <div className="container-page">
        <div className="flex flex-col lg:flex-row gap-12 bg-[#10b981]/5 rounded-3xl shadow-lg overflow-hidden border border-[#10b981]/10">

          {/* Left Column - Contact Info */}
          <div className="lg:w-1/3 bg-[#0f766e] text-[#ffffff] p-8 lg:p-12 relative flex flex-col justify-center">
            <Reveal delay={0.05}>
              <h2 className="font-heading text-2xl font-bold text-white mb-10 text-center">
                Contact
              </h2>

              {/* Contact Details */}
              <div className="space-y-6 mb-10 flex flex-col items-center">
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-4 text-white/90 transition-colors hover:text-[#10b981]"
                >
                  <Mail className="h-5 w-5 shrink-0 text-[#10b981]" />
                  <span>{profile.email}</span>
                </a>
                <a
                  href={profile.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 text-white/90 transition-colors hover:text-[#10b981]"
                >
                  <Phone className="h-5 w-5 shrink-0 text-[#10b981]" />
                  <span>+8801723740704</span>
                </a>
                <div className="flex items-center gap-4 text-white/90">
                  <MapPin className="h-5 w-5 shrink-0 text-[#10b981]" />
                  <span>Uttara, Dhaka, Bangladesh</span>
                </div>
              </div>

              {/* Social Icons Row */}
              <div className="flex flex-wrap justify-center gap-4 mb-10">
                {[
                  { name: "GitHub", url: "https://github.com/aonontojahan", Icon: socialIcons.GitHub },
                  { name: "LinkedIn", url: "https://linkedin.com/in/aonontojahan", Icon: socialIcons.LinkedIn },
                  { name: "Instagram", url: "https://instagram.com/aonontojahan", Icon: socialIcons.Instagram },
                  { name: "Facebook", url: "https://facebook.com/aonontojahan", Icon: socialIcons.Facebook },
                  { name: "YouTube", url: "https://youtube.com/@aonontojahan", Icon: socialIcons.YouTube },
                ].map((s) => (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.name}
                    title={`${s.name} (@aonontojahan)`}
                    className="h-10 w-10 rounded-full bg-[#064e44] flex items-center justify-center text-[#10b981] hover:bg-[#10b981] hover:text-[#0f766e] transition-all duration-300"
                  >
                    {s.Icon}
                  </a>
                ))}
              </div>

              <p className="text-white/80 italic text-center text-lg">
                &ldquo; Let the Results Speak &rdquo;
              </p>
            </Reveal>
          </div>

          {/* Right Column - Contact Form */}
          <div className="lg:w-2/3 bg-white p-8 lg:p-12 flex flex-col">
            <Reveal delay={0.08}>
              <h2 className="font-heading text-2xl font-bold text-[#10b981] mb-8">
                Send Me a Message
              </h2>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const formData = new FormData(e.target as HTMLFormElement);
                  const name = formData.get("name");
                  const email = formData.get("email");
                  const phone = formData.get("phone");
                  const website = formData.get("website");
                  const message = formData.get("message");
                  alert(
                    `Message sent successfully!\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nWebsite: ${website}\nMessage: ${message}`
                  );
                }}
                className="space-y-4"
              >
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-[#e2e8f0] bg-[#f8fafc] text-[#475569] focus:outline-none focus:border-[#10b981] focus:ring-1 focus:ring-[#10b981] transition-all"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-[#e2e8f0] bg-[#f8fafc] text-[#475569] focus:outline-none focus:border-[#10b981] focus:ring-1 focus:ring-[#10b981] transition-all"
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Your Phone"
                  className="w-full px-4 py-3 rounded-lg border border-[#e2e8f0] bg-[#f8fafc] text-[#475569] focus:outline-none focus:border-[#10b981] focus:ring-1 focus:ring-[#10b981] transition-all"
                />
                <input
                  type="url"
                  name="website"
                  placeholder="Your Website"
                  className="w-full px-4 py-3 rounded-lg border border-[#e2e8f0] bg-[#f8fafc] text-[#475569] focus:outline-none focus:border-[#10b981] focus:ring-1 focus:ring-[#10b981] transition-all"
                />
                <textarea
                  name="message"
                  placeholder="Your Message"
                  rows={6}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-[#e2e8f0] bg-[#f8fafc] text-[#475569] focus:outline-none focus:border-[#10b981] focus:ring-1 focus:ring-[#10b981] transition-all"
                />
                <button
                  type="submit"
                  className="w-full px-6 py-3 bg-[#0f766e] text-white font-semibold rounded-lg hover:bg-[#10b981] transition-colors duration-300 flex items-center justify-center gap-2"
                >
                  Send Message <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
