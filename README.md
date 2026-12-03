# Santhosh A. — Personal Portfolio Website

Personal portfolio website for **Santhosh A.** (*Cybersecurity Student & Software Developer*), designed with a dark obsidian, crimson red, and metallic gold visual identity.

> **"I Turn Ideas Into Intelligent Solutions."**

## Tech Stack

- **React 19** + **TypeScript** + **Vite**
- **Tailwind CSS v4**
- **Framer Motion** (scroll reveals, interactive cards, pause-motion and reduced-motion support)
- **Lucide React** (icons)
- **tsParticles (`@tsparticles/react` + `@tsparticles/slim`)** (ambient hero particles, pauseable & reduced-motion aware)
- **Node.js + Express + Nodemailer / Resend Backend (`server/index.mjs` & `api/contact.js`)** (direct email delivery to `santhosha382007@gmail.com` with FormSubmit fallback)

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run development server (frontend + contact API)
npm run dev

# 3. Typecheck and build for production
npm run build

# 4. Preview production build locally
npm run preview
```

## Updating Portfolio Content

All personal information, links, skills, projects, timeline entries, and achievements live in `src/data/`:

| File | What to Edit |
| --- | --- |
| `src/data/profile.ts` | Bio, tagline, headline, navigation items, social URLs, and external `BUSINESS_LINK` (`VITE_AATHIAA_URL`) |
| `src/data/projects.ts` | Featured projects, problem/solution, individual contribution, status (`Concept`, `Prototype`, `In Development`, `Completed`), stack, and repo/demo URLs |
| `src/data/achievements.ts` | Verified achievements and proof media |
| `src/data/experience.ts` | Education entries (with institute photos) and internship timeline |
| `src/data/skills.ts` | Skill groups (`Programming`, `Web Development`, `Databases`, `Cybersecurity / Networking`, `Tools`) and `learning` flags |

### Linking the Separate AATHIAA Website

**My Business** in the navigation bar and footer redirects to the separate **AATHIAA Venture Solutions** website (`https://aathiaa-portfolio-7zzy.onrender.com`). You can override this URL anytime via `VITE_AATHIAA_URL` in your environment variables or by updating `BUSINESS_LINK.url` in `src/data/profile.ts`.
