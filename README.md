# INSON — Conceptual Prototype

Senior Business Analyst & Service Designer · Individual Consultant Application
in response to **ToR UZ-INSON-CS-IC-1.1.3.1** (Innovative Social Protection System for Inclusion of Vulnerable Populations — World Bank Project P504420, NASP).

Prepared by **Gayrat Tashmatov**.

---

## What this is

An interactive prototype site that demonstrates the candidate's methodology and quality of thinking for the Senior BA / Service Designer engagement: AS-IS reconstruction of a typical home-visit scenario, TO-BE service blueprint, mobile app for social workers (offline-first), supervisor dashboard, layered system architecture (15 modules / 4 layers), 22-week roadmap with Responsible-AI principles, and a complete methodology library citing every framework, standard, and reference implementation applied.

EN / RU language switcher in the top-right corner.

---

## Run locally

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Build for production

```bash
npm run build
npm run start
```

---

## Deploy to Vercel — 5-minute path

### Option A — via Vercel CLI (fastest)

```bash
# 1. Install the CLI once globally (if you don't have it)
npm i -g vercel

# 2. From the project folder
vercel

# Follow the prompts:
# - "Set up and deploy?" → Y
# - "Which scope?" → your personal account or team
# - "Link to existing project?" → N
# - "What's your project's name?" → inson-prototype (or whatever)
# - "In which directory is your code located?" → ./
# - Build settings → accept defaults (Vercel auto-detects Next.js)

# 3. After it deploys, you'll get a URL like:
#    https://inson-prototype-<hash>.vercel.app
```

Then for production:

```bash
vercel --prod
```

### Option B — via GitHub + Vercel Dashboard

```bash
# 1. Create a new GitHub repo (private is fine)
git init
git add .
git commit -m "INSON prototype v0.2"
git branch -M main
git remote add origin git@github.com:<your-handle>/inson-prototype.git
git push -u origin main

# 2. Go to vercel.com → "Add New" → "Project"
# 3. Import the repo
# 4. Framework preset: Next.js (auto-detected)
# 5. Build settings: defaults
# 6. Click "Deploy"
```

---

## Custom domain

After deployment, in the Vercel dashboard:

1. Project → **Settings** → **Domains**
2. Add a domain like `inson.gayrat.uz` or `nasp-mvp-preview.vercel.app`
3. Vercel will give you DNS records (CNAME or A) to add at your registrar

For a Vercel-managed subdomain (no DNS work):
- Project → Settings → Domains → "Add Domain"
- Use the auto-generated `*.vercel.app` and customize the slug

Suggested production names:

- `inson-prototype.vercel.app`
- `nasp-inson-preview.vercel.app`
- `gayrat-inson.vercel.app`
- `inson.gayrat.uz` (if pointing your own domain)

---

## Disclaimer to keep in the footer

> Conceptual prototype prepared in response to Terms of Reference UZ-INSON-CS-IC-1.1.3.1.
> Not an official deliverable of NASP, INSON Project, or the World Bank. Illustrative data only.

This is already rendered in the site's footer. Do not remove it before sharing the link with NASP or the WB task team.

---

## Stack

- **Next.js 14** (App Router)
- **React 18**
- **Tailwind CSS 3.4** — utility classes for layout
- **lucide-react** — line-icon set
- Inline styles for custom colors and typography (Fraunces + IBM Plex Sans + JetBrains Mono via Google Fonts)
- IntersectionObserver-based scroll reveals (no animation library dependency)

No backend. No database. No analytics. Static-renderable.

---

## File structure

```
inson-nextjs/
├── app/
│   ├── globals.css          ← Tailwind directives + base reset
│   ├── layout.jsx           ← Root layout, fonts, metadata
│   └── page.jsx             ← The prototype itself (everything is here)
├── public/                  ← Static assets (currently empty)
├── package.json
├── next.config.mjs
├── tailwind.config.mjs
├── postcss.config.mjs
├── .gitignore
└── README.md
```

The entire prototype (8 sections, EN/RU translations, all components) lives in **app/page.jsx** as a single client-rendered file. This is deliberate: easy to ship as one artifact, no hidden complexity.

---

## License / Copyright

The candidate's intellectual contribution. Not for redistribution outside the IC selection process.
