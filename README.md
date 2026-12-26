# Yukti Intelligence — Official Corporate Website

**Practical Technology. Intelligent Growth.**  
Canonical domain: `https://yuktiintelligence.in`

A production-ready, multi-page corporate website built with **Next.js 14 (App Router)**, **React 18**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide Icons**.

---

## Pages & Routes

| Route | Purpose |
| :--- | :--- |
| `/` | Home — Hero with interactive architecture visual, 4 core services, Why Yukti, featured capability patterns, 4-stage approach, About preview, CTA |
| `/about` | About Us — Story, meaning of "Yukti", philosophy, mission, vision, approach, audience |
| `/services` | Services overview with flagship AI callout and links to all dedicated service pages |
| `/services/ai-automation` | Flagship AI & Intelligent Automation page with interactive workflow blueprint |
| `/services/web-development` | Website & Web Development page with interactive desktop/mobile mockup |
| `/services/software-development` | Custom Software Engineering page with workflow-fit rationale |
| `/services/technology-consulting` | Technology Consulting & Support page |
| `/solutions` | Capability-based industry and sector opportunities (6 sectors) |
| `/insights` | Educational editorial articles with category filter and search |
| `/insights/[slug]` | Individual editorial article template (3 pre-authored guides) |
| `/contact` | Functional project enquiry form connected to `/api/contact` |
| `/sitemap.xml` | Dynamic XML sitemap covering static and article routes |
| `/robots.txt` | Search engine crawl rules pointing to `sitemap.xml` |
| `404` (`not-found.tsx`) | Branded custom 404 page |

---

## Brand & Design System

- **Palette**: Deep Navy `#091629`, Secondary Navy `#10243D`, Electric Blue `#3478F6`, Cyan `#53C9ED`, White `#FFFFFF`, Light Background `#F5F8FC`, Dark Text `#15243A`, Muted Text `#64748B`.
- **Typography**: `Manrope` (headings) and `DM Sans` (body), loaded automatically via `next/font/google`.
- **Logo Assets**: Reusable `<BrandLogo />` React component plus standalone SVGs in `public/brand/` (`logo-mark.svg`, `logo-dark.svg`, `logo-light.svg`) and favicon in `src/app/icon.svg`.

---

## Local Development

### Prerequisites
- **Node.js 18.18+** (Node 20 LTS recommended)
- **npm 9+**

### Installation & Running Locally

```bash
# 1. Unzip and enter the project directory
cd yukti-intelligence

# 2. Install dependencies
npm install

# 3. Create your local environment file
cp .env.example .env.local

# 4. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Quality Checks

```bash
npm run typecheck   # TypeScript strict check
npm run lint        # ESLint Next.js rules
npm run build       # Full production build verification
npm run start       # Run production server locally
```

---

## Contact Form & Deployment

See [`DEPLOYMENT.md`](./DEPLOYMENT.md) for complete instructions on:
1. Connecting the enquiry form to **Formspree**, **Resend**, or a custom **Webhook**.
2. Deploying to **Vercel** (recommended) or any Node.js host.
3. Connecting your custom domain `yuktiintelligence.in` and setting up DNS + SSL + `hello@yuktiintelligence.in` email.
