# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # Start Vite dev server (http://localhost:5173)
npm run build     # Type-check + production build
npm run lint      # ESLint (0 warnings allowed)
npm run format    # Prettier over src/**/*.{ts,tsx,css}
```

There is no test runner configured. `npm test` is not available.

## Architecture

This is a multi-tenant RAG chat application. Users upload documents, organize them into categories, and chat with an AI that answers questions scoped to selected documents or categories.

### Feature-based structure

All domain code lives in `src/features/<feature>/` with a consistent internal layout:

```
src/features/<feature>/
  services/   # API call functions (return typed data, use httpClient)
  hooks/      # TanStack Query hooks (useQuery/useMutation wrappers)
  components/ # UI components for this feature
  pages/      # Route-level page components
  store/      # Redux slices (only auth has one)
```

Shared infrastructure is in `src/shared/`:
- `types/index.ts` — all shared TypeScript types (User, Document, Category, Conversation, Message, etc.)
- `services/httpClient.ts` — Axios instance with JWT injection and error normalization
- `services/queryClient.ts` — TanStack Query client
- `services/queryKeys.ts` — centralized query key factory
- `hooks/` — cross-feature hooks (useAuthGuard, useTheme, useToast)
- `components/ui/` — shadcn/ui primitives (Radix-based)

### State management split

- **Redux Toolkit** (`src/app/store.ts`): auth slice only — JWT token, current user, tenant, theme, auth status. Token is persisted to `localStorage` under `auth_token`.
- **TanStack Query v5**: all server state (documents, categories, conversations, messages, users, dashboard). Always use the key factory from `queryKeys.ts`.

### HTTP client

`httpClient` in `src/shared/services/httpClient.ts` must be configured at startup via `configureHttpClient()` (wired in `GlobalErrorHandler`). It injects `Authorization: Bearer <token>` on every request and normalizes all errors to `ApiError`. The `baseURL` defaults to `http://localhost:3000` and is overridden by `VITE_API_BASE_URL`.

### Chat streaming

AI responses stream via **SSE** (`EventSource`). `useStreamResponse` opens an SSE connection to `/conversations/:id/messages/stream?content=...&token=...` (token passed as query param because `EventSource` doesn't support custom headers). Events: `{ type: 'token', content }` and `{ type: 'done' }`.

### Routing

Two layout shells defined in `src/app/router.tsx`:
- `AuthLayout` — wraps `/login` and `/register` (unauthenticated)
- `AppLayout` — wraps all app routes, protected by `ProtectedRoute`
- `/users` is additionally wrapped by `AdminRoute` (requires `role === 'admin'`)

### Path aliases

| Alias | Resolves to |
|---|---|
| `@` | `src/` |
| `@features` | `src/features/` |
| `@shared` | `src/shared/` |

### Environment variables

| Variable | Default | Purpose |
|---|---|---|
| `VITE_API_BASE_URL` | `http://localhost:3000` | Backend API base URL |

Copy `.env.example` to `.env.local` and set `VITE_API_BASE_URL` to point at the backend.

## Adding a new feature

1. Create `src/features/<name>/{services,hooks,components,pages}/` directories.
2. Add API functions to `services/<name>Api.ts` using `httpClient`.
3. Add query keys to `src/shared/services/queryKeys.ts`.
4. Write `useQuery`/`useMutation` hooks in `hooks/`.
5. Wire the page into `src/app/router.tsx`.
