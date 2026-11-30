---
applyTo: "backend/**/*"
---

# Backend guidance

- Keep HTTP route registration in the Fastify application and process startup in `backend/src/server.ts`.
- Validate and normalize untrusted input at the server boundary; enforce authentication and authorization on the server.
- Add tests under `backend/tests/` for success, validation, authorization, and error behavior affected by a change.
- Keep credentials out of source control and return only the data required by the API contract.
- Run the backend tests and build after changing API behavior or types.