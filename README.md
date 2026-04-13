# chatBook-web

Frontend web application for **ChatBook** — a multi-tenant RAG (Retrieval-Augmented Generation) chat platform. Users upload documents, organize them into categories, and chat with an AI that answers questions scoped to selected documents or categories.

## Tech Stack

- **React 18** + **TypeScript** — UI layer
- **Vite 6** — build tool and dev server
- **TanStack Query v5** — server state management
- **Redux Toolkit** — client state (auth only)
- **React Router v6** — client-side routing
- **Tailwind CSS** + **shadcn/ui** (Radix primitives) — styling and UI components
- **Axios** — HTTP client with JWT injection
- **SSE (EventSource)** — AI response streaming

## Getting Started

### Prerequisites

- Node.js 18+
- A running instance of the ChatBook API (default: `http://localhost:3000`)

### Setup

```bash
# Install dependencies
npm install

# Copy environment config
cp .env.example .env.local

# Edit .env.local and set your API URL
# VITE_API_BASE_URL=http://localhost:3000
```

### Development

```bash
npm run dev       # Start Vite dev server at http://localhost:5173
npm run build     # Type-check + production build
npm run lint      # ESLint (0 warnings policy)
npm run format    # Prettier over src/**/*.{ts,tsx,css}
```

## Project Structure

```
src/
  app/                  # Router, Redux store, global providers
  features/             # Domain features (vertical slices)
    auth/               # Login, register, auth slice
    categories/         # Category management
    chat/               # Conversation UI + SSE streaming
    dashboard/          # Home dashboard
    documents/          # Document upload and management
    users/              # User management (admin only)
  shared/
    components/ui/      # shadcn/ui primitives
    hooks/              # Cross-feature hooks
    services/           # httpClient, queryClient, queryKeys
    types/              # Shared TypeScript types
    utils/              # Utility functions
```

Each feature follows the same internal layout:

```
src/features/<feature>/
  services/   # API call functions
  hooks/      # TanStack Query hooks
  components/ # UI components
  pages/      # Route-level page components
  store/      # Redux slice (auth only)
```

## Architecture Notes

### State Management

| Concern | Tool |
|---|---|
| Auth (JWT, current user, tenant, theme) | Redux Toolkit — persisted to `localStorage` |
| All server data (docs, categories, messages…) | TanStack Query v5 |

### HTTP Client

`httpClient` (`src/shared/services/httpClient.ts`) must be initialized via `configureHttpClient()` (wired in `GlobalErrorHandler`). It automatically injects `Authorization: Bearer <token>` on every request and normalizes all errors to `ApiError`.

### Chat Streaming

AI responses stream over **SSE**. `useStreamResponse` opens a connection to:

```
GET /conversations/:id/messages/stream?content=...&token=...
```

Token is passed as a query param because `EventSource` does not support custom headers. Events: `{ type: 'token', content }` and `{ type: 'done' }`.

### Routing

| Shell | Routes |
|---|---|
| `AuthLayout` | `/login`, `/register` |
| `AppLayout` (protected) | All app routes |
| `AdminRoute` | `/users` (requires `role === 'admin'`) |

### Path Aliases

| Alias | Resolves to |
|---|---|
| `@` | `src/` |
| `@features` | `src/features/` |
| `@shared` | `src/shared/` |

## Environment Variables

| Variable | Default | Purpose |
|---|---|---|
| `VITE_API_BASE_URL` | `http://localhost:3000` | Backend API base URL |
