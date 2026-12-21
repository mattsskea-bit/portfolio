# AGENTS.md — Matthew Skea portfolio engineering agreement

## Roles and workflow

- Human prompter is product owner and developer: approves scope, dependencies, architecture, acceptance, Git operations and publication.
- ChatGPT is product architect and technical partner; Codex implements approved tasks in VS Code.
- Read `docs/PORTFOLIO-BRIEF.md` for the approved product direction; do not silently broaden scope.
- Confirm repository, branch and working tree; inspect relevant files only. Preserve existing work. Ask only for material ambiguity. Prefer small changes and concise reports.
- No Git writes: never stage, commit, push, merge, switch branches, restore, reset, stash, tag or deploy. Provide a suggested Conventional Commit instead.

## Scope and implementation

- Three static routes: Home, About, Contact. Nuxt 4 / Vue 3, TypeScript, SCSS and BEM. Node 24, npm, GitHub Pages.
- Consume `@mss-dk/nordic-ui@0.1.0-alpha.0` directly via NPM. Use `.ds-root[data-theme]`, documented CSS tokens and components. Don't duplicate the library or invent API names; inspect its README and exports as necessary.
- Keep layout and visual components reusable; concise Composition API with `<script setup lang="ts">`; avoid explicit `any`, unsafe casts and global mutable state. Keep DOM APIs in client lifecycle hooks and clean up observers/listeners.
- Keep portfolio content separate from view code for eventual CMS migration. No CMS, database, authentication, contact forms, analytics, project showcase or employer-specific targeting.
- CSS: two-space indentation, LF, BEM, semantic tokens, mobile-first layouts. Prefer native elements. Use original lightweight SVG or SCSS visual assets.

## Accessibility, privacy and credibility

- Target WCAG 2.2 AA: semantic headings, meaningful labels, keyboard navigation, visible focus, contrast, 320px reflow, touch and reduced motion. Automated checks are not certification.
- Animations never conceal essential content; pointer effects are optional and fine-pointer only. Preserve native cursor, use transforms/opacity, clean up event listeners.
- No unsupported claims, fabricated credentials, skill ratings, confidential employer content, private CV or personal phone number in a public repo. Publish only approved contact information. No arbitrary HTML injection or credentials.

## Quality gates and cost

- Format on save using project-local Prettier; use ESLint for correctness, TypeScript for type safety. `npm run check` includes format verification, lint and type checking; don't repeat its successful subcommands.
- No Cypress, E2E, TDD or automated test-framework setup for this static MVP. For changes, use relevant lint/type checks and owner manual browser review. For release, run check, static build, and manually verify navigation, responsive layout, both themes, keyboard focus and deployed assets. State actual evidence and limitations.
- `npm run dev` and `npm run build` automatically format source before starting. CI checks formatting before build. Don't format unrelated files in a focused task; report unintended changes.
- Preserve the lockfile, generated outputs and dependency integrity. No new dependencies without owner approval. Do not ignore failing tests to pass CI.
- Finish when acceptance criteria are met. Summarise changed files, checks, limitations and suggested commit in under 150 words.

## Git conventions

See `.github/CONTRIBUTING.md` and `docs/conventional-commits.json` for branch names and commit format. Owner reviews and merges PRs. Deployment is manual until the portfolio is approved.
