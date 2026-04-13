# Research: SaaS Multi-Tenant PDF Chatbot Frontend

**Date**: 2026-04-13
**Feature**: [spec.md](./spec.md)

All decisions below were either explicit in the team's input or resolved by industry
best practices. No NEEDS CLARIFICATION markers were carried into this document.

---

## Decision 1: State Management Split — Redux Toolkit vs TanStack Query

**Decision**: Use both libraries for their respective strengths, never overlap them.
- **Redux Toolkit** owns: auth session (JWT, current user, role, tenant ID), UI-only
  global state (sidebar open/closed, active theme).
- **TanStack Query** owns: all server-derived data (documents, categories, conversations,
  users, dashboard stats).

**Rationale**: Redux is ideal for client-side state that has no server counterpart.
TanStack Query eliminates the need to manually handle loading/error/refetch cycles for
API data — its caching, background refetch, and `staleTime` configuration replace what
would otherwise require many extra Redux slices and async thunks.

**Alternatives considered**:
- Pure Redux for everything → requires manual cache invalidation and request
  deduplication; unnecessary complexity.
- Pure TanStack Query for everything → auth token and role enforcement need to be
  available synchronously before any route renders; a Query-based solution for this
  requires more boilerplate than a simple Redux slice.

---

## Decision 2: HTTP Client — Axios with Interceptors

**Decision**: Single Axios instance (`src/shared/services/httpClient.ts`) with:
1. `Authorization: Bearer <token>` header injected on every request via request
   interceptor (reads from Redux store).
2. Response interceptor that catches 401 responses, clears the Redux auth slice, and
   redirects the user to `/login`.
3. Response interceptor that maps API error shapes to a typed `ApiError` object,
   enabling consistent error display across all features.

**Rationale**: Centralizing auth and error handling in one place satisfies Principle I
(Single Responsibility for the HTTP layer) and Principle V (components depend on service
abstractions, not raw fetch).

**Alternatives considered**:
- Fetch API with custom wrapper → achieves the same but requires more boilerplate for
  interceptor-equivalent logic; Axios provides this out-of-the-box.
- TanStack Query's `queryFn` for error mapping → would require duplicating the error
  normalization in every query definition; centralized interceptor is DRY.

---

## Decision 3: Streaming Chat — Server-Sent Events (SSE)

**Decision**: Implement chat streaming via the browser's native `EventSource` API
pointing to a backend SSE endpoint. Fall back to polling the REST endpoint if the
backend does not expose SSE.

**Rationale**: SSE is the standard for unidirectional server-push text streams. It
works over HTTP/1.1, is natively supported by all target browsers, and requires no
additional library. WebSocket would be over-engineered for a one-way stream.

**Detection strategy**: The `useStreamResponse` hook attempts an SSE connection; if
the server returns a non-`text/event-stream` content type, it falls back to a standard
POST + polling pattern. This satisfies spec requirement FR-012 (streaming if supported,
otherwise complete response).

---

## Decision 4: Dark Mode — CSS Variables + Tailwind `class` Strategy

**Decision**: Tailwind configured with `darkMode: 'class'`. A `theme` field in the
Redux auth slice (values: `'light' | 'dark' | 'system'`) drives a `useTheme` hook that
adds/removes the `dark` class on `<html>`. shadcn/ui components inherit dark variants
automatically.

**Rationale**: Class-based dark mode gives programmatic control from JavaScript (Redux)
without requiring CSS media-query-only approaches that cannot be overridden by user
preference stored in state.

---

## Decision 5: Document Processing Status — Polling

**Decision**: TanStack Query refetch interval (every 3 seconds) on documents that have
`status: 'processing'`. Once all documents are `ready` or `failed`, the query stops
auto-refetching (`refetchInterval: false`).

**Rationale**: SSE for document status would require an additional persistent connection
per user session. Polling every 3 s meets the spec's SC-003 criterion (updates within
3 s) with minimal complexity and no backend WebSocket requirement.

**Alternatives considered**:
- WebSocket subscription → adds server complexity with no user-visible benefit over 3 s
  polling.
- Long polling → more complex than standard refetch interval and unnecessary at this
  scale.

---

## Decision 6: Role-Based Access Control — Client-Side Guards

**Decision**: Route-level guards implemented via a `useAuthGuard` hook that checks the
`role` field from the Redux auth slice. Admin-only routes redirect Members to the
dashboard. The API enforces authorization on every request; the frontend guard is UX
only.

**Rationale**: Client-side RBAC provides a good UX (prevents wasted navigation) but
is never trusted for security — the API is the authoritative enforcer. This dual-layer
approach is standard SaaS practice.

---

## Decision 7: Global Error Handling

**Decision**: Two-layer approach:
1. **Axios interceptor** (async/network errors): catches API errors, normalizes them,
   and triggers a shadcn toast notification via the shared `useToast` hook.
2. **React `ErrorBoundary`** (unexpected render errors): catches JS exceptions in the
   component tree and renders a fallback UI; logs the error for debugging.

**Rationale**: Separating async errors (interceptor) from render errors (boundary)
covers both error categories without coupling them. Toasts give immediate feedback per
spec without blocking the UI.

---

## Decision 8: Feature-Based Architecture — Boundary Rules

**Decision**: Each feature (`auth`, `documents`, `categories`, `chat`, `users`,
`dashboard`) is a self-contained vertical slice. Cross-feature imports are prohibited
except:
- A feature MAY import from `src/shared/`.
- A feature MAY import types from another feature's `types.ts` barrel if genuinely
  needed (e.g., `chat` importing `Document` type from `documents`).
- A feature MUST NOT import components, hooks, or store slices from another feature.

**Rationale**: Enforces Principles I and IV. Features can be developed, reviewed, and
replaced independently.
