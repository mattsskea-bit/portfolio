# Contributing

Use Conventional Commits (`<type>(<optional-scope>): <description>`). Use lowercase types, imperative descriptions and one logical change per commit.

| Type     | Purpose                            |
| -------- | ---------------------------------- |
| feat     | New functionality                  |
| fix      | Bug fixes                          |
| docs     | Documentation                      |
| chore    | Maintenance/configuration          |
| test     | Tests                              |
| refactor | Behaviour-preserving restructuring |
| ci       | CI/CD                              |
| perf     | Performance                        |

Branch examples: `feat/pf-02-portfolio-design`, `fix/navigation-focus`, `chore/tooling`.
Commit examples: `feat(ui): add theme switch`, `fix(nav): restore keyboard focus`, `docs: update deployment instructions`.

Keep main deployable. Open a PR, wait for CI and obtain Matthew's review. Only Matthew performs Git write operations. No automated commit hooks that write source files or commit on the owner's behalf.
