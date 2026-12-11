# Abinash Selvam — Applied & Agentic AI / MLOps Portfolio

Personal engineering portfolio for **Abinash Selvam** — B.E. Computer Science & Engineering (Artificial Intelligence & Machine Learning) at **Government College of Technology (GCT), Coimbatore (Class of 2029)**, targeting **Applied / Agentic AI Engineer** and **MLOps** roles.

**Live Site:** https://abinashs2008-create.github.io/Portfolio-Abinash/

---

## Featured Systems

| System | Type | Summary & Stack | Links |
| :--- | :--- | :--- | :--- |
| **`ml-fastapi-pipeline`** | Open Source | Leak-free `scikit-learn` `ColumnTransformer` + FastAPI + Pydantic v2 + non-root Docker + `pytest` CI | [GitHub](https://github.com/abinashs2008-create/ml-fastapi-pipeline) |
| **`nifty-regime-engine`** | Live System | Daily 8:45 AM IST 4-state GMM Nifty 50 macro regime engine + mobile GitHub Pages dashboard | [GitHub](https://github.com/abinashs2008-create/nifty-regime-engine) · [Live Dashboard](https://abinashs2008-create.github.io/nifty-regime-engine/) |
| **`rag-eval-service`** | Open Source | Hybrid BM25 + TF-IDF RRF retrieval, prompt-injection & citation guardrails, offline eval harness (Recall@3, MRR, Abstention) with `--min-score` CI gate, FastAPI + non-root Docker | [GitHub](https://github.com/abinashs2008-create/rag-eval-service) |
| **Pure-AI YouTube Documentary Pipeline** | Private Repo / Architecture | End-to-end Gemini synthesis, deterministic FFmpeg A/V sync, circuit breakers, CI dry-run | Private Architecture |
| **Automated IPO Screener & Swing Filter** | Private Repo / Architecture | Google Apps Script workflow, NSE Emerge SME fallback, 22-test zero-dep `node --test` suite | Private Architecture |

---

## Architecture & Site Notes

- **Zero-Build Static Delivery:** Plain [index.html](index.html) and modular [scene3d.js](scene3d.js) served directly via GitHub Pages from `main` with no npm build pipeline or bundler.
- **Interactive 3D Neural Constellation (`scene3d.js`):**
  - Dynamically loads Three.js (`0.170.0`) via jsDelivr ESM CDN only when WebGL is supported and motion is enabled.
  - Renders an obsidian/blue/violet neural constellation (`#0b1120`, `#60a5fa`, `#38bdf8`, `#a78bfa`) with glowing nodes, connecting edges, pulsing data packets, and 4 interactive System Node pills (`ML Pipeline`, `Nifty Regime`, `RAG & Evals`, `AI Automation`) that smoothly scroll to and highlight their matching project cards.
  - Includes pixel-ratio capping (`<= 2`), `IntersectionObserver` offscreen pause, `prefers-reduced-motion` handling, passive non-blocking mobile touch drag (`touch-action: pan-y`), a `"3D: On / Off"` toggle pill, and a matching static SVG fallback whenever 3D is off or WebGL/CDN is unavailable.
- **Responsive UX & Metadata:** Split 2-column hero on desktop stacking cleanly on mobile (`<= 860px`), 3-flagship + 2-private balanced projects grid, accessible mobile navigation toggle (`<= 768px`), inline SVG `AS` favicon, canonical URL, and Open Graph / Twitter metadata.

---

## Local Preview

Because [index.html](index.html) loads [scene3d.js](scene3d.js) as a native ES module (`<script type="module">`), serve the repository over local HTTP rather than `file://`:

```bash
# Node.js
npx serve .

# Python 3
python -m http.server 8080
```

---

## Contact

- **Email:** [abinash.s2008@gmail.com](mailto:abinash.s2008@gmail.com)
- **GitHub:** [github.com/abinashs2008-create](https://github.com/abinashs2008-create)
