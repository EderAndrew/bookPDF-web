---
description: "Task list for SaaS Multi-Tenant PDF Chatbot Frontend"
---

# Tasks: SaaS Multi-Tenant PDF Chatbot Frontend

**Input**: Design documents from `specs/001-saas-chatbot-frontend/`
**Prerequisites**: plan.md ✅ | spec.md ✅ | research.md ✅ | data-model.md ✅ | contracts/api.md ✅

**Tests**: No automated tests per project constitution (v1.0.0).

**Organization**: Tasks are grouped by user story to enable independent implementation
and testing of each story. Feature-based architecture — every file lives inside the
correct feature folder.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (US1–US6)
- Exact file paths are included in every task description

## Path Conventions

All source code lives at the repository root under `src/`. Feature modules live under
`src/features/<feature>/`. Shared utilities live under `src/shared/`.

---

## Phase 1: Setup (Project Initialization)

**Purpose**: Scaffold the Vite + React + TypeScript project and configure all tooling
before any feature code is written.

- [x] T001 Initialize Vite project with React + TypeScript template at repository root: `npm create vite@latest . -- --template react-ts`
- [x] T002 Install core dependencies: React Router v6, Redux Toolkit, TanStack Query v5, Axios — `npm install react-router-dom @reduxjs/toolkit react-redux @tanstack/react-query axios`
- [x] T003 Install shadcn/ui and Tailwind CSS: follow shadcn init, configure `tailwind.config.ts` with `darkMode: 'class'`, update `src/index.css` with Tailwind directives and CSS variables
- [x] T004 [P] Install Lucide React for icons: `npm install lucide-react`
- [x] T005 [P] Configure ESLint + Prettier: add `.eslintrc.cjs` and `.prettierrc` at root; enforce no unused imports, consistent quotes, trailing commas
- [x] T006 Configure path aliases in `vite.config.ts` and `tsconfig.json`: map `@/` → `src/`, `@features/` → `src/features/`, `@shared/` → `src/shared/`
- [x] T007 Create environment file `.env.example` with `VITE_API_BASE_URL=http://localhost:3000`; add `.env.local` to `.gitignore`
- [x] T008 Create the feature-based folder skeleton: `src/app/`, `src/features/{auth,documents,categories,chat,users,dashboard}/`, `src/layouts/`, `src/shared/{components/ui,hooks,services,types,utils}/`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that ALL user story phases depend on. No feature code
can begin until this phase is complete.

**⚠️ CRITICAL**: All user story work is blocked until Phase 2 is complete.

- [x] T009 Implement Axios HTTP client singleton in `src/shared/services/httpClient.ts`: base URL from `VITE_API_BASE_URL`, request interceptor to inject `Authorization: Bearer <token>` from Redux store, response interceptor to normalize API errors into `ApiError` type
- [x] T010 [P] Define shared TypeScript types in `src/shared/types/index.ts`: `ApiError`, `PaginatedResponse<T>`, `UserRole`, `DocumentStatus`, `MessageRole` — mirror shapes from data-model.md
- [x] T011 Configure TanStack Query client in `src/shared/services/queryClient.ts`: `staleTime: 30_000`, `retry: 1`, global `onError` handler that triggers toast for API errors
- [x] T012 [P] Define query key factory object in `src/shared/services/queryKeys.ts`: all keys for documents, categories, conversations, users, dashboard (see data-model.md cache key section)
- [x] T013 Configure Redux store in `src/app/store.ts`: combine all feature slices (auth for now, others added per story); export `RootState` and `AppDispatch` types
- [x] T014 [P] Implement global `ErrorBoundary` component in `src/shared/components/ErrorBoundary.tsx`: catches unexpected render exceptions, renders a friendly fallback UI with a reload button
- [x] T015 [P] Implement `GlobalErrorHandler` in `src/shared/components/GlobalErrorHandler.tsx`: wraps children, wires Axios response interceptor error events to shadcn `<Toaster>` notifications
- [x] T016 [P] Implement `LoadingSpinner` shared component in `src/shared/components/LoadingSpinner.tsx`: centered spinner using shadcn/Tailwind, accepts `size` prop
- [x] T017 Compose root providers in `src/app/providers.tsx`: `<QueryClientProvider>`, `<Provider store={store}>`, `<BrowserRouter>`, `<ErrorBoundary>`, `<GlobalErrorHandler>`, shadcn `<Toaster>`
- [x] T018 Create `AppLayout` in `src/layouts/AppLayout.tsx`: sidebar (collapsible on mobile) with nav links (Dashboard, Documents, Categories, Chat, Users), topbar with user avatar and theme toggle, `<Outlet>` for page content
- [x] T019 [P] Create `AuthLayout` in `src/layouts/AuthLayout.tsx`: centered card layout for login/register pages
- [x] T020 Implement `useToast` shared hook in `src/shared/hooks/useToast.ts`: thin wrapper around shadcn `useToast` exposing `toastSuccess`, `toastError`, `toastInfo` helpers
- [x] T021 [P] Implement `useAuthGuard` shared hook in `src/shared/hooks/useAuthGuard.ts`: reads Redux auth state, redirects to `/login` if unauthenticated; accepts `requiredRole?: UserRole` to enforce admin-only routes
- [x] T022 Implement `useTheme` hook in `src/shared/hooks/useTheme.ts`: reads `theme` from Redux auth slice, applies/removes `dark` class on `<html>`, persists preference to `localStorage`
- [x] T023 [P] Implement `fileValidation` utility in `src/shared/utils/fileValidation.ts`: validates `File` is `application/pdf` and ≤ 20 MB; returns typed result `{ valid: boolean; error?: string }`
- [x] T024 [P] Implement `formatDate` utility in `src/shared/utils/formatDate.ts`: converts ISO 8601 strings to human-readable locale strings
- [x] T025 Build the React Router v6 route tree in `src/app/router.tsx`: public routes (`/login`, `/register`) under `AuthLayout`; private routes (`/`, `/documents`, `/categories`, `/chat`, `/chat/:id`, `/users`) under `AppLayout` wrapped with `useAuthGuard`; admin-only route `/users` uses `useAuthGuard({ requiredRole: 'admin' })`
- [x] T026 Wire `src/main.tsx`: mount `<App>` (which renders `<Providers>` → `<RouterProvider router={router}>`); ensure dark class is applied before first paint by reading `localStorage`

**Checkpoint**: Foundation complete — all feature phases can now begin.

---

## Phase 3: User Story 1 — Company Registration and Authentication (Priority: P1) 🎯 MVP

**Goal**: A new company registers, logs in, maintains session across reloads, and logs out.

**Independent Test**: Register a new company → land on Dashboard → refresh browser → still authenticated → click Logout → redirected to `/login`.

### Implementation for User Story 1

- [x] T027 [P] [US1] Define `AuthState` interface and `authSlice` in `src/features/auth/store/authSlice.ts`: fields `token`, `user`, `tenant`, `theme`, `status`, `error`; reducers `setCredentials`, `clearCredentials`, `setTheme`
- [x] T028 [P] [US1] Implement `authApi` service in `src/features/auth/services/authApi.ts`: typed functions `register(payload)`, `login(payload)`, `logout()`, `getMe()` — all call `httpClient` endpoints from contracts/api.md
- [x] T029 [US1] Implement `useRegister` hook in `src/features/auth/hooks/useRegister.ts`: wraps `authApi.register` in TanStack Query `useMutation`; on success dispatches `setCredentials` to Redux, redirects to `/`; on error shows toast
- [x] T030 [US1] Implement `useLogin` hook in `src/features/auth/hooks/useLogin.ts`: same pattern as `useRegister` for `authApi.login`
- [x] T031 [P] [US1] Implement `useLogout` hook in `src/features/auth/hooks/useLogout.ts`: calls `authApi.logout`, dispatches `clearCredentials`, clears TanStack Query cache (`queryClient.clear()`), navigates to `/login`
- [x] T032 [P] [US1] Implement `useCurrentUser` hook in `src/features/auth/hooks/useCurrentUser.ts`: TanStack Query `useQuery` for `GET /auth/me` on app mount; hydrates Redux store if token exists in `localStorage` but Redux state is empty (page refresh scenario)
- [x] T033 [US1] Build `RegisterForm` component in `src/features/auth/components/RegisterForm.tsx`: fields for company name, email, password; client-side validation (non-empty, email format, password ≥ 8 chars); submit triggers `useRegister`; loading state disables submit button; error displayed inline
- [x] T034 [US1] Build `LoginForm` component in `src/features/auth/components/LoginForm.tsx`: fields for email and password; same validation and loading patterns as `RegisterForm`; submit triggers `useLogin`
- [x] T035 [P] [US1] Build `RegisterPage` in `src/features/auth/pages/RegisterPage.tsx`: renders `AuthLayout` + `RegisterForm` + link to `/login`
- [x] T036 [P] [US1] Build `LoginPage` in `src/features/auth/pages/LoginPage.tsx`: renders `AuthLayout` + `LoginForm` + link to `/register`
- [x] T037 [US1] Implement session persistence: in `authSlice`, `setCredentials` saves JWT to `localStorage`; `clearCredentials` removes it; `useCurrentUser` hook reads from `localStorage` on first mount and calls `GET /auth/me` to validate the token

**Checkpoint**: User Story 1 is fully functional and independently testable.

---

## Phase 4: User Story 2 — Document Management (Priority: P2)

**Goal**: Upload PDFs, view processing status auto-updating, and delete documents.

**Independent Test**: Upload a PDF → see "Processing" → wait for "Ready" (without refresh) → delete the document → it disappears from the list.

### Implementation for User Story 2

- [x] T038 [P] [US2] Define `Document` TypeScript interface in `src/features/documents/types.ts`: mirrors data-model.md `Document` shape
- [x] T039 [P] [US2] Implement `documentsApi` service in `src/features/documents/services/documentsApi.ts`: `listDocuments()`, `uploadDocument(file: File)`, `deleteDocument(id: string)` — all call `httpClient`
- [x] T040 [US2] Implement `useDocuments` hook in `src/features/documents/hooks/useDocuments.ts`: TanStack Query `useQuery` for document list; `refetchInterval` set to 3000 when any document has `status === 'pending' || status === 'processing'`, otherwise `false`
- [x] T041 [US2] Implement `useUploadDocument` hook in `src/features/documents/hooks/useUploadDocument.ts`: `useMutation` wrapping `documentsApi.uploadDocument`; validates file with `fileValidation` utility before upload; shows toast on success/error; invalidates `queryKeys.documents.list()` on success
- [x] T042 [US2] Implement `useDeleteDocument` hook in `src/features/documents/hooks/useDeleteDocument.ts`: `useMutation` wrapping `documentsApi.deleteDocument`; invalidates document list on success; shows success toast
- [x] T043 [P] [US2] Build `StatusBadge` component in `src/features/documents/components/StatusBadge.tsx`: renders a colored badge (shadcn `Badge`) for each `DocumentStatus` value — pending (gray), processing (yellow + spinner), ready (green), failed (red)
- [x] T044 [P] [US2] Build `UploadZone` component in `src/features/documents/components/UploadZone.tsx`: drag-and-drop area + file input button; validates file type and size client-side before calling `useUploadDocument`; shows progress feedback during upload
- [x] T045 [US2] Build `DocumentCard` component in `src/features/documents/components/DocumentCard.tsx`: displays document name, size, upload date, `StatusBadge`, and a delete button (with confirmation `AlertDialog` from shadcn); delete triggers `useDeleteDocument`
- [x] T046 [US2] Build `DocumentList` component in `src/features/documents/components/DocumentList.tsx`: renders a grid of `DocumentCard`; shows `LoadingSpinner` on initial load; shows empty-state illustration when list is empty
- [x] T047 [US2] Build `DocumentsPage` in `src/features/documents/pages/DocumentsPage.tsx`: page heading, `UploadZone` at top, `DocumentList` below; register this page at route `/documents` in `src/app/router.tsx`

**Checkpoint**: User Story 2 is fully functional and independently testable.

---

## Phase 5: User Story 3 — Category Management (Priority: P3)

**Goal**: Create named categories and assign documents to them.

**Independent Test**: Create a category → assign an uploaded document → verify the document appears under the category → remove the document from the category.

### Implementation for User Story 3

- [x] T048 [P] [US3] Define `Category` TypeScript interface in `src/features/categories/types.ts`
- [x] T049 [P] [US3] Implement `categoriesApi` service in `src/features/categories/services/categoriesApi.ts`: `listCategories()`, `createCategory(name: string)`, `deleteCategory(id: string)`, `assignDocuments(categoryId, documentIds[])`, `removeDocument(categoryId, documentId)`
- [x] T050 [US3] Implement `useCategories` hook in `src/features/categories/hooks/useCategories.ts`: TanStack Query `useQuery` for category list
- [x] T051 [US3] Implement `useCreateCategory` hook in `src/features/categories/hooks/useCreateCategory.ts`: `useMutation` wrapping `categoriesApi.createCategory`; invalidates category list; shows toast
- [x] T052 [US3] Implement `useAssignDocuments` hook in `src/features/categories/hooks/useAssignDocuments.ts`: `useMutation` wrapping `categoriesApi.assignDocuments`; invalidates both category list and document list (document `categoryIds` changes)
- [x] T053 [US3] Implement `useRemoveDocumentFromCategory` hook in `src/features/categories/hooks/useRemoveDocumentFromCategory.ts`: `useMutation` wrapping `categoriesApi.removeDocument`; invalidates category list
- [x] T054 [P] [US3] Build `CategoryForm` component in `src/features/categories/components/CategoryForm.tsx`: shadcn `Dialog` with a name input; submit triggers `useCreateCategory`; closes on success
- [x] T055 [US3] Build `DocumentAssigner` component in `src/features/categories/components/DocumentAssigner.tsx`: shadcn `Popover` listing all ready documents with checkboxes; submit triggers `useAssignDocuments`; only shows documents with `status === 'ready'`
- [x] T056 [US3] Build `CategoryList` component in `src/features/categories/components/CategoryList.tsx`: each category row shows its name, a count of assigned documents, an "Assign Documents" button (renders `DocumentAssigner`), and a delete button; document chips inside each row have an ✕ to trigger `useRemoveDocumentFromCategory`
- [x] T057 [US3] Build `CategoriesPage` in `src/features/categories/pages/CategoriesPage.tsx`: "New Category" button (opens `CategoryForm`), `CategoryList`; register at route `/categories`

**Checkpoint**: User Story 3 is fully functional and independently testable.

---

## Phase 6: User Story 4 — AI Chat (Priority: P4)

**Goal**: Chat with the AI scoped to a category, with streaming responses and persistent history.

**Independent Test**: Start a new chat scoped to a category → send a question → receive a streaming response → navigate to history → return to the conversation and see all messages.

### Implementation for User Story 4

- [x] T058 [P] [US4] Define `Conversation` and `Message` TypeScript interfaces in `src/features/chat/types.ts`
- [x] T059 [P] [US4] Implement `chatApi` service in `src/features/chat/services/chatApi.ts`: `listConversations()`, `createConversation(scopeType, scopeId, title?)`, `getMessages(conversationId)`, `sendMessage(conversationId, content)` — non-streaming path
- [x] T060 [US4] Implement `useStreamResponse` hook in `src/features/chat/hooks/useStreamResponse.ts`: attempts `EventSource` connection to the SSE streaming endpoint; accumulates token events into a `Message` object with `isStreaming: true`; on `done` event marks streaming complete and invalidates the messages query; falls back to polling `sendMessage` REST endpoint if server does not return `text/event-stream`
- [x] T061 [US4] Implement `useConversations` hook in `src/features/chat/hooks/useConversations.ts`: TanStack Query `useQuery` for conversation list
- [x] T062 [US4] Implement `useCreateConversation` hook in `src/features/chat/hooks/useCreateConversation.ts`: `useMutation`; on success navigates to `/chat/:id` and invalidates conversation list
- [x] T063 [US4] Implement `useMessages` hook in `src/features/chat/hooks/useMessages.ts`: TanStack Query `useQuery` for messages of a given `conversationId`
- [x] T064 [US4] Implement `useSendMessage` hook in `src/features/chat/hooks/useSendMessage.ts`: optimistically appends user message to cache; triggers `useStreamResponse` for AI reply; rolls back on error
- [x] T065 [P] [US4] Build `MessageBubble` component in `src/features/chat/components/MessageBubble.tsx`: user messages right-aligned, assistant left-aligned; renders markdown content for assistant messages (use `react-markdown`); shows streaming cursor animation while `isStreaming === true`
- [x] T066 [P] [US4] Build `MessageList` component in `src/features/chat/components/MessageList.tsx`: scrollable list of `MessageBubble`; auto-scrolls to bottom on new message; shows `LoadingSpinner` while loading history
- [x] T067 [US4] Build `MessageInput` component in `src/features/chat/components/MessageInput.tsx`: textarea with send button; disabled while streaming; `Enter` sends (Shift+Enter for newline); triggers `useSendMessage`
- [x] T068 [US4] Build `SessionList` component in `src/features/chat/components/SessionList.tsx`: sidebar-style list of past conversations with title, date, and scope badge; clicking navigates to `/chat/:id`; "New Chat" button opens scope-selection dialog
- [x] T069 [US4] Build `ScopeSelectorDialog` component in `src/features/chat/components/ScopeSelectorDialog.tsx`: shadcn `Dialog` allowing user to pick scope (All Documents / a Category / a specific Document); triggers `useCreateConversation`
- [x] T070 [US4] Build `ChatWindow` component in `src/features/chat/components/ChatWindow.tsx`: composes `MessageList` + `MessageInput`; shows empty state with instructions when no messages; displays scope badge in header
- [x] T071 [US4] Build `ChatPage` in `src/features/chat/pages/ChatPage.tsx`: split layout — `SessionList` on the left, `ChatWindow` on the right; reads `conversationId` from URL params to load correct session; install `react-markdown`: `npm install react-markdown`; register at routes `/chat` and `/chat/:id`

**Checkpoint**: User Story 4 is fully functional and independently testable.

---

## Phase 7: User Story 5 — User and Permission Management (Priority: P5)

**Goal**: Admins invite members, change roles, and remove members; Members cannot access this page.

**Independent Test**: Log in as Admin → go to `/users` → invite a new user as Member → log in as that Member → attempt to navigate to `/users` → get redirected → log back in as Admin and remove the Member.

### Implementation for User Story 5

- [x] T072 [P] [US5] Implement `usersApi` service in `src/features/users/services/usersApi.ts`: `listUsers()`, `inviteUser(email, role)`, `updateUserRole(userId, role)`, `removeUser(userId)`
- [x] T073 [US5] Implement `useUsers` hook in `src/features/users/hooks/useUsers.ts`: TanStack Query `useQuery` for user list
- [x] T074 [US5] Implement `useInviteUser` hook in `src/features/users/hooks/useInviteUser.ts`: `useMutation` wrapping `usersApi.inviteUser`; invalidates user list; shows success toast with invited email
- [x] T075 [US5] Implement `useUpdateRole` hook in `src/features/users/hooks/useUpdateRole.ts`: `useMutation`; optimistic update in cache; invalidates user list on settle
- [x] T076 [US5] Implement `useRemoveUser` hook in `src/features/users/hooks/useRemoveUser.ts`: `useMutation` with confirmation dialog trigger; invalidates user list on success
- [x] T077 [P] [US5] Build `RoleBadge` component in `src/features/users/components/RoleBadge.tsx`: shadcn `Badge` colored by role (admin = blue, member = gray); used in table rows
- [x] T078 [P] [US5] Build `InviteForm` component in `src/features/users/components/InviteForm.tsx`: shadcn `Dialog` with email input and role selector; submit triggers `useInviteUser`; closes on success
- [x] T079 [US5] Build `UserTable` component in `src/features/users/components/UserTable.tsx`: shadcn `Table` listing members with name, email, `RoleBadge`, role-change dropdown (`Select`), and remove button (`AlertDialog` for confirmation)
- [x] T080 [US5] Build `UsersPage` in `src/features/users/pages/UsersPage.tsx`: "Invite Member" button (opens `InviteForm`), `UserTable`; `useAuthGuard({ requiredRole: 'admin' })` at the top of the component; register at route `/users`

**Checkpoint**: User Story 5 is fully functional and independently testable.

---

## Phase 8: User Story 6 — Dashboard Overview (Priority: P6)

**Goal**: Show real-time summary counters for documents, chats, and AI usage.

**Independent Test**: After uploading a document and sending a chat message, visit the Dashboard and see correct non-zero counters.

### Implementation for User Story 6

- [x] T081 [P] [US6] Implement `dashboardApi` service in `src/features/dashboard/services/dashboardApi.ts`: `getStats()` → `GET /dashboard/stats`
- [x] T082 [US6] Implement `useDashboardStats` hook in `src/features/dashboard/hooks/useDashboardStats.ts`: TanStack Query `useQuery`; `staleTime: 30_000` (30 s refresh); `refetchInterval: 30_000` for live updates
- [x] T083 [P] [US6] Build `StatCard` component in `src/features/dashboard/components/StatCard.tsx`: shadcn `Card` with an icon, numeric value, label, and subtle trend indicator; accepts `label`, `value`, `icon`, `description` props
- [x] T084 [US6] Build `DashboardPage` in `src/features/dashboard/pages/DashboardPage.tsx`: three `StatCard` instances (Total Documents, Total Conversations, AI Usage); shows `LoadingSpinner` while stats load; renders a friendly message if no data yet; register at route `/` (index route inside `AppLayout`)

**Checkpoint**: All 6 user stories are independently functional.

---

## Phase 9: Polish & Cross-Cutting Concerns

**Purpose**: Final integration, UX refinements, and hardening across all stories.

- [x] T085 [P] Implement responsive sidebar in `AppLayout`: collapses to icon-only on mobile (< 768 px); hamburger button in topbar opens/closes it; state managed locally in `AppLayout`
- [x] T086 [P] Add dark mode theme toggle button to topbar in `AppLayout.tsx`: sun/moon icon using Lucide; triggers `useTheme` to toggle `theme` in Redux and apply/remove `dark` class on `<html>`
- [x] T087 Add 404 Not Found page in `src/shared/components/NotFoundPage.tsx` and register `*` catch-all route in `src/app/router.tsx`
- [x] T088 [P] Add loading skeleton screens (shadcn `Skeleton`) for `DocumentList`, `CategoryList`, `UserTable`, `DashboardPage`: replace `LoadingSpinner` with contextual skeletons on initial data load
- [x] T089 [P] Implement Axios 401 interceptor redirect in `src/shared/services/httpClient.ts`: on 401, dispatch `clearCredentials`, show "Your session expired" toast, redirect to `/login`
- [x] T090 [P] Add empty state illustrations/messages for: Documents (no documents yet), Categories (no categories), Chat (no conversations), Users (only you in the tenant)
- [x] T091 [P] Audit all mutation handlers for consistent loading state: every button that triggers a mutation MUST show a `LoadingSpinner` or disabled + spinner state while `isPending === true`
- [x] T092 [P] Audit all form inputs for consistent error display: use shadcn `FormMessage` under each field; ensure API validation errors (from `ApiError.details`) map to field-level messages
- [x] T093 Run final manual acceptance test walkthrough against all 6 user stories in `spec.md` and check all success criteria in SC-001 through SC-007

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — start immediately
- **Foundational (Phase 2)**: Requires Phase 1 complete — **BLOCKS all user stories**
- **US1 — Auth (Phase 3)**: Requires Phase 2 — MUST be first user story (everything else requires authentication)
- **US2 — Documents (Phase 4)**: Requires Phase 3 (authenticated API calls)
- **US3 — Categories (Phase 5)**: Requires Phase 3; benefits from US2 (document list) but can be developed independently
- **US4 — Chat (Phase 6)**: Requires Phase 3; uses categories (US3) and documents (US2) for scoping
- **US5 — Users (Phase 7)**: Requires Phase 3 — completely independent of US2/US3/US4
- **US6 — Dashboard (Phase 8)**: Requires Phase 3 — independent of all other stories
- **Polish (Phase 9)**: Requires all desired stories complete

### Within Each User Story

- API service file before hooks
- Hooks before components
- Components before page
- Page before route registration

### Parallel Opportunities

- All `[P]` tasks within a phase share no file dependencies and can run simultaneously
- After Phase 3 (Auth), stories US2, US5, and US6 can proceed in parallel
- US3 (Categories) can overlap with US2 (Documents) — they share no files
- US4 (Chat) can begin once US2 and US3 are both complete (scope selector needs both)

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational
3. Complete Phase 3: User Story 1 (Auth)
4. **STOP and VALIDATE**: Can register, login, persist session, logout
5. Demo to stakeholders

### Incremental Delivery

1. Setup + Foundational → scaffold ready
2. + US1 (Auth) → authenticated shell working
3. + US2 (Documents) → core value: PDF upload + status tracking
4. + US3 (Categories) → organized knowledge base
5. + US4 (Chat) → primary product value delivered 🎯
6. + US5 (Users) → team collaboration enabled
7. + US6 (Dashboard) → visibility layer
8. + Polish → production-ready

### Solo Developer (Sequential)

Follow the phase order exactly (Phase 1 → 2 → 3 → 4 → 5 → 6 → 7 → 8 → 9).
Each phase checkpoint is a shippable increment.

---

## Notes

- `[P]` tasks have no file conflicts with each other within the same phase
- `[US#]` label maps each task to a user story for traceability
- No test tasks generated (constitution v1.0.0: no automated tests)
- Commit after each checkpoint or logical group
- Stop at any phase checkpoint to validate the story independently
- Dark mode, responsive layout, and global error handling are woven into Phase 2 (Foundational) — they apply to every user story from the start
- `react-markdown` is installed in T071 (where it is first needed)
