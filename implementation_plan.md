# Portfolio Upgrade Implementation Plan

## Goal Description

Upgrade [index.html](file:///c:/abinash_work/git/Portfolio-Abinash/index.html) and [README.md](file:///c:/abinash_work/git/Portfolio-Abinash/README.md) for **Abinash Selvam** (B.E. CSE — AI & ML, Government College of Technology, Coimbatore, Class of 2029), repositioning the portfolio for **Applied / Agentic AI Engineer & MLOps** roles while preserving the fast, zero-dependency, obsidian/blue dark-mode static architecture.

Key outcomes:
- Replace beginner/game-dev copy and Rock Paper Scissors cards with 4 production-oriented ML, quantitative macro, and fault-tolerant AI automation systems (with clickable GitHub / Live Dashboard links and clean `Private Repo / Architecture` badges).
- Reorganize Skills into 3 engineering pillars, eliminate the redundant Interests tag cloud and duplicate Currently Learning section, and consolidate 11 Microsoft Learn items + NPTEL Java into 3 crisp Credential cards.
- Fix `< 700px` navigation usability with an accessible, zero-dependency mobile menu toggle, add an inline SVG favicon and Open Graph metadata, document live site deployment in `README.md`, and verify visually at `390px` mobile and `1280px` desktop in the built-in browser.

---

## User Review Required

> [!IMPORTANT]
> **Section Consolidation & Ordering**:
> - The existing `#learning` ("Currently Learning") and `#interests` (tag cloud) sections will be removed; **NPTEL Java Programming** is folded into the new `#credentials` section alongside the two condensed Microsoft Learn cards, and **Python** is represented across Skills and Projects.
> - Section flow will prioritize shipped systems right after About: `Hero` → `About` → `Projects` → `Skills` → `Credentials` → `Education` → `Contact` (nav links updated to match, replacing `Achievements` with `Credentials`).
> - Note on `og:image`: To preserve the zero-external-asset static site constraint, Open Graph metadata will include `og:title`, `og:description`, `og:type`, `og:url`, `og:site_name`, and `twitter:card` (`summary`) without creating a separate PNG social card unless you want one added later.
> - Note on local preview for browser verification: `python.exe` is unavailable in this environment, whereas `node` (`v26.15.0`) is installed. Verification will use a temporary local Node static HTTP server (`127.0.0.1`) during built-in browser inspection and clean it up immediately afterward.

---

## Architecture Overview

```mermaid
flowchart TD
    Nav["Sticky Nav (Desktop Links + Accessible Mobile Toggle <= 768px)"]
    Hero["Hero (Role Target, Tight Copy, View Projects / GitHub / Contact CTAs)"]
    About["About (Applied & Agentic AI / MLOps Focus, GCT '29)"]
    Projects["Projects (2x2 Grid: 2 Public Repos + 2 Private Architecture Cards)"]
    Skills["Skills (3 Pillars: ML & AI Engineering, Backend & MLOps, Automation & Data)"]
    Credentials["Credentials (3 Cards: Azure AI & Fabric, Security & Compliance, NPTEL Java)"]
    Education["Education (GCT Coimbatore, B.E. CSE AI & ML, Class of 2029)"]
    Contact["Contact (Email & GitHub Links)"]

    Nav --> Hero --> About --> Projects --> Skills --> Credentials --> Education --> Contact
```

---

## Proposed Changes

### Portfolio Static Site (`index.html`)

#### [MODIFY] [index.html](file:///c:/abinash_work/git/Portfolio-Abinash/index.html)

1. **Head Metadata, Inline SVG Favicon & Open Graph Tags**
   - Update `<title>` to `Abinash Selvam | Applied & Agentic AI Engineer · MLOps` and tighten `<meta name="description">`.
   - Add `<meta name="theme-color" content="#0b1120">` and `<link rel="canonical" href="https://abinashs2008-create.github.io/Portfolio-Abinash/">`.
   - Add inline SVG favicon (`data:image/svg+xml`) matching the `#0b1120` obsidian background, `#263247` border, and `#60a5fa` primary blue accent (`AS` monogram).
   - Add Open Graph (`og:type`, `og:site_name`, `og:title`, `og:description`, `og:url`) and Twitter Card (`twitter:card`, `twitter:title`, `twitter:description`) tags.

   ```html
   <link rel="icon" type="image/svg+xml"
     href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%230b1120'/%3E%3Crect x='2' y='2' width='60' height='60' rx='12' fill='none' stroke='%23263247' stroke-width='3'/%3E%3Ctext x='32' y='41' text-anchor='middle' font-family='system-ui,sans-serif' font-size='26' font-weight='700' fill='%2360a5fa'%3EAS%3C/text%3E%3C/svg%3E">
   <meta name="theme-color" content="#0b1120">
   <link rel="canonical" href="https://abinashs2008-create.github.io/Portfolio-Abinash/">
   <meta property="og:type" content="website">
   <meta property="og:site_name" content="Abinash Selvam">
   <meta property="og:title" content="Abinash Selvam | Applied &amp; Agentic AI Engineer · MLOps">
   <meta property="og:description" content="B.E. CSE (AI &amp; ML) at GCT Coimbatore (Class of 2029). Shipping leak-free ML services, automated quantitative macro engines, and fault-tolerant AI pipelines.">
   <meta property="og:url" content="https://abinashs2008-create.github.io/Portfolio-Abinash/">
   <meta name="twitter:card" content="summary">
   <meta name="twitter:title" content="Abinash Selvam | Applied &amp; Agentic AI Engineer · MLOps">
   <meta name="twitter:description" content="Applied &amp; Agentic AI Engineer · MLOps — ML inference APIs, automated quant pipelines, and resilient AI systems.">
   ```

2. **Responsive Navigation & Mobile Menu Toggle**
   - Preserve sticky obsidian glass `<nav>` and existing color tokens (`--bg`, `--card`, `--card-light`, `--border`, `--text`, `--muted`, `--primary`, `--secondary`, `--accent`, `--success`).
   - Replace the hidden mobile `.nav-links { display: none; }` anti-pattern with a hamburger button (`.nav-toggle`, `aria-expanded="false"`, `aria-controls="primary-nav"`, `aria-label="Toggle navigation menu"`) visible at `max-width: 768px`.
   - When toggled open, `#primary-nav` renders as a full-width dropdown directly under the sticky navbar with `44px+` touch targets, closing automatically on link click, `Escape` key press, or viewport resize above `768px`.
   - Add a tiny (<25 lines) vanilla inline `<script>` at the bottom of `<body>` (plus clean `:focus-visible` outlines and `overflow-x: clip` safeguards so mobile never overflows horizontally).

3. **Hero & About Tightening**
   - **Hero**:
     - Eyebrow (`.hello`): `B.E. CSE (AI & ML) · GCT COIMBATORE ’29`
     - `<h1>`: `Abinash <span>Selvam</span>`
     - `.hero-role`: `Applied & Agentic AI Engineer · MLOps`
     - `.hero-description`: Tighten to focus on shipping leak-free ML inference services, scheduled quantitative macro engines, and fault-tolerant AI pipelines with strong schema contracts and CI testing.
     - `.buttons`: Add a direct **GitHub** button alongside **View Projects** and **Contact Me**:
       - `View Projects` (`#projects`, `.btn-primary`)
       - `GitHub` (`https://github.com/abinashs2008-create`, `target="_blank" rel="noopener noreferrer"`, `.btn-outline`, inline GitHub SVG mark)
       - `Contact Me` (`#contact`, `.btn-outline`)
   - **About**:
     - Remove all "game development / visual programming" filler.
     - Concise 2-paragraph summary highlighting Abinash Selvam (`Government College of Technology, Coimbatore`, `Class of 2029`), targeting **Applied / Agentic AI Engineer & MLOps** roles, focused on production-style ML pipelines, automated market regime detection, circuit-broken AI workflows, and deterministic testing.

4. **Projects Section (`#projects`) — 4 Real Systems**
   - Update `.project` cards to flex columns (`display: flex; flex-direction: column;`) so the footer action row aligns uniformly across each 2-column desktop row and stacks cleanly at 1 column on mobile (`<= 768px`).
   - Add `.project-header` (number + status/visibility pill) and `.project-actions` / `.btn-sm` styles for clickable links and private architecture badges:
     - **01 · `ml-fastapi-pipeline`** (Public Repo)
       - Tech: `Python • scikit-learn • FastAPI • Pydantic v2 • Docker • pytest CI`
       - Highlights: Leak-free `ColumnTransformer` preprocessing & model pipeline, strict Pydantic v2 request/response validation over FastAPI, non-root hardened Docker image, and automated `pytest` CI verification.
       - Action: Clickable `GitHub` button → `https://github.com/abinashs2008-create/ml-fastapi-pipeline`.
     - **02 · `nifty-regime-engine`** (Public Repo + Live Dashboard)
       - Tech: `Python • 4-State GMM • Quant Macro • GitHub Actions • GitHub Pages`
       - Highlights: Automated daily 8:45 AM IST 4-state Gaussian Mixture Model (GMM) macro regime engine for Nifty 50, scheduled workflow execution, and mobile-responsive GitHub Pages dashboard.
       - Actions: Clickable `GitHub` button → `https://github.com/abinashs2008-create/nifty-regime-engine` + clickable `Live Dashboard` button → `https://abinashs2008-create.github.io/nifty-regime-engine/`.
     - **03 · End-to-End Pure-AI YouTube Documentary Pipeline** (`Private Repo / Architecture`)
       - Tech: `Gemini API • FFmpeg • Python • Circuit Breakers • CI Dry-Run`
       - Highlights: Autonomous script-to-video pipeline powered by Gemini, deterministic FFmpeg A/V synchronization, API circuit breakers for fault tolerance, and CI dry-run verification without external API spend.
       - Footer badge: Non-clickable `Private Repo / Architecture` indicator.
     - **04 · Automated IPO Screener & Swing Filter** (`Private Repo / Architecture`)
       - Tech: `Google Apps Script • JavaScript • NSE Emerge SME • node --test`
       - Highlights: Automated IPO screening and swing-trade filtering on Google Apps Script with resilient NSE Emerge SME fallback parsing and a 22-test zero-dependency `node --test` test suite.
       - Footer badge: Non-clickable `Private Repo / Architecture` indicator.

5. **Skills Section (`#skills`) — 3 Sharp Pillars**
   - Change `.skills-grid` to `grid-template-columns: repeat(3, minmax(0, 1fr))` on desktop (collapsing to `1fr` on `<= 820px`), each card displaying a pillar title, concise focus summary, and compact tech pill list:
     1. **ML & AI Engineering**: `scikit-learn`, `ColumnTransformer` leak-free pipelines, Gaussian Mixture Models (GMM), Gemini API agentic workflows, feature engineering, model evaluation.
     2. **Backend & MLOps**: `FastAPI`, `Pydantic v2`, `Python`, non-root `Docker`, `pytest` & `node --test` CI, GitHub Actions, typed API contracts.
     3. **Automation & Data**: `Google Apps Script`, `FFmpeg` A/V pipelines, circuit breakers, scheduled IST quant pipelines, NSE data fallback ingestion, `Java` (OOP & DSA).

6. **Credentials (`#credentials`) & Education (`#education`)**
   - Remove `#learning` and `#interests` completely.
   - Replace the 11-item Microsoft Learn list + standalone NPTEL box with a 3-column `.credentials-grid` (`repeat(3, minmax(0, 1fr))`, `1fr` on `<= 820px`) containing 3 crisp cards:
     1. **Azure AI Agents & Fabric Real-Time Intelligence** — `Microsoft Learn` (`COMPLETED`): Consolidates Azure AI applications & agents, Microsoft Fabric Real-Time Intelligence, AI Fluency, and Copilot developer workflows.
     2. **Security & Compliance Fundamentals** — `Microsoft Learn` (`COMPLETED`): Consolidates Microsoft Security Copilot deployment/operations, core cybersecurity principles, Microsoft security solutions, and security/compliance/identity foundations.
     3. **NPTEL Java Programming** — `NPTEL / IIT` (`IN PROGRESS`): Strengthening object-oriented design, core Java APIs, and algorithmic problem solving alongside B.E. coursework.
   - Update **Education (`#education`)** timeline card to explicitly include `Class of 2029` under `Government College of Technology (GCT), Coimbatore`.

7. **Contact & Footer**
   - Tighten Contact copy around Applied AI, Agentic Systems, and MLOps engineering internships/collaborations.
   - Keep `abinash.s2008@gmail.com` and `https://github.com/abinashs2008-create`, and update footer text cleanly (`© 2026 Abinash Selvam · Built with semantic HTML, CSS & zero dependencies.`).

---

### Repository Documentation (`README.md`)

#### [MODIFY] [README.md](file:///c:/abinash_work/git/Portfolio-Abinash/README.md)
- Replace the placeholder `# Portfolio-Abinash` heading with structured documentation covering:
  - Live portfolio URL (`https://abinashs2008-create.github.io/Portfolio-Abinash/`) and GitHub Pages deployment notes (static `index.html`, zero build step, zero runtime dependencies).
  - Profile summary (Abinash Selvam — B.E. CSE AI & ML, GCT Coimbatore '29, Applied/Agentic AI Engineer & MLOps).
  - Featured systems overview (`ml-fastapi-pipeline`, `nifty-regime-engine`, and private AI/automation architectures).
  - Technical highlights (obsidian/blue CSS design tokens, accessible mobile menu toggle, inline SVG favicon, Open Graph metadata).
  - Local preview instructions (`index.html` direct open or static server such as `npx serve` / `python -m http.server`).

---

## Verification Plan

### Automated & Static Checks
1. Inspect `index.html` for valid HTML structure, zero external JS/CSS frameworks, verified outbound URLs (`ml-fastapi-pipeline`, `nifty-regime-engine`, live dashboard, GitHub profile, `mailto:`), presence of Open Graph tags, and inline SVG favicon.
2. Check responsive overflow and interactive mobile menu state programmatically in headless/webview DOM via the built-in browser.

### Built-in Browser Visual Verification (390px & 1280px)
1. Start a temporary Node static HTTP server serving `c:\abinash_work\git\Portfolio-Abinash` on `127.0.0.1` (outside sandbox so the built-in browser can reach `localhost`, then terminate immediately after verification).
2. Invoke the `browser` subagent to open the live local server URL and verify:
   - **Desktop (`1280x800` / `1280px` width)**:
     - Verify `document.documentElement.scrollWidth <= window.innerWidth` (zero horizontal overflow).
     - Inspect Hero (including new GitHub CTA), 2×2 Projects grid with clickable buttons and `Private Repo / Architecture` badges, 3-pillar Skills grid, 3-card Credentials grid, Education, and Contact.
     - Capture full-page/above-the-fold desktop screenshots.
   - **Mobile (`390x844` / `390px` width)**:
     - Verify `document.documentElement.scrollWidth <= window.innerWidth` (zero horizontal overflow) both with mobile menu closed and with mobile menu opened.
     - Click the mobile menu toggle button, verify nav links appear and `aria-expanded` toggles to `"true"`, click a section link to confirm smooth navigation and auto-close.
     - Capture mobile viewport screenshots (hero + opened mobile nav + projects/skills).
3. Inspect captured screenshots in the walkthrough and verify zero visual regressions or clipping.
