# 03 — Portfolio Sections & Interactive Components

All portfolio sections live in `frontend/src/sections/` and read their content cleanly from modular JS data files in `frontend/src/data/`, making updates effortless without touching UI layout code.

---

## Global Chrome & Utilities

- **Cinematic Preloader (`Preloader.jsx`)**: Plays on every page load/refresh with a crimson glowing planet orb, drifting asteroid shapes, wide-tracked `TAMILARASU S` centerpiece text, a `3.33s` countdown (`OPENING IN 3.33S → 0.00S`), progress bar, and `Skip Intro →` button.
- **Navigation Bar (`Navbar.jsx`)**: Displays your 3D cartoon avatar next to `TAMILARASU S` (`/// 2026 PORTFOLIO`), section links (`02`–`08`), `Ctrl K` Command Palette button, inline Resume modal button, and responsive mobile drawer.
- **HUD Scroll Rail (`HudScrollRail.jsx`)**: Renders a fixed `2px` top reading-progress bar and desktop right-edge section indicator dots (`01`–`08`).
- **Command Palette (`CommandPalette.jsx`)**: Keyboard-accessible (`Ctrl + K` / `Cmd + K`, `↑↓`, `Enter`, `Esc`) launcher to jump to any section, open the Resume modal, download the Resume PDF, open TAMIL AI, copy Email/Phone, or launch GitHub/LinkedIn.
- **Resume Viewer (`ResumeModal.jsx`)**: Structured interactive view of Tamilarasu S's summary, education, 5 internships, 3 projects, skills, and 12 certifications alongside direct `Open PDF` and `Download PDF` links (`/Tamilarasu_S_Resume.pdf`).

---

## Section-by-Section Breakdown

### `01` — Hero (`HeroSection.jsx`, `TypingRoles.jsx`, `PortraitFrame.jsx`)
- Displays location badge (`Salem, Tamil Nadu, India`), wide-tracked `TAMILARASU S`, typing role animation cycling `Full Stack Developer`, `AI Developer`, and `Creative Problem Solver`.
- Primary action buttons: `Explore My Work` (`#projects`), `Download Resume` (`/Tamilarasu_S_Resume.pdf`), `Preview` (`ResumeModal`), and `Contact Me` (`#contact`), plus LinkedIn, GitHub, Email, and Phone quick links.
- Right column displays the **3D cartoon miniature avatar** (`/images/tamil-avatar.png`) inside animated orbital rings with floating HUD cards.

### `02` — About Me (`AboutSection.jsx`, `PortraitFrame.jsx`)
- Two-column layout featuring Tamilarasu's real portrait (`profile-tamilarasu.jpg`) framed by a neon-red circular halo ring, vertical outlined `ABOUT ME` watermark, and chamfered `5 INTERNSHIP EXPERIENCES` card.
- Introduces core background domains (`Full Stack Development`, `Artificial Intelligence`, `REST API Integration`, `Python Development`, `Data Analytics`, `Machine Learning`) and 4 highlight cards (`B.Tech Artificial Intelligence and Data Science`, `5 Internship Experiences`, `Full Stack Development`, `AWS Certified Cloud Practitioner`).

### `03` — Technical Skills (`SkillsSection.jsx`, `data/skills.js`)
- Interactive category filter tabs covering all 8 engineering domains:
  1. `Programming`: Python, SQL, JavaScript, HTML5, CSS3
  2. `Frontend`: React, HTML5, CSS3, JavaScript
  3. `Backend and APIs`: Node.js, REST APIs, Python
  4. `Database`: MySQL, Relational Database Design
  5. `AI and Data Science`: Machine Learning, Pandas, NumPy, Scikit-learn, Predictive Modeling, EDA, ETL Pipelines
  6. `Cloud and DevOps`: AWS, AWS Glue, Git, GitHub, Vercel, Render
  7. `Data Visualization`: Power BI, Excel, Plotly, Matplotlib
  8. `Tools`: Postman, VS Code, Jupyter Notebook, Google Colab, Streamlit
- Hovering or clicking any skill pill updates the live telemetry inspector bar with its engineering context—using animated scan bars rather than fabricated skill percentages.

### `04` — Internship Timeline (`ExperienceSection.jsx`, `data/experience.js`)
- Animated alternating vertical timeline presenting all 5 internships:
  1. **Frontend Developer Intern — Trekato** (`January 2025 - June 2025`) — Firmbase frontend modules, REST API integration, Compliance Calendar, Cap Table, Services Marketplace, and Data Room.
  2. **Software Developer Intern — GrowAI** (`2024`) — AI-enabled components with Python, Scikit-learn, and Pandas; REST API design and evaluation.
  3. **Software Developer / Data Science Intern — Revamp Academy** (`2023 - 2024`) — Python ETL scripts, predictive modeling, and Power BI dashboards.
  4. **Software Intern — Robomiracle Technologies Pvt. Ltd.** (`2023`) — Backend scripting, testing, and architecture documentation.
  5. **Technical Intern — Magic Bus Pvt. Ltd.** (`2022 - 2023`) — SQL queries and advanced Excel reporting.

### `05` — Featured Projects (`ProjectsSection.jsx`, `ProjectVisual.jsx`, `ProjectPreviewModal.jsx`, `data/projects.js`)
- **ScreenSense 3D**: Custom interactive 96-seat (`8 × 12`) 3D perspective cinema grid with `Occupancy` / `Elasticity` / `Forecast` modes, live Streamlit demo link, and GitHub profile link.
- **ServiceSnap AI**: Interactive AI diagnostic & async REST endpoint workflow preview, live Vercel demo link, and GitHub profile link.
- **Electric Vehicle Population Data Analysis**: Illustrative Power BI layout preview + `ProjectPreviewModal` overview and GitHub profile link.

### `06` — AI & Data Analytics (`AnalyticsSection.jsx`, `data/analytics.js`)
- Displays an explicit `Illustrative Samples` disclaimer banner and 6 capability cards (`Machine Learning`, `Predictive Analytics`, `Data Visualization`, `ETL Pipelines`, `AI Applications`, `REST API Integration`) with custom SVG schematic charts.

### `07` — Certificates & Credentials (`CertificatesSection.jsx`, `data/certificates.js`)
- Showcases **12 verified certificates** across filter tabs (`All`, `Cloud & AI`, `Job Simulations`, `Data & Programming`) with real certificate thumbnails and click-to-enlarge lightbox inspection:
  - **AWS Training and Certification**: Cloud Practitioner Essentials, Essentials of Prompt Engineering, Foundations of Prompt Engineering, AWS Glue Getting Started
  - **Oracle**: Oracle Cloud Infrastructure 2023 Certified Foundations Associate
  - **Deloitte (Forage)**: Technology Job Simulation, Data Analytics Job Simulation
  - **GrowAI**: Python: Basic to Advanced, SQL for Data Analysts, Power BI, Microsoft Excel, Data Analyst Course

### `08` — Contact & Footer (`ContactSection.jsx`, `Footer.jsx`)
- Direct Email, Phone, LinkedIn, and GitHub cards with one-click copy-to-clipboard buttons.
- Validated contact form that builds a formatted `mailto:` draft (`Open Email Client` + `Copy Formatted Message` helpers) without faking server delivery.
