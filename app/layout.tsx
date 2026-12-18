import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { profile } from "@/data/content";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://aonontojahan.vercel.app"),
  title: {
    default: `${profile.name} — ${profile.title}`,
    template: `%s — ${profile.name}`,
  },
  description:
    "Aononto Jahan is a Software Developer & SDET building reliable web apps and APIs with React, FastAPI, PostgreSQL, Playwright, and Postman test automation.",
  keywords: [
    "Aononto Jahan",
    "Software Developer",
    "SDET",
    "Full Stack Developer",
    "FastAPI",
    "React",
    "Next.js",
    "TypeScript",
    "PostgreSQL",
    "Playwright",
    "Postman",
    "Test Automation",
    "Dhaka",
  ],
  authors: [{ name: profile.name }],
  icons: {
    icon: [{ url: "/assets/browsertablogo.png", sizes: "any" }],
    apple: [{ url: "/assets/browsertablogo.png", sizes: "any" }],
  },
  openGraph: {
    title: `${profile.name} — ${profile.title}`,
    description:
      "Build it. Test it. Ship it with confidence. Explore Aononto Jahan's web development, API, and test automation projects and services.",
    type: "website",
    images: [{ url: "/assets/aonontojahan.png" }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${poppins.variable} bg-white text-slate-900`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          forcedTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}