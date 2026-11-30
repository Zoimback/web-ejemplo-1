# Web Project Constitution

## Core Principles

### I. Specify User Value Before Building
For new features, use Spec Kit to capture the user problem, observable outcomes, and acceptance criteria before implementation. Resolve important ambiguity before planning. Bug fixes and small maintenance tasks may use a focused diagnose-fix-verify workflow without inventing a feature specification.

### II. Keep Frontend and Backend Boundaries Explicit
The Next.js application lives in `frontend/`; the Fastify API lives in `backend/`. Validate untrusted input at the API boundary, keep secrets server-side, and make changes to shared request or response contracts explicit and testable.

### III. Test the Changed Behavior at Its Owning Layer
Frontend unit tests belong in `frontend/tests/unit/`; browser journeys belong in `frontend/tests/e2e/`; backend tests belong in `backend/tests/`. Add or update tests for behavior changes and prefer focused tests before broad checks.

### IV. Treat Security, Accessibility, and Performance as Requirements
Use semantic HTML and accessible interaction patterns. Apply authorization and validation on the server, not only in the browser. Review security-sensitive dependencies, data flows, and configuration; do not claim a security property that has not been verified.

### V. Prefer the Simplest Maintainable Design
Reuse established framework and repository patterns. Avoid speculative infrastructure, unnecessary dependencies, and unrelated refactors. Record decisions that materially affect the architecture or public API.

## Technical Constraints

- Use TypeScript, npm workspaces, Next.js in `frontend/`, and Fastify in `backend/` unless a specification explicitly changes the stack.
- Keep frontend and backend tests in their respective workspace folders. CI must run lint, unit tests, production builds, and frontend E2E tests.
- Do not add a database, deployment platform, authentication provider, or secret to the template without a defined requirement.
- Keep local configuration in environment variables. Commit examples only; never commit credentials or production data.

## Delivery Workflow

- For features, follow `/speckit-specify`, `/speckit-plan`, `/speckit-tasks`, `/speckit-implement`, and `/speckit-converge`; use `/speckit-clarify` and `/speckit-analyze` when they reduce material ambiguity or inconsistency.
- Review generated plans and diffs before implementation or merge. Update the specification and tests when scope or behavior changes.
- Before delivery, run the focused tests for the changed layer, then `npm run lint`, `npm test`, `npm run build`, and `npm run test:e2e` when relevant.

## Governance

This constitution guides feature specifications, plans, reviews, and implementation. A project-specific decision may amend it when the reason and impact are recorded. Where a user requirement conflicts with a principle, surface the conflict and resolve it explicitly rather than silently ignoring either.

**Version**: 1.0.0 | **Ratified**: 2026-11-30 | **Last Amended**: 2026-11-30
