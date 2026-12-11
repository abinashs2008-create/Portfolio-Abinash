# 3D Neural Constellation Hero & `rag-eval-service` Implementation Plan

## Goal Description

Upgrade `Portfolio-Abinash` ([index.html](file:///c:/abinash_work/git/Portfolio-Abinash/index.html), new modular [scene3d.js](file:///c:/abinash_work/git/Portfolio-Abinash/scene3d.js), and [README.md](file:///c:/abinash_work/git/Portfolio-Abinash/README.md)) with an interactive Three.js **3D Neural Constellation Hero** and add the **`rag-eval-service`** project and skills, while preserving the zero-build-step, GitHub Pages-compatible dark-mode obsidian/blue/violet design.

---

## User Review Required

> [!IMPORTANT]
> **Key Design & Architecture Choices**:
> 1. **Three.js ESM Delivery**: [scene3d.js](file:///c:/abinash_work/git/Portfolio-Abinash/scene3d.js) will dynamically import Three.js (`0.170.0`) from jsDelivr (`https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js`) only when 3D is active and WebGL is supported — requiring zero npm/bundler tooling and zero network fetch when `prefers-reduced-motion: reduce` is active or WebGL is absent.
> 2. **Projects Grid Balance (5 Cards)**: Desktop (`> 960px`) renders **Row 1** as a 3-column flagship grid (`ml-fastapi-pipeline`, `nifty-regime-engine`, `rag-eval-service`) and **Row 2** as a 2-column private systems grid (`Pure-AI YouTube Documentary Pipeline`, `Automated IPO Screener & Swing Filter`) aligned to the exact `1050px` container edges; mobile (`<= 960px`) stacks cleanly in 1 column.
> 3. **System Node Mapping**: Clicking the 4 floating System Nodes scrolls smoothly and applies a 1.8s highlight pulse to:
>    - `ML Pipeline` → `ml-fastapi-pipeline`
>    - `Nifty Regime` → `nifty-regime-engine`
>    - `RAG & Evals` → `rag-eval-service`
>    - `AI Automation` → `End-to-End Pure-AI YouTube Documentary Pipeline`
> 4. **Mobile Hero Readability**: On mobile (`<= 860px`), a protective dark scrim keeps hero text/CTAs sharp while reserving a lower interactive constellation stage inside `.hero` (`touch-action: pan-y`) so touch dragging never blocks vertical scrolling or overlaps typography.

---

## Architecture Overview

```mermaid
flowchart TD
    HTML["index.html (Hero + 3D Toggle + Tooltip Layer + 5-Card Projects)"]
    Module["scene3d.js (ES Module)"]
    Guard["Guardrails: WebGL Check + prefers-reduced-motion + Toggle Pill"]
    CDN["Three.js r170 ESM (cdn.jsdelivr.net)"]
    Scene["Neural Constellation: ~65 Embedding Nodes + Edges + Pulsing Data Packets"]
    Nodes["4 Interactive System Nodes + 2D Projected HTML Tooltips"]
    IO["IntersectionObserver (Auto-Pause Offscreen)"]

    HTML --> Module
    Module --> Guard
    Guard -- "Enabled & WebGL Ready" --> CDN
    CDN --> Scene
    Scene --> Nodes
    Scene --> IO
    Nodes -- "Click / Tap" --> HTML
```

---

## Proposed Changes

### 3D Neural Constellation Module

#### [NEW] [scene3d.js](file:///c:/abinash_work/git/Portfolio-Abinash/scene3d.js)

Create a self-contained ES module exporting/running hero 3D initialization with the following architecture:

1. **Accessibility & Fallback Guardrails**
   - Query `#hero`, `#hero-3d-layer`, `#hero-tooltips`, and `#scene-toggle`.
   - Check `window.matchMedia("(prefers-reduced-motion: reduce)")` and probe `webgl2` / `webgl` context support.
   - If WebGL is unavailable, hide the canvas layer, preserve the obsidian radial gradient background, set `#scene-toggle` to `3D: Unavailable` (`disabled`, `aria-pressed="false"`), and exit without errors.
   - If `prefers-reduced-motion: reduce` matches on load, default `#scene-toggle` to `3D: Off` (`aria-pressed="false"`), avoiding continuous animation unless the user manually toggles `3D: On`.

2. **Three.js Scene & Constellation Geometry**
   - Dynamically load `https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js` on activation (wrapped in `try / catch` for graceful offline/network failure).
   - Configure `THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" })` with `renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))` and `ResizeObserver` sizing.
   - Build a cohesive 3D neural constellation matching `#0b1120` / `#60a5fa` / `#38bdf8` / `#a78bfa`:
     - **~65 embedding nodes** (`THREE.Points` with procedural radial-glow `CanvasTexture`) distributed in a 3D spherical manifold, shifted right on wide viewports (`width >= 900`) and shifted below the hero copy on narrow mobile (`width < 900`).
     - **Connecting neural edges** (`THREE.LineSegments` connecting k-nearest neighbors within distance threshold, subtle vertex-color gradient between `#60a5fa`, `#38bdf8`, and `#a78bfa` at low opacity).
     - **Pulsing data packets** (~18 glowing particles traveling continuously along edge pairs from start node to target node).
     - **4 Highlighted System Nodes** (`ML Pipeline`, `Nifty Regime`, `RAG & Evals`, `AI Automation`): distinct glowing core + outer ring mesh, raycasted hover detection, and frame-synced 2D screen projection (`vector.project(camera)`) updating 4 floating HTML `<button>` tooltip pins in `#hero-tooltips`.

3. **Interaction, Parallax & Lifecycle**
   - **Desktop mouse parallax**: Smooth damped target offset from `pointermove` (`pointerType === "mouse"`), keeping `passive: true`.
   - **Mobile touch drag**: Gentle horizontal/rotational impulse on `touchstart` / `touchmove` (`{ passive: true }`) paired with `touch-action: pan-y` in CSS so vertical page scrolling is never blocked.
   - **Tooltip click / keyboard activation**: Smoothly scrolls (`scrollIntoView({ behavior: "smooth", block: "center" })`) to the target project card (`#project-ml-fastapi`, `#project-nifty-regime`, `#project-rag-eval`, `#project-doc-pipeline`) and triggers a temporary `.is-highlighted` CSS pulse ring (`1800ms`).
   - **IntersectionObserver & Visibility Pause**: Automatically pauses `requestAnimationFrame` when `.hero` exits viewport (`threshold: 0.05`) or `document.hidden` is true, and resumes cleanly when visible.
   - **3D On/Off Toggle**: Clicking `#scene-toggle` cleanly pauses/hides the WebGL canvas + tooltips (`3D: Off`) or initializes/resumes rendering (`3D: On`), updating `aria-pressed`.

---

### Portfolio Page & Projects / Skills Upgrade

#### [MODIFY] [index.html](file:///c:/abinash_work/git/Portfolio-Abinash/index.html)

1. **Hero 3D Layer, Readability Scrim & Toggle Pill**
   - Make `.hero` `position: relative; overflow: hidden;` with:
     - `#hero-3d-layer` (`position: absolute; inset: 0; z-index: 1; touch-action: pan-y;`) hosting the Three.js `<canvas>` and `#hero-tooltips`.
     - Subtle `.hero-scrim` gradient (`z-index: 2; pointer-events: none;`) keeping hero typography high-contrast over the constellation.
     - `.hero-content` (`position: relative; z-index: 3;`) with a compact `"3D: On"` / `"3D: Off"` toggle pill (`#scene-toggle`) alongside/below the hero CTA buttons, plus a responsive `.hero-constellation-slot` spacer on `< 900px` mobile so the 3D nodes & tooltips sit cleanly below the buttons without text overlap.
     - Add `<script type="module" src="./scene3d.js"></script>` at the end of `<body>`.

2. **Projects Section (`#projects`) — 5 Balanced Cards (3 Flagship + 2 Private)**
   - Replace `.projects` with `.projects-flagship` (3-column grid on `> 960px`, `1fr` on `<= 960px`) and `.projects-private` (2-column grid on `> 768px`, `1fr` on `<= 768px`).
   - Add IDs `#project-ml-fastapi`, `#project-nifty-regime`, `#project-rag-eval`, `#project-doc-pipeline`, `#project-ipo-screener` and `.project.is-highlighted` pulse styling.
   - Insert **Project 03: `rag-eval-service`** in `.projects-flagship`:
     - Badge: `Open Source`
     - Tech: `Python • FastAPI • Hybrid BM25 + TF-IDF RRF • Guardrails • Docker • Eval CI`
     - Bullets:
       - Hybrid BM25 + TF-IDF Reciprocal Rank Fusion (RRF) retrieval paired with prompt-injection & citation guardrails.
       - Automated offline evaluation harness tracking Recall@3, MRR, and Abstention enforced by a `--min-score` CI gate.
       - Production FastAPI service packaged in a hardened non-root Docker container.
     - Link button: `GitHub Repo` → `https://github.com/abinashs2008-create/rag-eval-service`
   - Renumber the two private cards cleanly to `SYSTEM 04` and `SYSTEM 05` inside `.projects-private` (keeping their `Private Repo / Architecture` label cleanly without duplicate identical pills).

3. **Skills Update (`#skills`)**
   - Add `Hybrid RAG`, `BM25 / RRF`, and `LLM Evals & Guardrails` pills to the **ML & AI Engineering** card and update its summary to cover hybrid retrieval & offline LLM evaluation.

---

### Documentation

#### [MODIFY] [README.md](file:///c:/abinash_work/git/Portfolio-Abinash/README.md)

- Add `rag-eval-service` to the **Featured Systems** table (`https://github.com/abinashs2008-create/rag-eval-service`).
- Document the modular [scene3d.js](file:///c:/abinash_work/git/Portfolio-Abinash/scene3d.js) architecture (Three.js ESM CDN, interactive System Nodes, `IntersectionObserver` auto-pause, `prefers-reduced-motion`, WebGL fallback, `3D: On / Off` toggle).
- Clarify in **Local Preview** that serving over HTTP (`npx serve .` / `node` / `python -m http.server`) is recommended so `<script type="module">` loads [scene3d.js](file:///c:/abinash_work/git/Portfolio-Abinash/scene3d.js) without `file://` CORS restrictions.

---

## Verification Plan

### Local Static Server & Browser Verification
1. Serve the repository locally with Node.js on `http://127.0.0.1:4173/`.
2. Inspect in the built-in browser at **1280×800 desktop** and **390×844 mobile**:
   - Confirm zero console errors and zero failed network requests (verifying `scene3d.js` and Three.js ESM load cleanly with HTTP 200).
   - Confirm the WebGL `<canvas>` inside `#hero-3d-layer` has non-zero dimensions and renders visibly without obscuring hero text/buttons.
   - Verify the 4 interactive System Node tooltips (`ML Pipeline`, `Nifty Regime`, `RAG & Evals`, `AI Automation`) render cleanly; click/tap a node to confirm smooth scroll and `.is-highlighted` card highlight.
   - Test the `"3D: On / Off"` toggle pill (`aria-pressed` switches cleanly and toggles canvas visibility) and mobile menu toggle at `390px`.
   - Verify **zero horizontal overflow** (`width <= viewportWidth`, horizontal wheel scroll remains `x = 0`) across both `1280px` and `390px` viewports, including all 5 project cards (`3` flagship top + `2` private bottom on desktop; single-column stack on mobile).
   - Capture desktop and mobile verification screenshots and document results in `walkthrough.md`.
