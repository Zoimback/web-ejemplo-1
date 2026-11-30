---
applyTo: "frontend/**/*"
---

# Frontend guidance

- Follow the installed Next.js version and App Router conventions; prefer server components unless client-side interaction is needed.
- Before changing Next.js code, consult the relevant guide under `node_modules/next/dist/docs/` for the installed version.
- Keep presentation components testable and avoid coupling UI to API implementation details.
- Add component tests under `frontend/tests/unit/` and user-flow tests under `frontend/tests/e2e/`.
- For UI changes, verify the rendered page at desktop and mobile sizes using the local app and Playwright where available.
- Use `npx playwright cli <command>` for Playwright CLI interactions in this repository.
- Keep labels, keyboard behavior, focus states, responsive layout, and loading/error states in scope for interactive changes.
- Next.js regenerates `frontend/AGENTS.md`; its guidance is maintained here instead, and that generated file is not tracked.