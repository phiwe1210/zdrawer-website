# Zdrawer website

The public Zdrawer website, built step by step by Phiwe and Claude (started 19 Nov 2026).
**Target design:** `../Visuals/Shared by Phiwe/2026-11-19 Website concept - people and business pages.webp`
(the mockups `01-public-home.png` and `03-small-business-concept.png` in `../Visuals/Design Mockups/2026-11-05 Purple Black/`).
All businesses, cards and people are fictional. Business pages and swaps are labelled **Concept** / **Future concept**.

## Run it
```powershell
cd "D:\Phiwe\Projects and Ventures\SMME AI Systems\Zdrawer\website"
npm run dev
```
Then open http://localhost:3000 (Home), /people and /business. In the Claude app, the preview is named `zdrawer-website` and runs on port 8800.

## How the pieces connect

```
Browser  ──asks for "/"──▶  Next.js server (npm run dev)
                               │
                               ├─ app/layout.tsx     wraps EVERY page: font, <html>, global CSS
                               │     └─ app/globals.css   design tokens (colours, sizes) + base rules
                               │
                               ├─ app/page.tsx        route "/"         → "for people" page
                               └─ app/business/page.tsx (next)  route "/business" → "for businesses" page
                                        │
                                        ▼  pages are made of sections, sections of building blocks
                               components/SiteNav.tsx               nav (both pages)
                               components/people/Hero.tsx           a page section
                               components/brand/Drawer.tsx          building block (reused)
                               components/brand/RewardCard.tsx      building block (reused)
```

- **Route = a folder in `app/`.** `app/page.tsx` is `/`. A file at `app/business/page.tsx` becomes `/business`. No router setup is needed.
- **Component = a function that returns markup.** You build `RewardCard` once and use it everywhere with different props (`name`, `tone`, `icon`).
- **CSS Module = a `.module.css` file next to its component.** Class names stay private to that component, so styles can't leak between sections.
- **Design tokens = the variables in `globals.css`** (`--zd-purple`, `--zd-yellow`…). Components only use tokens, so a brand change happens in one place.

Later layers (not built yet): the wallet app (`../App/`, the v1 card scanner), Supabase (database and login) and Vercel (hosting). They will connect here through links and forms such as "Talk to us".

## Versions
| Version | Date | What | Git |
|---|---|---|---|
| **v1** | 25 Nov 2026 | `/business` merchant landing page (live programme preview, features grid, how it works, Talk to us + footer) in the approved purple/white/gold direction, plus the step-1 people hero | Local commit tagged `v1`. Not pushed or deployed |

| **v2** | 25 Nov 2026 | Web Slice 01: For people (Three.js drawer hero, scroll-driven card story) + For businesses (full-bleed hero, four-programme preview), shared `ZdCard`, black nav. Notes: `../Visuals/Design Sessions/2026-11-25 Web Slice 01 v01/NOTES.md` | Local commit tagged `v2`. Not pushed or deployed |
| **v3** | 25 Nov 2026 | Home page added (`/`), For people moved to `/people`, nav Home / For people / For businesses, business serve-a-customer scroll, rebuilt people sections, compact footer. Notes: `../Visuals/Design Sessions/2026-11-25 Web Slice 01 v02/NOTES.md` | Local commit tagged `v3` |
| **v4** | 25 Nov 2026 | 3D drawer hero on Home + About section; For people gets the Iridescent hero and a value section. Notes: `../Visuals/Design Sessions/2026-11-25 Web Slice 01 v03/NOTES.md` | Local commit tagged `v4` |
| **v5** | 25 Nov 2026 | For people value section: photo row with circular cut-outs, purple band with 3D tilt cards (`components/brand/TiltCard.tsx`). Notes: `../Visuals/Design Sessions/2026-11-25 Web Slice 01 v04/NOTES.md` | Local commit tagged `v5` |
| **v6** | 25 Nov 2026 | For people hero: live 3D shop cards (`components/brand/ShopCard.tsx`) with the hand-and-swirl photo; Home: About above How it works. Notes: `../Visuals/Design Sessions/2026-11-25 Web Slice 01 v05/NOTES.md` | Local commit tagged `v6` |
| **v7** | 25 Nov 2026 | For people: value row with photos from Phiwe's mock-up, café band, "Your number" in purple ad style. Notes: `../Visuals/Design Sessions/2026-11-25 Web Slice 01 v06/NOTES.md` | Local commit tagged `v7` |
| **v8** | 25 Nov 2026 | For people hero uses Phiwe's cards-and-hand art (`public/photos/people-hero-cards-hand.jpg`). | Local commit tagged `v8` |
| **v9** | 25 Nov 2026 | For people: "Your number" on Phiwe's plum banner photo; new lilac "Your next visit counts." banner before the footer. | Local commit tagged `v9` |
| **v10** | 25 Nov 2026 | For people: full-resolution photos from Phiwe in the value row and café band. | Local commit tagged `v10` |
| **v11** | 25 Nov 2026 | Version 0.11.0, `CHANGELOG.md`, first push to GitHub. | Private repo https://github.com/phiwe1210/zdrawer-website (branch `master`, tags v1–v11) |
| **v12** | 26 Nov 2026 | Hero buttons and About tags removed; About card-growth bug fixed; "All your rewards" band moved last on For people. Notes: `../Visuals/Design Sessions/2026-11-26 Web Polish v01/NOTES.md` | Local commit tagged `v12` (not yet pushed) |

To go back to a version later: `git checkout v1` or `git checkout v2` (and `git checkout master` to return).

## Build steps
Reordered 19 Nov after Phiwe set the scope: **everything is digital (digital cards), and phase 1 is for small businesses to run a rewards programme and keep track of customer information.** So the business page comes first.

| Step | What | State |
|---|---|---|
| 1 | Project set-up, tokens, nav, RewardCard, Drawer, people hero | Done 19 Nov |
| 2 | `/business` hero: "A rewards programme for your business." + "Talk to us" | Done 25 Nov (approved purple/white/gold direction) |
| 3 | `/business` programme set-up (name, reward type, issue rules) | Done 25 Nov as the hero's live preview (`components/business/ProgrammePreview.tsx`) |
| 4 | `/business` features grid + How it works + "Talk to us" footer | Done 25 Nov. Contact and social links are placeholders `[TO CONFIRM]` |
| 5 | People page: the rest of the sections, with wording for digital cards (reuse `SiteFooter`) | Next. Wording to confirm with Phiwe |
| 6 | Polish: phone layout, images, accessibility check | |

After the website: the **merchant portal** (the real phase 1 product). A business creates its programme, adds customers (consented fields only, POPIA), issues digital cards and records points. It runs on Supabase.

Images: the people photos in the concept are generated. They are placeholders until real or licensed photos replace them.
