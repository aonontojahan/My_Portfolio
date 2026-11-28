import type { Metadata } from "next";
import {
  Github,
  Linkedin,
  Facebook,
  Instagram,
  Youtube,
  ExternalLink,
  Download,
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import ContactLink from "@/components/ContactLink";
import Reveal from "@/components/Reveal";
import { profile, socials } from "@/data/content";
import { iconGradAt } from "@/data/palette";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${profile.name} — ${profile.email}, ${profile.whatsapp}, ${profile.location}.`,
};

const socialIcons: Record<string, typeof Github> = {
  GitHub: Github,
  LinkedIn: Linkedin,
  Facebook: Facebook,
  Instagram: Instagram,
  YouTube: Youtube,
};

export default function ContactPage() {
  return (
    <section className="section">
      <div className="container-page">
        <SectionHeading
          eyebrow="Contact"
          title="Let's work together"
          description="Feel free to reach out for opportunities, collaborations, or just a friendly hello."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <Reveal>
            <ContactLink
              icon="mail"
              label="Email"
              value={profile.email}
              href={`mailto:${profile.email}`}
              index={0}
            />
          </Reveal>
          <Reveal delay={0.08}>
            <ContactLink
              icon="phone"
              label="WhatsApp"
              value={profile.whatsapp}
              href={profile.whatsappLink}
              external
              index={1}
            />
          </Reveal>
          <Reveal delay={0.16}>
            <ContactLink
              icon="map-pin"
              label="Location"
              value={profile.location}
              href="https://maps.google.com/?q=Dhaka,Bangladesh"
              external
              index={2}
            />
          </Reveal>
        </div>

        <Reveal>
          <div className="mt-6">
            <a href={profile.cv} download className="btn-outline">
              <Download className="h-4 w-4" />
              Download CV
            </a>
          </div>
        </Reveal>

        {/* Socials */}
        <div className="mt-16">
          <h3 className="font-heading text-xl font-semibold text-fg">
            Find me online
          </h3>
          <p className="mt-2 text-sm text-muted">
            All handles: <span className="text-accent">@aonontojahan</span>
          </p>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {socials.map((s, i) => {
              const IconCmp = socialIcons[s.platform] ?? ExternalLink;
              return (
                <Reveal key={s.platform} delay={i * 0.05}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="card card-hover flex items-center gap-3"
                  >
                    <span
                      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${iconGradAt(
                        i,
                      )}`}
                    >
                      <IconCmp className="h-5 w-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-medium text-fg">
                        {s.platform}
                      </span>
                      <span className="block truncate text-xs text-muted">
                        {s.handle}
                      </span>
                    </span>
                  </a>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}