# Data Model: SaaS Multi-Tenant PDF Chatbot Frontend

**Date**: 2026-04-13
**Feature**: [spec.md](./spec.md)

This document describes the TypeScript data model used by the frontend. All shapes
mirror the API contract (see [contracts/api.md](./contracts/api.md)). The frontend
never writes to storage directly — all persistence goes through the API.

---

## Core Entities

### Tenant

```typescript
interface Tenant {
  id: string;
  name: string;
  createdAt: string; // ISO 8601
}
```

### User

```typescript
type UserRole = 'admin' | 'member';

interface User {
  id: string;
  tenantId: string;
  email: string;
  name: string;
  role: UserRole;
  createdAt: string;
}
```

### Document

```typescript
type DocumentStatus = 'pending' | 'processing' | 'ready' | 'failed';

interface Document {
  id: string;
  tenantId: string;
  name: string;       // Original filename
  sizeBytes: number;
  status: DocumentStatus;
  uploadedAt: string;
  processedAt: string | null;
  categoryIds: string[];
}
```

**State transitions**:

```
pending → processing → ready
                    ↘ failed
```

Polling strategy: TanStack Query polls every 3 s while any document has
`status === 'pending' || status === 'processing'`.

### Category

```typescript
interface Category {
  id: string;
  tenantId: string;
  name: string;
  documentIds: string[];
  createdAt: string;
}
```

### Conversation (Chat Session)

```typescript
interface Conversation {
  id: string;
  tenantId: string;
  userId: string;
  title: string;          // Auto-generated from first message or user-provided
  scopeType: 'category' | 'document' | 'all';
  scopeId: string | null; // categoryId or documentId; null when scopeType === 'all'
  createdAt: string;
  updatedAt: string;
  messageCount: number;
}
```

### Message

```typescript
type MessageRole = 'user' | 'assistant';

interface Message {
  id: string;
  conversationId: string;
  role: MessageRole;
  content: string;
  createdAt: string;
  isStreaming?: boolean; // Client-only flag; never persisted
}
```

### DashboardStats

```typescript
interface DashboardStats {
  totalDocuments: number;
  totalConversations: number;
  aiUsage: {
    questionsAsked: number;
    tokensConsumed: number | null; // null if backend tracks only questions
  };
  updatedAt: string;
}
```

---

## Client-Only State (Redux)

These shapes exist only in the Redux store and are never sent to the API.

### AuthState

```typescript
interface AuthState {
  token: string | null;
  user: User | null;
  tenant: Tenant | null;
  theme: 'light' | 'dark' | 'system';
  status: 'idle' | 'loading' | 'authenticated' | 'error';
  error: string | null;
}
```

### ApiError (shared type for error normalization)

```typescript
interface ApiError {
  status: number;
  code: string;        // Machine-readable error code from backend
  message: string;     // Human-readable message for toast display
  details?: unknown;   // Optional validation errors
}
```

---

## Validation Rules (frontend enforcement)

| Field | Rule |
|-------|------|
| File upload | MUST be `application/pdf`; max 20 MB |
| User email | MUST match RFC 5322 pattern |
| Password | MUST be ≥ 8 characters |
| Category name | MUST be 1–100 characters, non-empty |
| Company name | MUST be 1–200 characters, non-empty |
| Message content | MUST be non-empty, max 4000 characters |

Frontend validation provides immediate feedback; API validation is authoritative.

---

## TanStack Query Cache Keys

```typescript
const queryKeys = {
  documents: {
    all: ['documents'] as const,
    list: () => [...queryKeys.documents.all, 'list'] as const,
    detail: (id: string) => [...queryKeys.documents.all, id] as const,
  },
  categories: {
    all: ['categories'] as const,
    list: () => [...queryKeys.categories.all, 'list'] as const,
  },
  conversations: {
    all: ['conversations'] as const,
    list: () => [...queryKeys.conversations.all, 'list'] as const,
    detail: (id: string) => [...queryKeys.conversations.all, id] as const,
    messages: (id: string) => [...queryKeys.conversations.detail(id), 'messages'] as const,
  },
  users: {
    all: ['users'] as const,
    list: () => [...queryKeys.users.all, 'list'] as const,
  },
  dashboard: {
    stats: ['dashboard', 'stats'] as const,
  },
};
```
