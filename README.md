# Aononto Jahan — Portfolio

A professional, multi-page portfolio website for **Aononto Jahan**, Software Engineer & SDET based in Dhaka, Bangladesh.

Built with **Next.js (App Router) + TypeScript + Tailwind CSS**. Fully frontend, no backend.

## Pages
- `/` Home
- `/about` About (summary, experience, education)
- `/projects` Projects & Experience
- `/expertise` Skills & tools
- `/services` Services
- `/contact` Contact + socials + CV download

## Features
- Dark theme by default with light/dark toggle (`next-themes`)
- Mint accent `#64ffda`, Inter (body) + Poppins (headings)
- Responsive, mobile-friendly, smooth scroll, scroll-reveal animations (Framer Motion)
- Interactive cards with accessible modals for project details
- Centralized content in `data/content.ts`

## Getting Started
```bash
npm install
npm run dev
```
Open http://localhost:3000.

```bash
npm run build   # production build
npm run start   # serve production build
npm run lint    # lint
```

## CV
Place your CV at `public/Aonont Jahan CV.pdf`. The "Download CV" buttons link to it.

## Deploy
Vercel-ready — import the repo into Vercel and deploy. No extra config needed.

## Customization
Edit `data/content.ts` to update bio, experience, projects, skills, services, socials, and contact details.