# Matthew Skea — portfolio starter

A minimal Nuxt 4 / Vue 3 TypeScript scaffold with Nordic UI, SCSS, BEM and three routes. This is intentionally a starter, not the finished portfolio. Read `AGENTS.md` and `docs/PORTFOLIO-BRIEF.md` before implementing the design.

## Setup

1. Extract the archive into a clean repository working directory (include dotfiles, do not overwrite `.git`).
2. Use Node 24 and npm. Open the project folder directly in Visual Studio Code.
3. Install recommended VS Code extensions: Vue - Official, Prettier - Code formatter and ESLint.
4. Install and start:

```powershell
npm install
npm run dev
```

Open http://localhost:3000. Commit the lockfile when ready. With the provided lockfile, use `npm ci` for a reproducible installation.

## Quality commands

| Command                | Purpose                                      |
| ---------------------- | -------------------------------------------- |
| `npm run dev`          | Format and launch development server         |
| `npm run build`        | Format and generate static production output |
| `npm run preview`      | Preview generated build                      |
| `npm run format`       | Format source files                          |
| `npm run format:check` | Check formatting without changing files      |
| `npm run lint`         | ESLint check                                 |
| `npm run typecheck`    | Nuxt TypeScript check                        |
| `npm run check`        | Formatting, lint and type checks             |

Editor settings enable Prettier on save (the Prettier extension must be installed and workspace trusted), explicit ESLint fixes on manual save, two-space indentation and LF line endings. Prettier formats files before `dev` and `build`; it is not a continuous filesystem watcher. CI checks formatting before building, so it won't silently accept formatting violations. Review source diffs before committing.

No automated E2E or TDD tooling is required for this small static portfolio. Review the three pages manually on desktop and mobile, including navigation, keyboard focus, both themes, and reduced motion. Cypress remains a listed professional skill.

## GitHub Pages (manual release)

Create a public GitHub repository named `portfolio`, push the reviewed changes using the owner's Git workflow, then enable **Settings → Pages → Source → GitHub Actions**. The included Deploy workflow is manual: run it on `main` after review via the Actions tab. It uses the official GitHub Pages preset and repository base path, targeting `.output/public`. If you change to a user-site repository (`<username>.github.io`) or custom domain, change the base URL to `/` in both workflows. The expected project URL is `https://mattsskea-bit.github.io/portfolio/` if the chosen name is `portfolio`.

CI runs on PRs and pushes to main. It does not publish this starter. Keep `.nuxt`, `.output`, `node_modules`, private CVs and credentials out of Git.

## Codex

Start a fresh conversation in VS Code and paste: `Read AGENTS.md and docs/PORTFOLIO-BRIEF.md. Implement PF-02 against this starter. Do not perform Git write operations.`

Conventional Commits and PR guidance are in `.github/CONTRIBUTING.md` and `docs/conventional-commits.json`. Matthew owns all Git writes.
