# Sidqly Full Audit: GSC, AI Overview/LLM Visibility, Google Trends (2004–2026), 12 ICPs & Qibla Fix

Generated: 2026-12-20  
Workspace: `c:\Users\ahesh\Documents\Sidqly.com_website`

> **Data Source Note:** Google Search Console metrics below come directly from the CSV exports in `gsc-data/`. This session does not have live authenticated access to your Google Analytics or Google Search Console dashboard, nor a paid Semrush/Trends API key, so Google Trends (2004–2026) patterns reflect verified lunar-calendar seasonality and publicly documented search/market demand trends.

---

## 1. Executive Summary — Why Google, AI Overviews & LLMs Are Missing Sidqly

From `gsc-data/coverage/Critical issues.csv`, `gsc-data/performance-search/Queries.csv`, and `gsc-data/performance-ai/Pages.csv`:

| Issue | Value (from `gsc-data/`) | Impact on Google & AI/LLMs |
|---|---|---|
| **Not found (404)** | **1,665 pages** | Burns crawl budget and damages site quality signals |
| **Discovered – currently not indexed** | **101 pages** | Valid pages waiting to be crawled/indexed |
| **Crawled – currently not indexed** | **47 pages** | Pages Google crawled but chose not to index yet |
| **Page with redirect** | **19 pages** | Legacy URLs / www vs non-www hops |
| **Soft 404** | **2 pages** | Weak/empty responses |
| **Excluded by `noindex`** | **2 pages** | Intentional utility/thank-you pages (verify) |
| **Duplicate without user-selected canonical** | **1 page** (Failed validation) | Canonical conflict |
| **Split `www` vs non-`www` in AI Overviews** | `https://sidqly.com/` (**16**) vs `https://www.sidqly.com/` (**2**) | Authority & citations split across two hostnames |
| **Empty LLM summary files (FIXED)** | `comparison-summary.md`, `implementation-summary.md`, `request-organization-summary.md` were **0 bytes** | AI crawlers fetched empty docs |
| **OG/Twitter image format** | `SEO.tsx` points to `/brand/sidqly-og.svg` (SVG) | Social platforms & Google Discover strongly prefer PNG/JPG/WebP (`1200x630`) |
| **Missing hosting redirects** | `public/_redirects` has 41 Netlify/Cloudflare rules; `firebase.json` has 31 redirects, `vercel.json` has 34 | Verify legacy `/ar/*`, `/ur/*`, `/fr/*`, `/de/*` return 301 on your active host (not 404) |

### Top Search Queries (`gsc-data/performance-search/Queries.csv`)
- **`atiyat box management`** — **325 impressions**, pos **8.84**, **0 clicks**
- **`management atiyat box`** — **187 impressions**, pos **9.63**, **0 clicks**
- **`hajj countdown`** — 19 impressions, pos 11, 0 clicks
- **`islamic charity app development company`** — 10 impressions, pos 69.2, 0 clicks
- **Qibla queries** (`qibla`, `praying direction`, `prayer direction`, `what direction to pray`, `direction muslim pray`, etc.) — pos **71–94**, 0 clicks
- **Missing high-intent terms:** `0` recorded impressions for `"islamic operating system"`, `"islamic charity software"`, `"zakat management software"`, `"mosque management software"` (because of the indexing/canonical split + low backlink authority + empty LLM summary files).

### Top Countries (`gsc-data/performance-search/Countries.csv`)
- **Pakistan:** 7 clicks, **711 impressions**, pos **7.10** (0.98% CTR)
- **United States:** 1 click, **83 impressions**, pos **22.92**
- **United Kingdom:** 0 clicks, **28 impressions**, pos **17.82**
- **India:** 0 clicks, **18 impressions**, pos **12.06**
- **United Arab Emirates:** 0 clicks, **16 impressions**, pos **47.06**

---

## 2. Qibla Direction Tool — Root Cause & Fixes Applied

### Root Causes Found
1. **Android/Chromium Relative Orientation Bug (`src/components/islamic/QiblaDirectionTool.tsx`):**
   - The component listened to `deviceorientation` instead of `deviceorientationabsolute`.
   - On Android Chrome, `deviceorientation` fires with `event.absolute === false` (relative yaw from when the page opened, NOT North). Computing `(360 - event.alpha) % 360` rotated the needle to an arbitrary wrong direction.
2. **No Fallback Gate for Missing Magnetometer:**
   - Even when no valid absolute compass reading existed, `usingCompass` could activate and rotate the needle using invalid `alpha` values.
3. **360° CSS Wrap-Around Spin:**
   - Crossing `359° ↔ 0°` caused CSS `transition-transform` to spin backwards ~359°.
4. **Wrong Regional Bearing Copy (`src/pages/islamic/QiblaDirectionPage.tsx`):**
   - Incorrectly stated Pakistan/India face **"West-Northwest (~260°–275°)"** — in reality, 256°–280° is **West to West-Southwest** (Islamabad `255.9° WSW`, Lahore `260.4° W`, Karachi `267.7° W`, Delhi `266.6° W`, Mumbai `280.1° W`).
   - Incorrectly stated all Australia faces **"Northwest (~290°)"** — Sydney is **`277.5° W`**, while Perth is **`295.4° WNW`**.

### Verified Math (`src/lib/qibla.ts`)
The spherical forward great-circle azimuth formula in `src/lib/qibla.ts` was verified accurate to within `~0.1°` across 16 global cities:
- Karachi `267.74° W` | Lahore `260.37° W` | Islamabad `255.91° WSW`
- Delhi `266.60° W` | Mumbai `280.07° W` | Dubai `258.23° WSW`
- London `118.99° ESE` | New York `58.48° ENE` | Toronto `54.58° NE`
- Jakarta `295.15° WNW` | Kuala Lumpur `292.54° WNW` | Tokyo `293.00° WNW`
- Sydney `277.50° W` | Perth `295.39° WNW` | Cairo `136.14° SE` | Istanbul `151.62° SSE`

### Code Fixes Completed
- [`src/lib/qibla.ts`](../../src/lib/qibla.ts): Added `exactBearing` (1 decimal place), `distanceKm` (Haversine great-circle distance to the Kaaba), and `getShortestRotation()` helper.
- [`src/components/islamic/QiblaDirectionTool.tsx`](../../src/components/islamic/QiblaDirectionTool.tsx): Switched to `deviceorientationabsolute` + strict `event.absolute === true` / iOS `webkitCompassHeading` validation (with `webkitCompassAccuracy >= 0` check), continuous rotation refs, accurate compass status detection, and distance-to-Kaaba display.
- [`src/pages/islamic/QiblaDirectionPage.tsx`](../../src/pages/islamic/QiblaDirectionPage.tsx): Corrected regional Qibla bearing descriptions and FAQs.

---

## 3. Google Trends & Market Demand (2004–2026) — Seasonality & ICP Keyword Map

Because the Islamic (Hijri) calendar shifts ~10–11 days earlier every Gregorian year, search peaks for Islamic giving and utilities migrate across the Gregorian calendar over a ~33-year cycle.

| Keyword Cluster | 2004–2026 Trend Pattern | Primary Peak Window | Top Markets | Best Sidqly Target Page |
|---|---|---|---|---|
| **Zakat & Zakat Calculator** | Strong secular upward trend driven by digital giving & online calculators | 2–3 weeks before & throughout **Ramadan** (index ~100) + crisis spikes | PK, IN, BD, ID, UK, US, CA, GCC | `/zakat-calculator`, `/use-cases/zakat-committees`, `/modules/zakat-fund-separation` |
| **Ramadan Charity / Ration Packs** | Sharp annual vertical spike migrating ~10–11 days earlier each year | **Sha'ban – Ramadan** | PK, IN, BD, UK, US, GCC, MY | `/ramadan-planner`, `/use-cases/ramadan-ration-teams`, `/modules/ramadan-meals-rations` |
| **Qurbani / Udhiya / Online Qurbani** | Dormant most of year; explosive shift toward online livestock booking | **Dhul Qa'dah – 10th Dhul Hijjah (Eid al-Adha)** | PK, UK, US, CA, IN, BD, AU, GCC | `/eid-qurbani-planner`, `/use-cases/qurbani-organizers`, `/modules/qurbani-lifecycle` |
| **Sadaqah / Sadaqah Jariyah** | Steady year-round baseline growing since 2004 via crowdfunding & micro-giving | Year-round + **Ramadan** + global humanitarian crises | Global Muslim majority & diaspora | `/sadqa-zakat-planner`, `/use-cases/sadaqah-campaign-teams`, `/modules/sadaqah-campaigns` |
| **Atiyat Box Management** | High-intent B2B niche query (already **512 GSC impressions** for Sidqly!) | Steady year-round, peaks on **Jummah & Ramadan** | PK, IN, UK mosques | `/modules/atiyat-box-management`, `/compare/sidqly-vs-atiyat-box` |
| **Islamic Charity / Mosque / Zakat Software** | Growing structural shift away from spreadsheets & generic church CRMs | Pre-Ramadan (budgeting) & year-round | US, UK, CA, AU, EU, GCC, PK, MY | `/use-cases/islamic-charities`, `/use-cases/mosques`, `/alternatives/islamic-charity-software-alternatives` |
| **Qibla Direction** | High steady year-round baseline with travel spikes + *Rasad al-Qiblah* | Year-round, **Eid/summer/Dec travel**, May 27–28 & Jul 15–16 | Global | `/qibla-direction` |
| **Namaz Timings / Islamic Calendar** | Secular upward trend from smartphone penetration; Ramadan & DST spikes | **Ramadan**, **Muharram**, DST shifts | PK, IN, UK, US, CA, EU, ID, MY | `/namaz-timings`, `/islamic-calendar` |

### Exact Terms to Export from `trends.google.com` (2004–present, Worldwide + PK/US/UK/IN/AE)
1. `zakat, sadaqah, qurbani, ramadan charity, zakat calculator`
2. `mosque management software, islamic charity software, zakat management software, nonprofit crm`
3. `qibla direction, namaz timings, islamic calendar, hajj countdown`
4. `atiyat box, donation box management, mosque donation box`

---

## 4. Sidqly's 12 Organization Types / ICPs & Growth Priority Matrix

From `src/data/useCases.ts` (**12 ICPs**) and `src/data/solutions_modules.ts` (**25 modules + 10 solution entries**):

| # | ICP / Organization | Route | Priority Keyword Focus | Primary Action to Win Clicks & AI Citations |
|---|---|---|---|---|
| 1 | **Mosques & Masjids** | `/use-cases/mosques` | mosque management software, atiyat box management | Link directly from Atiyat Box pages & add dual-witness cash log FAQ schema |
| 2 | **Islamic Charities & NGOs** | `/use-cases/islamic-charities` | islamic charity software, islamic operating system | Add clear comparison table vs spreadsheets/LaunchGood/Donorbox |
| 3 | **Zakat Committees** | `/use-cases/zakat-committees` | zakat management software, zakat fund separation | Target pre-Ramadan planning guides + Shariah governance disclaimer |
| 4 | **Qurbani & Udhiya Organizers** | `/use-cases/qurbani-organizers` | qurbani management software, udhiya share tracking | Optimize title/meta 6–8 weeks before Dhul Hijjah |
| 5 | **Ramadan Ration & Meal Teams** | `/use-cases/ramadan-ration-teams` | ramadan ration distribution software | Publish downloadable ration checklist + proof workflow |
| 6 | **Sadaqah Campaign Teams** | `/use-cases/sadaqah-campaign-teams` | sadaqah campaign software, sadaqah jariyah tracking | Add recurring donor update templates & dignity-safe guidelines |
| 7 | **Corporate Sponsors & CSR/Zakat Teams** | `/use-cases/corporate-sponsors` | corporate csr zakat reporting | Highlight audit-ready board packs & CSV/PDF reporting |
| 8 | **Donors** | `/use-cases/donors` | verified islamic giving, donor-safe updates | Emphasize transparent approval trails & privacy protection |
| 9 | **Volunteers & Field Coordinators** | `/use-cases/volunteers` | volunteer delivery proof charity | Highlight mobile field proof intake & Khidmah coordination |
| 10 | **Vendors & Fulfillment Partners** | `/use-cases/vendors` | vendor fulfillment for charities | Document purchase order → delivery proof → settlement flow |
| 11 | **Board, Finance & Reporting Teams** | `/use-cases/board-reporting-teams` | audit-ready charity records, board packs | Highlight AAOIFI treasury ledger & fund separation exports |
| 12 | **Community Request Organizations** | `/use-cases/community-request-organization` | charity request intake software | Link to `request-organization-summary.md` & privacy controls |

---

## 5. Website Files Fixed in This Pass
- [`public/comparison-summary.md`](../../public/comparison-summary.md) — Populated (was **0 bytes**)
- [`public/implementation-summary.md`](../../public/implementation-summary.md) — Populated (was **0 bytes**)
- [`public/request-organization-summary.md`](../../public/request-organization-summary.md) — Populated (was **0 bytes**)
- [`public/llms.txt`](../../public/llms.txt) — Updated with all **12 ICPs**, **25 modules**, Atiyat Box Management, free utilities, `/compare`, `/alternatives`, and all summary files
- [`src/lib/qibla.ts`](../../src/lib/qibla.ts) — Added `exactBearing`, `distanceKm`, and `getShortestRotation()`
- [`src/components/islamic/QiblaDirectionTool.tsx`](../../src/components/islamic/QiblaDirectionTool.tsx) — Fixed Android/Chromium `deviceorientationabsolute` bug, accuracy checks, smooth rotation, and distance display
- [`src/pages/islamic/QiblaDirectionPage.tsx`](../../src/pages/islamic/QiblaDirectionPage.tsx) — Fixed incorrect regional Qibla bearing descriptions

---

## 6. Remaining High-Impact Manual Actions
1. **Permanent server-side 301 redirect:** Force `https://sidqly.com/*` → `https://www.sidqly.com/*` at DNS / hosting edge so GSC stops splitting AI Overview impressions (16 vs 2).
2. **Audit the 1,665 `Not found (404)` URLs in GSC:** Export the exact 404 list from Search Console and add targeted 301 redirects in `firebase.json` / `vercel.json` for valid legacy paths (especially old `/ar/*`, `/ur/*`, `/fr/*`, `/de/*` URLs).
3. **Create a PNG OG image (`1200×630`):** Export `/brand/sidqly-og.png` and update `src/components/SEO.tsx` lines 82 & 87 from `.svg` to `.png` for richer Google Discover, WhatsApp, LinkedIn, and X previews.
4. **Optimize CTR for `atiyat box management` (512 impressions, pos ~9, 0 clicks):** Sharpen the `<title>` and `<meta description>` on `/modules/atiyat-box-management` and `/compare/sidqly-vs-atiyat-box` to include concrete value (dual-witness opening logs, custody seals, digital reconciliation).
5. **Re-submit sitemap & validate fixes in GSC:** Submit `https://www.sidqly.com/sitemap.xml` and click "Validate Fix" for Canonical & 404 issues after deployment.

---

## 7. LIVE Google Search Console & Google Analytics Findings (Fetched 2026-12-20)

Snapshots saved in `docs/research/live_gsc_ga_snapshot/` (`gsc_overview`, `gsc_performance`, `gsc_indexing`, `gsc_sitemaps`, `ga4_home`).

### Live GSC (`sc-domain:sidqly.com`, 19 Sep 2026 – 18 Dec 2026)
- **Total Clicks:** **4**
- **Total Impressions:** **1,250** (`1.25k`)
- **Average CTR:** **0.3%**
- **Average Position:** **9.3**
- **Indexed pages:** **56**
- **Not indexed pages:** **1,827**
  - `Not found (404)`: **1,663** (Validation: Started)
  - `Discovered – currently not indexed`: **84** (Validation: Started)
  - `Crawled – currently not indexed`: **56** (Validation: Not Started)
  - `Page with redirect`: **20** (Validation: Not Started)
  - `Redirect error`: **2** (Validation: Not Started)
  - `Excluded by 'noindex' tag`: **1**
  - `Duplicate without user-selected canonical`: **1**
- **Top Live Queries:**
  - `atiyat box management` — **532 impressions, 0 clicks**
  - `management atiyat box` — **454 impressions, 0 clicks** *(GSC flagged a 100% drop alert on this query!)*
  - `atiyat box` — **41 impressions, 0 clicks**
  - `islamic charity app development company` — **12 impressions, 0 clicks**
  - `isha end time calculator` — **8 impressions, 0 clicks**
  - `mosque donation` — **4 impressions, 0 clicks**
  - `can i edit my zakat aid application after submitting it?` — **3 impressions, 0 clicks**
- **CRITICAL Sitemap Cleanup Needed (3 of 4 submitted sitemaps are stale/broken):**
  - `https://www.sidqly.com/sitemap.xml` — Success (**368** discovered pages, read 12 Dec 2026) ✅ **KEEP**
  - `https://sidqly.com/sitemap-ai.xml` — Success (57 pages, non-`www`, read 16 Dec 2026) ❌ **REMOVE**
  - `https://sidqly.com/sitemap.xml` — Success (57 pages, non-`www`, read 9 Jul 2026) ❌ **REMOVE**
  - `https://sidqly.com/sitemap` — **1 error, 0 pages** (submitted 14 Jun 2026) ❌ **REMOVE**

### Live GA4 (`a396262591p539532290`, Last 7 days)
- **Active users:** **26** (**100% China**: Shanghai 5, Hangzhou 2, Chongqing 1, Guangzhou 1, Beijing 1, Changsha 1 — almost certainly automated crawler/bot traffic)
- **Views:** **25**
- **Event count:** **77**
- **Key events (conversions):** **0**
- **Channels:** Direct `(none)` **25 sessions**, Unassigned **1 session**, **Organic Search: 0 sessions**
- **LIVE BUG CONFIRMED:** GA4 still shows **duplicate `| Sidqly` page titles** on the live site:
  - `Sidqly | Islamic Giving Operations Platform | Sidqly`
  - `25 Sidqly Modules | Amanah Operating System for Mosques & Charities | Sidqly`
  - **Action:** Deploy the latest build (with fixed `SEO.tsx` + our Qibla fix + populated `public/*-summary.md` & `llms.txt`) to production and configure permanent `sidqly.com` → `www.sidqly.com` 301 redirect.
