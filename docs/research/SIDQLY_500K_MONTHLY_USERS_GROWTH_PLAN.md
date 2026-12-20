# Sidqly Roadmap to 500,000 Monthly Users (No Redesign Required)

Generated: 2026-12-20  
Baseline (live GSC/GA4 verified 2026-12-20): **4 organic clicks / 90 days**, **1,250 impressions**, **56 indexed pages**, **1,827 not indexed pages (1,663 404s)**, **0 organic GA4 sessions in last 7 days**.

> **Core Reality:** B2B Islamic charity software keywords alone (`mosque management software`, `zakat management software`) cannot generate 500,000 monthly visits — their total global search volume is ~15K–40K/mo.  
> To hit **500,000 monthly users without redesigning the site**, Sidqly uses a **two-engine funnel**:
> 1. **High-Volume Islamic Utilities & Seasonal Tools (430,000–470,000 mo/users)** — Namaz Timings, Qibla Direction, Zakat Calculator, Ramadan Planner, Hajj Countdown, Islamic Calendar, Quran Reader, Duas.
> 2. **High-Intent B2B SaaS & LLM/AI Overview Pages (30,000–70,000 mo/users)** — converting mosque committees, charities, Zakat teams, and CSR buyers who discover Sidqly through the utilities, comparisons, and Atiyat Box Management guides.

---

## Target Traffic Mix for 500,000 Monthly Users

| Growth Engine | Target Monthly Users | Share | Primary Entry URLs |
|---|---|---|---|
| **1. Namaz Timings & Prayer Calculators (City + Global)** | **210,000** | 42% | `/namaz-timings`, `/locations/*`, Isha end time / Nisf al-Layl / Jummah |
| **2. Qibla Direction Finder & City Bearing Guides** | **95,000** | 19% | `/qibla-direction` (bug fixed 2026-12-20!) |
| **3. Seasonal Peaks (Ramadan, Zakat, Qurbani, Hajj)** | **115,000** | 23% | `/zakat-calculator`, `/ramadan-planner`, `/eid-qurbani-planner`, `/hajj-countdown` |
| **4. Quran Reader, Duas, Glossary & Calendar** | **35,000** | 7% | `/islamic-calendar`, `/islamic-glossary`, Quran/Duas tools |
| **5. B2B SaaS, Atiyat Box, Comparisons & 12 ICPs** | **25,000** | 5% | `/modules/atiyat-box-management`, `/use-cases/*`, `/compare/*`, `/alternatives/*` |
| **6. Social Distribution Engine (X, LinkedIn, Pinterest, IG)** | **20,000** | 4% | Automated daily campaigns from `social-media-automation-engine/` |
| **TOTAL** | **500,000** | **100%** | — |

---

## Phase 1 — Fix Technical Blockers FIRST (Days 1–7, Zero Redesign)
1. **Deploy the latest build immediately** — fixes live GA4 **double `| Sidqly`** titles, broken `${topicLower}` template bug in `blogs.ts`, outdated `"18 modules"` text in `seo.ts`, empty LLM summary files, updated `llms.txt`, and Qibla compass bug.
2. **Clean up Google Search Console Sitemaps:**
   - **KEEP** only `https://www.sidqly.com/sitemap.xml` (368 discovered pages).
   - **REMOVE** `https://sidqly.com/sitemap`, `https://sidqly.com/sitemap.xml`, and `https://sidqly.com/sitemap-ai.xml`.
3. **Permanent DNS / Host 301 Redirect:** Force `https://sidqly.com/*` → `https://www.sidqly.com/*` so authority and AI Overview citations consolidate onto one hostname.
4. **Fix the 1,663 `Not found (404)` URLs:** Export the 404 CSV from GSC and map any legacy URLs that receive traffic/links to 301 redirects in `scripts/generate-firebase-rewrites.mjs`.
5. **Convert `og:image` from `.svg` to `1200×630` `.png`** (`public/brand/sidqly-og.png`) and update `src/components/SEO.tsx`.

---

## Phase 2 — Capture Existing Impressions & Fix 0% CTR (Weeks 2–4)
Your live GSC already ranks on **page 1 (position ~9)** for **1,027+ impressions** with **0 clicks**:
- `atiyat box management` (532 impressions)
- `management atiyat box` (454 impressions)
- `atiyat box` (41 impressions)
- `isha end time calculator` (8 impressions)
- `hajj countdown` (19 impressions)

**Immediate actions (no redesign):**
- Rewrite title/meta on `/modules/atiyat-box-management` and `/compare/sidqly-vs-atiyat-box` to promise concrete value (dual-key trustee logs, tamper seals, cash-to-bank reconciliation, free PDF checklist).
- Internally link every mosque blog post and `/use-cases/mosques` to `/modules/atiyat-box-management`.
- Submit updated URLs via **IndexNow** (`scripts/indexnow.mjs` runs on build) + GSC "Request Indexing" for top 20 commercial & utility pages.

---

## Phase 3 — Scale High-Volume Search Traffic (Months 2–6)
1. **City-Level Utility Optimization:** Expand internal links from `/namaz-timings` and `/qibla-direction` to top Tier-1 markets (Pakistan, India, Bangladesh, UK, US, Canada, UAE, Saudi Arabia, Malaysia, Indonesia, Australia) — remember Pakistan, US, UK, India, and UAE already show impressions in GSC!
2. **Pre-Season Publishing Calendar (Hijri-driven, 6–8 weeks early):**
   - **Sha'ban (6–8 weeks before Ramadan):** Refresh `/ramadan-planner`, `/zakat-calculator`, `/namaz-timings` titles, FAQs, and social campaigns.
   - **Shawwal – Dhul Qa'dah (6–8 weeks before Eid al-Adha):** Refresh `/eid-qurbani-planner`, `/hajj-countdown`, `/use-cases/qurbani-organizers`.
   - **Dhul Hijjah – Muharram:** Refresh `/islamic-calendar` for the new Hijri year.
3. **Earn Real Authority & Backlinks (Unlocks Google + AI Overviews + LLMs):**
   - Publish 1 original downloadable checklist/template per month (Dual-Witness Atiyat Box Tally Sheet, Zakat Fund Separation Policy Template, Ramadan Ration Pack Proof SOP).
   - Reach out to 10–20 mosque federations, Islamic NGO networks, and nonprofit tech directories to cite Sidqly's free utilities and templates.
   - Post consistently across **Twitter/X, LinkedIn, Pinterest, and Instagram** using the isolated Sidqly `social-media-automation-engine/` (especially Pinterest infographics for Qibla bearings, Zakat timelines, and Ramadan checklists, which drive compounding evergreen traffic!).

---

## Phase 4 — Convert Traffic into Organizations & Revenue
Add non-intrusive inline links (no redesign) inside every high-traffic utility (`Qibla`, `Namaz Timings`, `Zakat Calculator`, `Hajj Countdown`, `Atiyat Box`) pointing committees & admins to:
- `/use-cases/mosques` & `/modules/atiyat-box-management`
- `/purchase#inquiry` (Pilot Launch Inquiry)
- `/compare` & `/alternatives`

Track real **Key Events** in GA4 (currently **0**): `inquiry_submitted`, `qibla_calculated`, `zakat_calculated`, `namaz_city_selected`, `pdf_checklist_downloaded`.
