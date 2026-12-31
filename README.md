# Yifan (Jason) Yu — Applied AI Engineer

Sydney, Australia · Open to AI/ML engineering roles · Australian citizen (dual Australian/Taiwanese passports), full work rights in Australia and Taiwan · Open to global remote roles and relocation

**[View the live site](https://jason-resume-brown.vercel.app)** · **[Download CV (PDF)](resume/Yifan_Yu_Resume.pdf)** · [LinkedIn](https://www.linkedin.com/in/yifan-yu-3162902ab/) · [GitHub](https://github.com/jason660519)

This repository is the source of my personal resume and portfolio site, deployed on Vercel in English, Traditional Chinese and Simplified Chinese.

## In 30 seconds

- I design and ship AI systems end to end: architecture, backend, UI, CI/CD and deployment — from multi-agent orchestration to AIYO, a point-cloud site-modelling / CAD / 3D feasibility toolchain with measured, source-traced outputs (400+ tests, visual diffs in CI).
- Google Cloud Professional Cloud Architect and HashiCorp Terraform Certified Associate (2024).
- 20+ years in property, construction and structural design before moving into AI, so I build tools for domains I have worked in.

## Selected projects

| Project | What it is | Stack |
|---|---|---|
| [AIYO](https://aiyo-site.vercel.app) · [case study](https://jason-resume-brown.vercel.app/property-feasibility-analysis.html) | Turns a street address into a development feasibility study: point-cloud site model, CAD drawing set and interactive 3D viewer | Python, uv, JSON Schema, Three.js, GitHub Actions |
| [Hivewire — Agent Swarm Harness](https://github.com/jason660519/Hivewire-Agent-Swarm-Harness) | Agent co-routing and egress benchmarking (working wedge, 87 offline tests; full event-sourced harness designed, labelled roadmap), routed across Anthropic, OpenAI, Gemini and local models | LiteLLM, AG-UI protocol, FastAPI, SSE |
| [Project Manager](https://github.com/jason660519/Project-Manager) | Engineering dashboard that normalises specs and dispatches work to local IDEs and AI agents | Tauri, TypeScript |
| [Proxy-Crawler-System](https://github.com/jason660519/Proxy-Crawler-System) | Observable crawling platform with a rotating proxy pool and HTML-to-Markdown API | FastAPI, Python, metrics |
| [Car & Robotic Arm](https://github.com/jason660519/Car-and-Robotic-Arm) | Computer-vision robotics on Raspberry Pi 5, verified on hardware: camera calibration, undistortion, AprilTag/ChArUco metric pose, sonar mapping | PyTorch, YOLO, IMX500 |
| [Owner Property Management AI SPA](https://github.com/jason660519/Owner-Property-Management-AI-SPA) | Property management PWA with a Rust desktop rebuild | Next.js, Rust, Tauri |

Private work (SayDo voice-to-action desktop app, PocketPals student wellbeing app) is available for a walkthrough on request.

## Skills

- **AI and agents:** multi-agent orchestration, LiteLLM routing, AG-UI, LangChain, n8n, Dify; OpenAI, Anthropic Claude, Google Gemini, Ollama
- **Backend:** Python (FastAPI, Pydantic, uv), TypeScript, REST and SSE streaming
- **Cloud and DevOps:** GCP, AWS, Azure, Terraform, Docker Compose, Kubernetes, GitHub Actions
- **ML and vision:** PyTorch, YOLO, camera calibration, pose estimation, on-device inference

- **3D, BIM and CAD:** point-cloud site modelling, Autodesk Revit, Tekla + ETABS, AutoCAD, SolidWorks, Pix4D/OpenDroneMap drone mapping, Three.js
- **Data:** PostgreSQL, MySQL, MongoDB, Supabase; crawling, ETL and observability
- **Frontend and desktop:** React, Next.js, Vue, Expo / React Native, Tauri (Rust)
- **Practice:** spec-driven development, TDD, CI/CD, statistical process control

## Certifications

Google Cloud Professional Cloud Architect (2024) · HashiCorp Terraform Certified Associate (2024) · GitHub Actions (2024) · CCIM (Certified Commercial Investment Member) · CRS (Certified Residential Specialist). Full list on the [certificates page](https://jason-resume-brown.vercel.app/certificates.html).

## About this site

A static site (HTML, CSS, vanilla JavaScript) in three languages, built from the iPortfolio template and deployed on Vercel.

| Page | File |
|---|---|
| Home (English) | [`index-en.html`](index-en.html) |
| Home (Traditional / Simplified Chinese) | [`index-zh.html`](index-zh.html), [`index-zh-hans.html`](index-zh-hans.html) |
| AIYO case study | [`property-feasibility-analysis.html`](property-feasibility-analysis.html) |
| Certificates | [`certificates.html`](certificates.html) |
| CV | [`resume/`](resume/) |

Run it locally:

```bash
python3 -m http.server 8000
# open http://localhost:8000/
```

Design notes and the theme spec are in [`docs/`](docs/).
