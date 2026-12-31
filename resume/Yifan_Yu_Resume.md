# Yifan (Jason) Yu
**AI/ML Engineer — 3D site modelling, BIM/CAD and multi-agent systems**

Sydney, Australia | +61 405 142 777 | a0405142777@gmail.com
github.com/jason660519 | jason-resume-brown.vercel.app | linkedin.com/in/yifan-yu-3162902ab
Australian citizen (dual Australian/Taiwanese passports) — full work rights in Australia and Taiwan; open to global remote roles and relocation.

## Summary
AI/ML engineer and Google Cloud Professional Cloud Architect who designs and ships systems end to end — architecture, backend, UI, CI/CD and deployment. Current focus: AIYO, an address-to-site-model/CAD/3D toolchain built on drone imagery and point clouds with measured, source-traced outputs; multi-agent/LLM systems routed across Anthropic, OpenAI, Gemini and local models; and computer-vision robotics on real hardware. Background spanning civil/structural design, 3D steel design, robotics operation and two decades in property — I build tools for domains I have worked in, and I measure before I claim.

## Core strengths for this role
- **AI / agents:** Multi-agent orchestration, LiteLLM routing, AG-UI/MCP, LangChain, n8n, Dify; OpenAI GPT-4V, Anthropic Claude, Google Gemini, Ollama/local models
- **3D / BIM / CAD:** Point-cloud site modelling, Revit, Tekla + ETABS, AutoCAD, SolidWorks, Pix4D/OpenDroneMap drone mapping, Three.js viewer, CAD generation
- **Backend / data:** Python (FastAPI, Pydantic, uv), TypeScript, REST + SSE; PostgreSQL, MySQL, MongoDB, Supabase; crawling/ETL and observability
- **Cloud / DevOps:** GCP, AWS, Azure, Terraform, Docker Compose, Kubernetes, GitHub Actions CI/CD; hybrid cloud
- **ML / vision:** PyTorch, YOLO, OpenCV, camera calibration, AprilTag/ChArUco pose, on-device inference (IMX500)

## Selected projects — things that run

### AIYO — address-to-site-model, CAD and 3D feasibility toolchain
*Python, uv, JSON Schema, Three.js, GitHub Actions | github.com/jason660519/AIYO*
- Turns a street address into a georeferenced existing-site model, tested development options, a CAD drawing set and an interactive 3D model for New South Wales sites.
- Drone imagery and point clouds become a single JSON site model validated against a published schema; poles, street trees and neighbouring roofs are extracted from the point cloud and checked against the NSW cadastre, with true-north/grid-convergence correction and explicit datum transforms.
- One data model drives both outputs so they cannot drift apart: a 79-sheet CAD register rendered to SVG (plans, elevations, sections, parking and compliance checks) and a browser 3D viewer with sun studies, section cuts, layer toggles and parking/access animations; clash conflicts are reported as failures.

### Hivewire — agent co-routing and egress benchmarking
*Python, FastAPI, LiteLLM, AG-UI, MCP, SSE | github.com/jason660519/Hivewire-Agent-Swarm-Harness*
- Working co-routing wedge: an MCP tool server that routes web fetches through a selected egress pool by region/session profile, with an SSRF guard re-validated on every redirect hop; plugs into AG-UI/MCP runtimes without code changes.
- Benchmarks egress pools on success/block rate, latency and cost per successful fetch under one methodology, appending every run to a JSONL dataset and rendering an evidence package and HTML report; operations console shown on real egress data (500 requests, 238 exit IPs, 91% success).

### Car & Robotic Arm — computer-vision robotics on real hardware
*Raspberry Pi 5, IMX500 AI camera, Python, OpenCV, PyTorch/YOLO | github.com/jason660519/Car-and-Robotic-Arm*
- Reconstructed the undocumented NeZha driver-board command set from three vendor SDKs (Arduino, STM32, C51) and reimplemented it in Python over the Pi's hardware I2C; verified communication, motor mapping and a first low-speed ground run on the physical robot.
- Verified IMX500 camera intrinsics, undistortion and still capture; AprilTag metric pose and five-frame ChArUco + AprilTag room pose with outlier rejection and JSON output.

### Proxy-Crawler-System (JasonSpider) — observable data infrastructure
*FastAPI, Python, ETL, metrics | github.com/jason660519/Proxy-Crawler-System*
- Observable crawling platform combining modular crawlers, an intelligent rotating proxy pool and HTML-to-Markdown conversion behind an API service with live metrics.

## Experience

### AI Freelancer / AI Systems Engineer — 2024 – Present
Design and ship AI systems end to end — architecture, backend, UI, CI/CD and deployment — across multi-agent orchestration, LLM/vision-language APIs (OpenAI GPT-4V, Anthropic Claude, Google Gemini, local models via Ollama/LiteLLM), FastAPI services, desktop/web apps and computer-vision robotics. Selected projects above; code is public on GitHub where it can be.

### Structural Designer, Machine & Robotics Operator — Cullen Steel, Australia — 2022 – 2023
3D steel structural design; machine and robotics coding and operation. CAD/BIM toolset across my career: Autodesk Revit, Tekla + ETABS, AutoCAD, SolidWorks; ABB Robotics RAPID.

### Commercial Real Estate Consultant, Marketing Specialist & Investor — Australia — 2014 – 2021
Vertical Studio (2017–2021) and Sincere Real Estate (2014–2017): client advisory, feasibility and market analysis, marketing campaigns and investment. CCIM and CRS credentialed.

### Real Estate Agency Owner & Investor — Taiwan — 2000 – 2014
Founded and ran a brokerage (H&B Realty, ETWARM, ERA, SINYI): sales leadership, team building, negotiation and end-to-end transaction delivery. Company No. 1 in sales (2007); NT$10 million commission in a single month (2014).

### QC Engineer — CMC Magnetics; Bio & Chemistry Technology Specialist — Cold Spring Biotech — 1998 – 2000
Quality control and preclinical molecular imaging — the start of a career-long habit: measure against ground truth before claiming a result.

## Education, certifications & additional
- Diploma of Civil Engineering & Structural Design — National Taipei University of Technology, Taipei (1992–1997).
- Google Cloud Professional Cloud Architect (2024) · HashiCorp Terraform Certified Associate (2024) · GitHub Actions Certification (2024).
- CCIM (Certified Commercial Investment Member, No. 14968) · CRS (Certified Residential Specialist) · TED Talk Translator.
- Languages: English and Mandarin Chinese (Traditional Chinese writing); portfolio site published in English, Traditional and Simplified Chinese.
- Survey/mapping: DJI drone survey and mapping portfolio; Pix4D and OpenDroneMap (ODM) photogrammetry.

## Professional highlights
- Google Cloud Skills Boost: 28 GCP courses completed, 51,650 league points.
- Private products available for walkthrough: SayDo (local-first voice-to-action desktop pipeline, Tauri 2/Rust/React) and PocketPals (student-wellbeing app, Expo/React Native + Next.js/Supabase).
- Sales leadership record in Taiwan real estate: company No. 1 (2007), Top 3 (2010), NT$10 million commission in one month (2014).
- Trilingual portfolio site (English / Traditional Chinese / Simplified Chinese) with downloadable CV, deployed on Vercel from a public GitHub repository.

## HOW I WORK
Spec-driven development and TDD; every modelling or system error becomes a regression test; status reported exactly — verified, blocked and roadmap are never blurred. Comfortable switching across modern IDE/ADE platforms (T3, Orca, Pi, Antigravity, TRAE, VS Code) and across the stack, from FastAPI backends to Tauri/Rust desktop apps.

## Links
GitHub: https://github.com/jason660519 | AIYO: https://github.com/jason660519/AIYO | Resume site: https://jason-resume-brown.vercel.app | LinkedIn: https://www.linkedin.com/in/yifan-yu-3162902ab
