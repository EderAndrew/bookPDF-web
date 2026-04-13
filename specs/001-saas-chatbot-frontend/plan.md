# Implementation Plan: SaaS Multi-Tenant PDF Chatbot Frontend

**Branch**: `001-saas-chatbot-frontend` | **Date**: 2026-04-13 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `specs/001-saas-chatbot-frontend/spec.md`

## Summary

Build a modern, multi-tenant SaaS web frontend that allows company users to upload PDF
documents, organize them into categories, and chat with an AI assistant that answers
questions based on those documents. The application is a pure REST API client (NestJS
backend); it uses JWT for session management and enforces role-based access (Admin /
Member) entirely through the API contract.

**Tech stack chosen by the team**: React 18 + Vite + TypeScript, Redux Toolkit (global
auth/session state), TanStack Query (server state & caching), shadcn/ui + Tailwind CSS
(component library, dark mode), feature-based folder architecture.

## Technical Context

**Language/Version**: TypeScript 5.x / React 18 (Vite build tool)
**Primary Dependencies**: React Router v6, Redux Toolkit, TanStack Query v5, shadcn/ui,
Tailwind CSS, Axios (HTTP client), Lucide React (icons)
**Storage**: No direct DB — JWT stored in `localStorage`; server state cached by
TanStack Query
**Testing**: None (per project constitution — manual acceptance testing only)
**Target Platform**: Web — modern desktop browsers (Chrome, Firefox, Safari, Edge,
latest 2 versions); responsive layout for tablet/mobile as secondary target
**Project Type**: Single-page web application (SPA)
**Performance Goals**: First Contentful Paint < 2 s on broadband; chat response first
token visible < 5 s
**Constraints**: No SSR; JWT-only auth (no cookies); feature-based code organization
enforced as a hard convention; no automated tests
**Scale/Scope**: Multiple tenants, each with up to hundreds of documents and dozens of
users; single Vite project at repository root

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Status | Evidence |
|-----------|--------|---------|
| I. Single Responsibility | PASS | Each feature module owns its own components, hooks, store slice, and service. Shared code lives in `src/shared/`. No file mixes UI with business logic. |
| II. Open/Closed | PASS | New features are added as new modules under `src/features/`. Existing modules are not modified to accommodate them. The app shell (`app/router`, `app/providers`) is extended by registering new routes, not rewritten. |
| III. Liskov Substitution | PASS | API service layer defines typed interfaces for every response shape. All data-fetching hooks conform to those interfaces. No consumer needs to special-case a concrete implementation. |
| IV. Interface Segregation | PASS | Each feature exposes only what other features need (exported types, not full internal modules). Components declare narrow prop interfaces. Redux slices are not imported across feature boundaries; shared state goes through the global store via selectors. |
| V. Dependency Inversion | PASS | UI components depend on hooks; hooks depend on service abstractions; services depend on the HTTP client abstraction (Axios instance). No component imports Axios directly. |
| No Automated Tests | PASS | No test files, test runners, or test configuration exist in the project. Manual acceptance testing per spec scenarios. |
| Simplicity First | PASS | No extra libraries added beyond the team's stated choices. Routing stays at feature level; no micro-frontend split for v1. |

**Constitution Check Post-Design**: Re-verified after Phase 1 — no violations introduced
by the data model or API contracts.

## Project Structure

### Documentation (this feature)

```text
specs/001-saas-chatbot-frontend/
├── plan.md              ← this file
├── research.md          ← Phase 0 output
├── data-model.md        ← Phase 1 output
├── quickstart.md        ← Phase 1 output
├── contracts/
│   └── api.md           ← Phase 1 output
└── tasks.md             ← Phase 2 output (/speckit.tasks)
```

### Source Code (repository root)

```text
src/
├── app/
│   ├── store.ts                   # Redux store configuration
│   ├── router.tsx                 # React Router v6 route tree
│   └── providers.tsx              # Root provider composition
│
├── features/
│   ├── auth/
│   │   ├── components/            # LoginForm, RegisterForm, LogoutButton
│   │   ├── hooks/                 # useLogin, useRegister, useLogout, useCurrentUser
│   │   ├── services/              # authApi (Axios calls)
│   │   ├── store/                 # authSlice (JWT, user, tenant)
│   │   └── pages/                 # LoginPage, RegisterPage
│   │
│   ├── documents/
│   │   ├── components/            # DocumentList, DocumentCard, UploadZone, StatusBadge
│   │   ├── hooks/                 # useDocuments, useUploadDocument, useDeleteDocument
│   │   ├── services/              # documentsApi
│   │   └── pages/                 # DocumentsPage
│   │
│   ├── categories/
│   │   ├── components/            # CategoryList, CategoryForm, DocumentAssigner
│   │   ├── hooks/                 # useCategories, useCreateCategory, useAssignDocument
│   │   ├── services/              # categoriesApi
│   │   └── pages/                 # CategoriesPage
│   │
│   ├── chat/
│   │   ├── components/            # ChatWindow, MessageList, MessageInput, SessionList
│   │   ├── hooks/                 # useConversations, useSendMessage, useStreamResponse
│   │   ├── services/              # chatApi (REST + SSE streaming)
│   │   └── pages/                 # ChatPage
│   │
│   ├── users/
│   │   ├── components/            # UserTable, InviteForm, RoleBadge
│   │   ├── hooks/                 # useUsers, useInviteUser, useUpdateRole, useRemoveUser
│   │   ├── services/              # usersApi
│   │   └── pages/                 # UsersPage (Admin only)
│   │
│   └── dashboard/
│       ├── components/            # StatCard, UsageChart
│       ├── hooks/                 # useDashboardStats
│       ├── services/              # dashboardApi
│       └── pages/                 # DashboardPage
│
├── layouts/
│   ├── AppLayout.tsx              # Sidebar + topbar shell (authenticated)
│   └── AuthLayout.tsx             # Centered card shell (unauthenticated)
│
├── shared/
│   ├── components/
│   │   ├── ui/                    # shadcn/ui re-exports & customizations
│   │   ├── ErrorBoundary.tsx      # React error boundary for unexpected errors
│   │   ├── GlobalErrorHandler.tsx # Intercepts Axios errors, shows toasts
│   │   └── LoadingSpinner.tsx
│   ├── hooks/
│   │   ├── useToast.ts            # Thin wrapper around shadcn toast
│   │   └── useAuthGuard.ts        # Redirects to login if unauthenticated
│   ├── services/
│   │   ├── httpClient.ts          # Axios instance (base URL, JWT header, interceptors)
│   │   └── queryClient.ts         # TanStack Query client configuration
│   ├── types/
│   │   └── index.ts               # Shared TS interfaces (ApiError, PaginatedResponse…)
│   └── utils/
│       ├── formatDate.ts
│       └── fileValidation.ts
│
├── index.css                      # Tailwind directives + CSS variables (dark mode)
└── main.tsx                       # Entry point — mounts providers + router
```

**Structure Decision**: Single Vite project at repository root (`src/`). Feature-based
organization with each feature owning its full vertical slice. No monorepo split for v1.

## Complexity Tracking

> No constitution violations found — this section is intentionally empty.
