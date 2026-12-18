"use client";

import Link from "next/link";
import { Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import { profile } from "@/data/content";

export default function ContactPage() {
  return (
    <section className="pt-20 pb-20 sm:pt-24 sm:pb-24 bg-[#ffffff] text-[#0f172a]">
      {/* Hero */}
      <div className="container-page text-center mb-20">
        <h1 className="font-heading text-4xl font-bold text-[#10b981] sm:text-6xl tracking-tight mb-6">
          Let&apos;s start a project together
        </h1>
        <p className="mx-auto max-w-2xl text-base text-[#64748b] leading-relaxed">
          Have a web application to build, an API to strengthen, or a release
          that needs serious testing? Tell me what you&apos;re working on, and
          I&apos;ll help you plan the next step.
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

              <p className="text-white/80 italic text-center text-lg">
                &ldquo; Let the Results Speak &rdquo;
              </p>
            </Reveal>
          </div>

          {/* Right Column - Contact Form */}
          <div className="lg:w-2/3 bg-white p-8 lg:p-12 flex flex-col">
            <Reveal delay={0.08}>
              <h2 className="font-heading text-2xl font-bold text-[#10b981] mb-3">
                Send Me a Message
              </h2>
              <p className="mb-8 text-sm leading-relaxed text-[#64748b]">
                Share your project goal, timeline, and any useful links. For
                testing work, you can also mention your current stack, test
                coverage, or the workflows that worry you most.
              </p>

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