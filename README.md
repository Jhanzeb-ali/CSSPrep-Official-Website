# CSSPrep — Official Web Portal & APK Hub

Official landing page, Google Play Store sync portal, verified APK download hub, and transparent PKR pricing platform for **CSSPrep** (*Pakistan's All-in-One AI Preparation Companion for FPSC CSS Written Examination & MPT Screening Test*).

Developed and published by **VelaCore**, founded by **Advocate Jhanzeb (Jahanzeb)** from **Tando Ghulam Ali, Sindh, Pakistan**.

---

## Key Features

- **Live FPSC CSS Countdown**: Real-time Pakistan exam cycle timer alongside key platform milestones (`10,000+ MCQs`, `2016–2026` solved written past papers, `14 AI Mentor Modes`, `50 CSP Rank Levels`).
- **Interactive Ecosystem Explorer**: Tabs for Syllabus Mastery Tracker, 200-MCQ Timed MPT Simulator, Solved Past Papers (`2016–2026`), English Essay Vault & 7-Dimension Evaluator, Daily Dawn Editorial Briefs + GRE Flip-Card Flashcards, and PKT Streak Guard.
- **14-Mode AI CSS Mentor Workbench**: Interactive preview across all 14 tutor modes (`Ask AI`, `Study Tutor`, `Essay Coach`, `MCQ Solver`, `Current Affairs`, `AI Interview`, `Quiz Generator`, `Debate Mode`, `Socratic Mode`, `Notes Generator`, `Flashcards`, `Document AI`, `Image AI`, and `My AI Mentor`).
- **Live Google Play Store Ratings & Reviews**: Server-side `/api/playstore-stats` endpoint fetching verified ratings, star breakdown, and student reviews directly from Google Play (`com.cssprep.velacore`).
- **Verified APK & Play Store Hub**: Direct download wiring to Google Play and the official `CSSPrep-v1.3.0.apk` release (`10.9 MB`, Android 8.0+), plus optional local APK hosting via `public/downloads/`.
- **Transparent PKR Pricing**: Interactive Monthly/Annual toggle across *Aspirant Free*, *CSS Basic*, *CSS Premium*, and *CSS Premium Plus* with referral discount and local payout support (Easypaisa, JazzCash, Raast, SadaPay, NayaPay, Bank Transfer).

---

## Tech Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS v4, Lucide Icons, Vite
- **Backend**: Node.js, Express (`server.ts`) for live Google Play Store data caching, `robots.txt`, `sitemap.xml`, and optional local `.apk` streaming

---

## Local Development

```bash
npm install
npm run dev
```

The development server runs at `http://localhost:3000`.

## Production Build

```bash
npm run build
npm start
```

## Deploying to Vercel (via GitHub)

1. Push your repository changes to GitHub.
2. Open [Vercel](https://vercel.com), click **Add New Project**, and import your GitHub repository.
3. Verify these Project Settings (auto-configured via `vercel.json`):
   - **Framework Preset**: `Vite`
   - **Root Directory**: `./`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`
   - **Node.js Version**: `22.x`
   - **Environment Variables**: None required (`.vercel.app` host is detected automatically for `robots.txt` and `sitemap.xml`)
4. Click **Deploy** — live Google Play ratings (`/api/playstore-stats`), `robots.txt`, `sitemap.xml`, and direct `CSSPrep-v1.3.0.apk` downloads work automatically.

---

## Official Links & Support

- **Google Play Store**: [CSS Prep: CSS Preparation](https://play.google.com/store/apps/details?id=com.cssprep.velacore)
- **WhatsApp Support**: `0334-0508342`
- **Email**: `jhanzebalihk110@gmail.com`
- **Publisher**: VelaCore — Founded by Advocate Jhanzeb (Jahanzeb), Tando Ghulam Ali, Sindh, Pakistan
