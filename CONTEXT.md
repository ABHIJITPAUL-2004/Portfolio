# Abhijit Paul — Portfolio Project Context (`CONTEXT.md`)

> **Purpose:** Complete handoff & living state file for Abhijit Paul's Awwwards-style portfolio. Always update the **Build Status** section after each major step so work can resume seamlessly if tokens run out.

---

## 1. Repository & Environment
- **Local Repo Path:** `C:\Users\abhih\.gemini\antigravity\scratch\Portfolio`
- **GitHub Remote:** `https://github.com/ABHIJITPAUL-2004/Portfolio.git`
- **Active Feature Branch:** `feat/paul-awwwards-portfolio` (original `master` untouched; legacy HTML backed up to `legacy/index.html` during Vite setup)
- **Git Commit Base:** `80eaf5b Initial portfolio`
- **Node / npm:** Node `v22.19.0`, npm `11.11.0`

---

## 2. Installed Asset & Animation Library Repositories
All packages are already installed in `package.json` (`0 vulnerabilities`):

| Library | GitHub Repository | Installed Version | Purpose |
| :--- | :--- | :--- | :--- |
| **Lenis** | `https://github.com/darkroomengineering/lenis` | `lenis@^1.3.30` | Smooth momentum scroll (`<ReactLenis>`) synced to GSAP ticker |
| **GSAP** | `https://github.com/greensock/GSAP` | `gsap@^3.15.1`, `@gsap/react@^2.1.2` | ScrollTrigger depth, `quickTo` curtain/cursor physics, preloader wipe |
| **React Bits** (deps) | `https://github.com/DavidHDev/react-bits` | `ogl@^1.0.11`, `motion@^12.16.0`, `lucide-react@^0.511.0`, `clsx@^2.1.1`, `tailwind-merge@^3.3.0` | Registry/copy-paste animated UI & shader primitives |
| **Vanta.js** | `https://github.com/tengbao/vanta` | `vanta@^0.5.24` + pinned `three@0.134.0` | Optional WebGL 3D background (pinned to r134 for compatibility) |
| **Core Stack** | Vite / React / Tailwind v4 | `react@^19.1.0`, `vite@^6.3.5`, `tailwindcss@^4.1.8`, `@tailwindcss/vite@^4.1.8` | App build & styling |

---

## 3. Inspiration & UX Principles
- **Portfolio Inspiration:** `https://abhijit-paul-portfolio.vercel.app/` *(not visited directly — user declined browser access)*
- **Reel Inspiration:** `https://www.instagram.com/reel/DgS9yN3SEMA/` by **`@charles.unemployed` (Charles Liu)** — 6 UX psychology principles adapted to `PAUL`:
  1. **Visual Hierarchy:** Massive full-width **`PAUL`** display typography spanning **behind** centered front-facing chest-up suit portrait cutout.
  2. **Hick's Law:** Minimal navigation (`AP.` + 4 links: `Work`, `Experience`, `Certs`, `Contact`) + 1 primary CTA button.
  3. **Von Restorff Effect:** Warm cream (`#f3efe6`) hero + deep obsidian (`#0e1015`) showcase bands + **one disciplined electric cobalt-blue (`#1d4ed8`) accent**.
  4. **Zeigarnik Effect (Interactive Mouse Curtain/Liquid Reveal):** Sweeping the cursor over the hero portrait peels open an organic masked trail revealing `hero-paul-cv-overlay.png` (pixel-aligned cobalt wireframe mesh), plus subtle GSAP sheer curtain parallax on hover/scroll.
  5. **Goal-Gradient Effect (Traffic-Light Preloader):** Sleek matte-black traffic-light housing tracking real asset loading (`RED → YELLOW → GREEN → page wipe`). Displays full sequence automatically if loading takes > 2–3s (and gracefully plays a quick cinematic beat on first session load) — scales automatically as assets are added to `src/data/portfolio.ts`.
  6. **Peak-End Rule:** Dramatic scroll finale (`finale-vision.png`) with bold resume telemetry (`9.2 CGPA · 95.95% F1 · <200ms · 1400+ CC · 300+ DSA`) flowing into a full-screen **Contact → Gmail Compose redirect** section.

---

## 4. Extracted Image Assets (`public/assets/`)
All 12 images from `paul-portfolio-assets.zip` are extracted (and optimized WebP + hero cutout versions go into `public/assets/optimized/`):
- `hero-paul-suit.png` (`864×1152`, 1.69 MB) → front-facing, chest-up suit portrait on uniform cream backdrop
- `hero-paul-cv-overlay.png` (`864×1152`, 1.80 MB) → pixel-aligned monochrome + cobalt wireframe mesh overlay
- `project-cinepass.png` (`1344×756`, 1.76 MB) → cinema seats + glowing cobalt distributed nodes
- `project-fintrack.png` (`1344×756`, 1.42 MB) → frosted-glass chart slabs + obsidian card + cobalt arc
- `project-railway-rust.png` (`1344×756`, 2.05 MB) → rail track splitting into HSV contour heatmap + bounding box
- `project-agricraft.png` (`1344×756`, 2.77 MB) → terraced green farmland + cobalt grid contour
- `cert-aws.png` (`1152×864`, 1.28 MB) → interlocking glass cloud cubes
- `cert-nvidia.png` (`1152×864`, 1.83 MB) → emerald-refracted crystal neural tensor lattice
- `cert-ibm-ml.png` (`1152×864`, 1.13 MB) → obsidian & cobalt spheres split by glass decision-boundary plane
- `cert-postgresql.png` (`1152×864`, 1.22 MB) → stacked smoked-glass cylinders with steel-blue light rings
- `cert-os.png` (`1152×864`, 1.71 MB) → anodized-aluminum microprocessor wafer
- `finale-vision.png` (`1344×756`, 1.78 MB) → moody misty railway vanishing point with cobalt horizon glow

---

## 5. Personal Profile & Verified Resume Data
- **Name:** Abhijit Paul (Display surname: `PAUL`)
- **Location:** Vijayawada, India
- **Phone:** `+91 8415972348`
- **Email:** `abhihijit101@gmail.com`
- **GitHub:** `https://github.com/ABHIJITPAUL-2004`
- **LinkedIn:** `https://linkedin.com/in/abhijit-paul-9a5b7b353`
- **LeetCode:** `https://leetcode.com/u/kl2400032519/` (`kl2400032519`)
- **CodeChef:** `abhijit_32519` (`1400+` rating)
- **DSA:** `300+` problems solved
- **Languages:** English, Hindi, Bengali, Japanese
- **Education:** KL University, Vijayawada — B.Tech in Computer Science & Engineering (`Aug 2024 – May 2028`), **CGPA: 9.2/10** (Sem 1: 9.9 peak)
  - Coursework: Data Structures & Algorithms, DBMS, OS, Computer Networks, Cloud Computing, Data Analytics, Full Stack, Microservices
- **Experience:**
  - **AI–ML Virtual Intern** — AICTE, Google for Developers & EduSkills (`June 2026 – Aug 2026`, Remote, Vijayawada, India)
    - Completed training in deep learning, computer vision, and end-to-end ML deployment.
    - Trained TensorFlow CNNs for image classification and developed TensorFlow Lite object detection solutions for edge deployment.
- **Technical Skills:**
  - Languages: `Java`, `Python`, `SQL`, `C`, `C++`, `JavaScript`
  - Frameworks: `Spring Boot`, `FastAPI`, `React`, `Node.js`, `TensorFlow`, `Scikit-learn`
  - Databases: `PostgreSQL`, `MongoDB`
  - Tools: `Git`, `GitHub`, `Docker`, `Linux`
  - Core: `DSA`, `REST APIs`, `DBMS`, `Machine Learning`, `Computer Vision`
- **Leadership, Research & Achievements:**
  - **Lead, Research & Development** — Startup Society, KL University (`Aug 2024 – Dec 2025`)
  - **Research Paper (under review):** *"Rust Detection in Railway Infrastructure Using Image Visualization and Deep Learning Techniques (2020–2026)"* — abstract submitted to an international conference through the KL University Honors Research Program.
  - **Team Leader, Smart India Hackathon** — National-level selection (`2025`)
  - **SAS BITATHON** — Credly Verified Badge (`2025`) *(Credly URL placeholder — add in `src/data/portfolio.ts`)*
  - **Visa 24-Hour AI Hackathon** at IIT Madras
  - **CodeChef rating 1400+**; solved **300+ DSA problems**
  - **Cambridge Linguaskill** — B2 proficiency
  - **Academic Excellence** — 9.9 CGPA in Semester 1 (9.2/10 overall)

---

## 6. Selected Projects (Exact User Selection)
Rule: *"provide vercel link if there is one and if not then direct github link"*

| Project | GitHub Repo(s) | Live / Vercel Link | Image Asset |
| :--- | :--- | :--- | :--- |
| **StackSave** | `https://github.com/ABHIJITPAUL-2004/stacksave` | `https://stacksave-mu.vercel.app` | `project-fintrack.webp` |
| **CinePass** *(backend)* | `https://github.com/ABHIJITPAUL-2004/Cinepass-Backend` | None (link GitHub) | `project-cinepass.webp` |
| **GriHom** *(both links)* | `https://github.com/ABHIJITPAUL-2004/GriHom` + `https://github.com/ABHIJITPAUL-2004/GriHom-Backend` | Check README / link both GitHub repos | `finale-vision.webp` or curated CSS+image treatment |
| **ReactFarm** | `https://github.com/ABHIJITPAUL-2004/ReactFarm` | Check README / GitHub fallback | `project-agricraft.webp` |
| **AgriCraft** | `https://github.com/ABHIJITPAUL-2004/AgriCraft` | Check README / GitHub fallback | `project-agricraft.webp` |
| **Doctor Appointment** | `https://github.com/ABHIJITPAUL-2004/Doctor-Appointment` | Check README / GitHub fallback | Curated editorial card using subtle CSS + existing assets |

*Also available if user ever wants to add back from GitHub:*
- `railway-rust-detection-comparative-study`: `https://github.com/ABHIJITPAUL-2004/railway-rust-detection-comparative-study` (`project-railway-rust.webp`)
- `Rusteez_CNN`: `https://github.com/ABHIJITPAUL-2004/Rusteez_CNN`
- `RustDetectionModel`: `https://github.com/ABHIJITPAUL-2004/RustDetectionModel`
- `Rusteez`: `https://github.com/ABHIJITPAUL-2004/Rusteez`
- `EXPENSE_REPORT`: `https://github.com/ABHIJITPAUL-2004/EXPENSE_REPORT`
- `ElderlyCare_Agent`: `https://github.com/ABHIJITPAUL-2004/ElderlyCare_Agent` (`https://elderly-care-agent.vercel.app`)
- `SmartINDIAhackathon`: `https://github.com/ABHIJITPAUL-2004/SmartINDIAhackathon`

---

## 7. Certifications & Verification Links
| Certification | Issuer & Date | Link | Image Asset |
| :--- | :--- | :--- | :--- |
| AWS Certified Cloud Practitioner | Amazon Web Services · Jul 2026 | *(Paste Credly/AWS badge URL in `src/data/portfolio.ts`)* | `cert-aws.webp` |
| Fundamentals of Deep Learning | NVIDIA DLI · Feb 2026 | `https://learn.nvidia.com/certificates?id=85IJM8mjSJKlhS0D_92eYA` | `cert-nvidia.webp` |
| IBM Intro to Machine Learning | IBM via Coursera · Oct 2025 | `https://www.coursera.org/account/accomplishments/specialization/0L6G59SFRP3B` | `cert-ibm-ml.webp` |
| PostgreSQL for Everybody | Univ. of Michigan via Coursera · Nov 2025 | `https://www.coursera.org/account/accomplishments/specialization/3CH28P1J9SU6` | `cert-postgresql.webp` |
| Introduction to Operating Systems | Coursera · Oct 2025 | `https://www.coursera.org/account/accomplishments/specialization/0G90LY7ESEHY` | `cert-os.webp` |

---

## 8. Contact Section Specification
- Zero backend / zero Replit required.
- Form fields: **Name**, **Email**, **Subject**, **Message**.
- On **Submit**, constructs a pre-filled **Gmail Compose URL** and opens it in a new tab:
  `https://mail.google.com/mail/?view=cm&fs=1&to=abhihijit101@gmail.com&su=<subject>&body=<name+email+message>`
- Plus fallback `mailto:` link + 1-click **Copy Email** button.

---

## 9. Build Status Tracker
- [x] Branch `feat/paul-awwwards-portfolio` created (`master` untouched; original HTML backed up at `legacy/index.html`)
- [x] All npm dependencies installed (0 vulnerabilities)
- [x] All 12 assets extracted to `public/assets/`
- [x] `CONTEXT.md` created & updated
- [x] Live README/Vercel link verification for selected 6 projects (`StackSave` live at `https://stacksave-mu.vercel.app`)
- [x] Hero transparent cutout + WebP optimization (`public/assets/optimized/`) — ~20 MB PNGs compressed down to ~1 MB WebP
- [x] Vite + React + Tailwind v4 config & legacy backup
- [x] Modular React app built:
  - `src/data/portfolio.js` (single source of truth for profile, projects, certs, achievements, preload manifest)
  - `src/components/TrafficLightPreloader.jsx` (real asset + font loader: RED → YELLOW → GREEN → GSAP curtain lift)
  - `src/components/Navbar.jsx` (Hick's-Law minimal nav + cobalt CTA)
  - `src/components/HeroSection.jsx` (cream canvas, giant `PAUL` text behind chest-up suit cutout, sheer curtain mouse ripple, pixel-aligned CV wireframe liquid cursor reveal)
  - `src/components/ProjectShowcase.jsx` (dedicated hero title cards with ScrollTrigger parallax for StackSave, CinePass, GriHom [both repos], ReactFarm, AgriCraft, Doctor Appointment)
  - `src/components/ExperienceSection.jsx` (AI–ML Virtual Intern, KL University Education, Honors Research Paper spotlight, Skills grid)
  - `src/components/AchievementsSection.jsx` (Startup Society R&D Lead, SIH National Selection, SAS BITATHON, Visa IIT Madras, CodeChef 1400+/300+ DSA, Academic 9.9 peak, Cambridge B2)
  - `src/components/CertificationsSection.jsx` (5 3D visual cards: AWS, NVIDIA DLI, IBM ML, PostgreSQL, OS)
  - `src/components/ContactSection.jsx` (Peak-End telemetry band + zero-backend Gmail Compose redirect form + default mailto fallback + copy email)
- [x] Production `npm run build` verified cleanly (`dist/index.html`, `dist/assets/index-CaRenCda.css` 48.61 kB, `dist/assets/index-Btk3KZKw.js` 424.43 kB)

## 10. Optional One-Line Additions Later (in `src/data/portfolio.js`)
- Paste **AWS Certified Cloud Practitioner** Credly/AWS badge URL into `CERTIFICATIONS[0].verifyUrl`
- Paste **SAS BITATHON** Credly URL into `ACHIEVEMENTS[1].link`
- To add more assets later: append them to `PROJECTS` / `CERTIFICATIONS` / `PRELOAD_ASSETS` and the Traffic-Light Preloader will automatically track them!
