# Content & asset checklist

What is still open after revision 3, 29 November 2026, `portfolio-redesign` branch.
Everything answered so far is already on the site. Where details were uncertain, the site uses neutral wording, so nothing below blocks the layout.

**Legend:** 🔴 before deployment · 🟡 recommended · ⚪ optional (can be added after launch)

---

## Received and integrated ✅

| File | Placed at | Used on |
|---|---|---|
| `juha-kim-resume.pdf` | `pdf/juha-kim-resume.pdf` (unchanged) | CV link in the navigation, View / Download Resume on Home, About and Contact |
| `reweft.pdf` (research poster) | `pdf/reweft.pdf` (unchanged); preview image `images/web/reweft-poster.jpg` | Reweft: "Research poster" section and "View Research Poster" link |
| `reweft.png` | `images/reweft.png` + `images/web/reweft.jpg` | Reweft cover (Home, Work, project page) |
| `reweft-01.png` | `images/reweft-01.png` + `images/web/reweft-01.jpg` | Reweft gallery |
| `style-shop.jpg` (was a PNG inside; converted to a real JPEG) | `images/style-shop.jpg` + `images/web/style-shop.jpg` | Style Shop cover (Home, Work, project page) |
| `shugong-vintage.jpg` | `images/shugong-vintage.jpg` + `images/web/shugong-vintage.jpg` | Shugong Vintage cover |
| `shugong-vintage-01.jpg` | `images/shugong-vintage-01.jpg` + `images/web/shugong-vintage-01.jpg` | Shugong Vintage gallery |
| `msc-01.jpg` | `images/msc-01.jpg` + `images/web/msc-01.jpg` | Experience: Merchandising Society Club |

The originals in `portfolio-assets/` are untouched. That folder is excluded from git, so it never gets published.

---

## 1. Before deployment 🔴

| # | Item | Why it matters |
|---|---|---|
| R1 | **Phone number in the resume PDF.** `pdf/juha-kim-resume.pdf` shows +82-10-2900-9818. Once deployed, anyone can download it, although the number was deliberately removed from the website. Either confirm you're comfortable with that, or provide a version without the phone number under the same filename. I haven't edited the PDF. | Privacy |
| R2 | **Co-author credit on Reweft.** The poster lists *Juha Kim, Hanmin Noh*, so the Reweft page shows "Team: Juha Kim (Team Lead), Hanmin Noh". Please confirm Hanmin Noh is happy to be named. If not, I'll change it to "Team research project". | Accuracy and credit |
| R3 | **Google Drive sharing.** Check that these open for someone who isn't signed in to your Google account: the **Bath & Body Works Korea** presentation, the **ClosetSync** project and the **CTRL + UGLY** magazine. Each should be set to "Anyone with the link can view". | Broken links otherwise |
| R4 | **YouTube:** the CTRL + UGLY film should be public or unlisted, not private. | Broken link otherwise |

---

## 2. Assets still missing

All of these are optional. Pages without them look complete: no empty frames and no placeholders. When you add files, use these exact names, put them in `portfolio-assets/`, and tell me.

| # | Project / page | What | Exact path | Format & size | Where it appears | Priority |
|---|---|---|---|---|---|---|
| M1 | President's Award 2026 | Ceremony photo or certificate | `images/presidents-award-2026-01.jpg` (`-02`…) | JPG, ≥ 2000 px | Recognition, under the award | 🟡 |
| M2 | Provost's Award 2025 | Ceremony photo or certificate | `images/provosts-award-2025-01.jpg` (`-02`…) | JPG, ≥ 2000 px | Recognition, under the award | 🟡 |
| M3 | Pumba Special Award 2026 | Photos of *The Wandering Clown Parade* collection, runway or certificate | `images/pumba-special-award-01.jpg` (`-02`…) | JPG, ≥ 2000 px | Recognition, under the award | 🟡 |
| M4 | The Style Shop Korea | Opening day, ceremony or team photos (the cover is a store collage) | `images/style-shop-01.jpg` (`-02`…) | JPG, ≥ 2000 px, landscape | Project gallery | 🟡 |
| M5 | Merchandising Society Club | More activity photos | `images/msc-02.jpg` (`-03`…) | JPG, ≥ 2000 px | Experience, MSC entry | ⚪ |
| M6 | Preview in Seoul | On-site photos | `images/preview-in-seoul-01.jpg` (`-02`…) | JPG, ≥ 2000 px | Experience entry | ⚪ |
| M7 | Reweft | More platform screens (Marketplace, My Preferences…) | `images/reweft-02.png` (`-03`…) | PNG, ≥ 2000 px wide | Project gallery, shown whole | ⚪ |
| M8 | Chanel, Closet Coach, BBW, ClosetSync, CTRL + UGLY | Extra screens, slides, film stills or magazine spreads | `images/<project-id>-01.jpg`, e.g. `images/chanel-digital-01.png` | PNG/JPG, ≥ 2000 px | Project galleries | ⚪ |
| M9 | Home | Higher-resolution portrait. The current file is 957 × 1230. | `images/profile.jpg` (replace) | JPG, 4:5, ≥ 1600 × 2000 | Home hero | ⚪ |
| M10 | Sharing preview | Image shown when the site link is shared (LinkedIn, KakaoTalk) | `images/og-cover.jpg` | JPG, 1200 × 630 | Link previews | ⚪ |

**PDFs (optional)**

| # | What | Exact path | Notes |
|---|---|---|---|
| P1 | The Style Shop Korea opening presentation | `pdf/style-shop.pdf` | Would appear under Links & materials |
| P2 | BBW, ClosetSync, CTRL + UGLY magazine as PDFs | `pdf/bbw-korea.pdf`, `pdf/closetsync.pdf`, `pdf/ctrl-ugly-magazine.pdf` | Would replace the Google Drive links (no permission issues) |
| P3 | Pumba collection portfolio | `pdf/pumba-collection.pdf` | Recognition → Special Award |
| P4 | Smaller copy of the Purchasing Individuality poster | `pdf/purchasing-individuality.pdf` (replace) | The current file is 13 MB; under 5 MB loads faster on phones |

---

## 3. Written information (optional, for more precise wording)

The site currently uses neutral wording for these:

| # | Question | Current wording |
|---|---|---|
| W1 | Were **Closet Coach**, **Purchasing Individuality**, **Bath & Body Works Korea**, **ClosetSync** and **CTRL + UGLY** team or individual projects? If team, what was your part? | Neutral labels ("Academic project", "Brand strategy project", "Digital product concept"). The existing role lists are unchanged. |
| W2 | Anything you'd like to say about **your own part** in Reweft beyond Team Lead | "I served as Team Lead… The framework, simulations and prototype are the work of the team." |

---

## 4. Optional improvements after launch ⚪

- A dedicated Pumba project page, once there are photos (M3).
- A custom domain (for example `juhakim.com`).
- More gallery images for the projects listed in M7–M8.

---

## How to deliver

Put files in `juhakim-portfolio/portfolio-assets/` (or any folder) with the names above and tell me. I'll check each file, create web copies, write the bilingual captions, check the result at http://localhost:8000/, then commit and push. For written answers, reply in chat with the item number (for example "R2: yes").
