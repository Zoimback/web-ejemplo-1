# Project guidance for GitHub Copilot

- Read `.specify/memory/constitution.md` before planning a feature.
- Use Spec Kit SDD for new user-facing capabilities. Review each specification, plan, and task list before implementation; do not treat generated artifacts as approval.
- For focused bug fixes and maintenance, diagnose the behavior first and use the smallest applicable test and verification path.
- Keep the Next.js app in `frontend/` and the Fastify API in `backend/`. Do not move server-only secrets or authorization decisions into browser code.
- Put frontend unit tests in `frontend/tests/unit/`, browser tests in `frontend/tests/e2e/`, and backend tests in `backend/tests/`.
- Use the matching frontend or backend instructions under `.github/instructions/` when editing those workspaces.
- Load relevant skills only for their domain: Playwright for browser workflows, Modern Web Guidance for browser APIs, Impeccable for interface design, Next bundle optimizer for bundle analysis, Cloudflare security audit for explicit security reviews, and Caveman only when concise output is requested.
- In this repository, invoke Playwright CLI commands through `npx playwright cli` so the project-local version is used.
- Never claim tests, browser checks, or security validations passed unless they were actually run. Report unavailable tooling or sandbox controls as a limitation.