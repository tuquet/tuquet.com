# Web & Frontend SSR/SSG Architectural Guardrails

## Dependency Architecture & SSR/SSG Guardrails
- **Universal SSR/SSG Isolation:** In projects utilizing static site generation (SSG) or server-side rendering (SSR) (e.g., `tuquet.github.io` with `vite-ssg`), NEVER import DOM-dependent libraries (`mermaid`, `canvas`, `chart.js`, etc.) at the top-level module scope. Always encapsulate them behind dynamic imports (`const m = (await import('...')).default`) within `onMounted()` or guarded by `if (typeof window !== 'undefined')`.
- **Heavy Bundle Code-Splitting:** Large visualization or utility libraries (>50 KB gzip) must be lazy-loaded in dedicated async chunks to preserve first-load performance and Core Web Vitals.
- **Strict Package Manager SSOT:**
  - Strictly use `pnpm` (`pnpm add`, `pnpm build`, `pnpm --prefix <dir>`).
  - Prohibit `npm`, `yarn`, and `nvm` to prevent lockfile conflicts.
- **YAGNI & Native First (Ponytail Standard):** Prioritize native platform capabilities, standard libraries, and CSS before adding third-party dependencies.

## Git & Release

- **Commit and push (continuous `main` flow, all environments):** After finishing a coding task and passing local checks, commit with git hooks enabled (`git commit`) and push to `origin/main` immediately — do not leave unpushed local commits behind. Use `--no-verify` only when a hook fails due to an environment issue, and explain why. If `git push` is blocked by remote permissions (`HTTP 403`) or branch protection, report the exact block.
- **Release & deploy gate:** **Never** create or push release tags (`v*`, `cli-v*`, `console-v*`), publish GitHub releases, or trigger manual deployments unless the user explicitly asks to release in the latest prompt.
