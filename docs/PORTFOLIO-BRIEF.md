# PF-02 — Portfolio visual and content implementation

Paste into Codex: "Read AGENTS.md and docs/PORTFOLIO-BRIEF.md. Implement PF-02 against this starter. Do not perform Git write operations."

## Objective

Create a memorable, credible professional website for Matthew Skea, suitable for any software-engineering role. Three pages, quickly deployable. Refine the minimal existing starter, not a finished site. Show, don't tell. Sound human. Keep it memorable, credible and simple.

## Design

Personal editorial layout, strong typography, generous whitespace, subtle asymmetry and navy/teal. Midnight Teal dark by default, Nordic Teal light via accessible header toggle; persist preference safely across routes and reloads, avoid theme flash, and ensure both themes are readable. Use Nordic UI's actual published classes and tokens, with portfolio-only SCSS/BEM where necessary. Avoid wall-to-wall cards, decorative counters, AI marketing phrasing, redundant labels, skill percentages and generic dashboards.

Use original SVG and CSS visuals: e.g. one abstract network/technology illustration, responsive skills visual, concise career timeline. Staggered hero entrances, scroll-triggered reveals, smooth route and hover transitions, restrained fine-pointer lighting/parallax. No external images, heavyweight animation libraries, custom cursor or animations that permanently conceal content. Provide keyboard and touch equivalence, reduced-motion fallback, accessible alternate text and deterministic observer/listener cleanup. Keep visual treatment lightweight.

## Pages

- Home: natural first-person introduction, interactive technology illustration, selected skills and concise engineering strengths. Suggested copy: “Hi, I’m Matthew Skea. I’m a software engineer based in Copenhagen. I enjoy building web applications, solving technical problems and creating reusable systems that make development easier.”
- About: clear career timeline, skills by category, education and how Matthew works; factual, approachable prose. No past project cards, case studies, project descriptions or project metrics.
- Contact: friendly concise copy, LinkedIn (https://www.linkedin.com/in/matthewskea), GitHub (https://github.com/mattsskea-bit), professional email only as owner-approved; downloadable public/redacted CV only if provided. No forms.

## Verified CV facts

Matthew Skea, Copenhagen. Milestone Systems, Software Engineer 2019–2024 and Senior Software Engineer 2024–2026. Worked with front-end and backend integration, design systems and product development, requirements discovery, production support, code review and mentoring. BA in Web Development, KEA, 2017–2018; AP Degree in Multimedia Design / Web Design, KEA, 2015–2017. Do not claim a master's degree, Python, FastAPI or Databricks professional experience. Do not target a particular employer. Do not list old projects, proprietary information or unnecessary personal details.

## Approved skills

- Frontend: JavaScript, TypeScript, Vue 2 & 3, React, Nuxt, Semantic HTML, SCSS / BEM, Storybook.
- Backend and integration: C# / .NET MVC, REST APIs, SQL / MySQL, Node.js, Express, Optimizely CMS, Contentstack CMS.
- Architecture and product engineering: Design system architecture, Reusable component development, Solution design, Requirements discovery, Stakeholder collaboration, Product ownership, User testing, Developer mentoring.
- Testing and delivery: Git, GitHub Actions, Azure DevOps, CI/CD, Code reviews, Cypress, Unit testing, Accessibility, NPM publishing, Production troubleshooting.
- AI-assisted engineering: ChatGPT / Codex, Ollama / Qwen2.5, Prompt injection testing, Tool-call validation. Local model and security experiments are personal learning, not professional AI production experience. Node.js and Express are personal project skills.

Do not invent accomplishments, statistics, testimonials or proficiency levels. Keep skills categorised and discoverable without duplicate copy.

## Acceptance

All three routes render and navigate; both themes; accessible keyboard focus and content; responsive mobile/tablet/desktop; smooth motion and reduced-motion support; no project showcase; no backend. Preserve static GitHub Pages compatibility with repository base path and use Nuxt links for internal navigation. Ensure metadata, favicon and assets respect baseURL. Use `npm run check` and `npm run build`, plus targeted manual browser review. Do not introduce Cypress, E2E or TDD tooling; Cypress and unit testing remain factual skills in the portfolio. Do not repeat successful checks or automate cosmetic evaluation. Owner reviews design and decides publication.

No new dependencies, no Git writes, no automatic deployment. Report changed files, verification and outstanding limitations under 150 words.
