# API Contract: SaaS Multi-Tenant PDF Chatbot Frontend

**Date**: 2026-04-13
**Backend**: NestJS REST API (external — not owned by this project)

This document describes every REST endpoint the frontend consumes. The backend is the
source of truth; this contract is derived from the feature spec and used to drive
frontend service implementations. All requests include the `Authorization: Bearer <jwt>`
header unless marked Public.

**Base URL**: configured via `VITE_API_BASE_URL` environment variable.

---

## Authentication

### POST /auth/register — Public
Register a new tenant and its first Admin user.

**Request**
```json
{
  "companyName": "Acme Corp",
  "email": "owner@acme.com",
  "password": "secretpass"
}
```

**Response 201**
```json
{
  "token": "<jwt>",
  "user": { "id": "u1", "email": "owner@acme.com", "name": "owner@acme.com", "role": "admin", "tenantId": "t1", "createdAt": "2026-04-13T00:00:00Z" },
  "tenant": { "id": "t1", "name": "Acme Corp", "createdAt": "2026-04-13T00:00:00Z" }
}
```

**Errors**: 400 (validation), 409 (email already exists)

---

### POST /auth/login — Public
Authenticate an existing user.

**Request**
```json
{
  "email": "owner@acme.com",
  "password": "secretpass"
}
```

**Response 200**
```json
{
  "token": "<jwt>",
  "user": { ... },
  "tenant": { ... }
}
```

**Errors**: 400 (validation), 401 (invalid credentials)

---

### POST /auth/logout — Authenticated
Invalidate the current JWT server-side (if the backend maintains a denylist).

**Response 204** (no body)

---

### GET /auth/me — Authenticated
Return the current user and tenant from the token.

**Response 200**
```json
{
  "user": { ... },
  "tenant": { ... }
}
```

**Errors**: 401 (expired/invalid token)

---

## Documents

### GET /documents — Authenticated
List all documents belonging to the current tenant.

**Response 200**
```json
{
  "data": [
    {
      "id": "d1",
      "tenantId": "t1",
      "name": "handbook.pdf",
      "sizeBytes": 1048576,
      "status": "ready",
      "uploadedAt": "2026-04-13T10:00:00Z",
      "processedAt": "2026-04-13T10:01:30Z",
      "categoryIds": ["c1"]
    }
  ],
  "total": 1
}
```

---

### POST /documents — Authenticated (Admin or Member)
Upload a new PDF document. `multipart/form-data`.

**Request**: `file` field (PDF, max 20 MB)

**Response 201**
```json
{
  "id": "d2",
  "name": "policy.pdf",
  "sizeBytes": 512000,
  "status": "pending",
  "uploadedAt": "2026-04-13T10:05:00Z",
  "processedAt": null,
  "categoryIds": []
}
```

**Errors**: 400 (not a PDF, file too large), 413 (payload too large)

---

### DELETE /documents/:id — Authenticated (Admin)
Delete a document and all its embeddings.

**Response 204** (no body)

**Errors**: 403 (Member role), 404 (not found)

---

## Categories

### GET /categories — Authenticated
List all categories for the current tenant.

**Response 200**
```json
{
  "data": [
    { "id": "c1", "tenantId": "t1", "name": "HR Policies", "documentIds": ["d1"], "createdAt": "2026-04-12T00:00:00Z" }
  ],
  "total": 1
}
```

---

### POST /categories — Authenticated (Admin)
Create a new category.

**Request**
```json
{ "name": "Legal" }
```

**Response 201**
```json
{ "id": "c2", "name": "Legal", "documentIds": [], "createdAt": "2026-04-13T11:00:00Z" }
```

**Errors**: 400 (empty name), 403 (Member role)

---

### DELETE /categories/:id — Authenticated (Admin)
Delete a category. Does not delete the associated documents.

**Response 204**

---

### POST /categories/:id/documents — Authenticated (Admin)
Associate documents with a category.

**Request**
```json
{ "documentIds": ["d1", "d2"] }
```

**Response 200** — returns updated category

---

### DELETE /categories/:id/documents/:documentId — Authenticated (Admin)
Remove a document from a category.

**Response 204**

---

## Conversations (Chat)

### GET /conversations — Authenticated
List all conversations for the current user.

**Response 200**
```json
{
  "data": [
    {
      "id": "cv1",
      "title": "Q about onboarding",
      "scopeType": "category",
      "scopeId": "c1",
      "createdAt": "2026-04-13T09:00:00Z",
      "updatedAt": "2026-04-13T09:15:00Z",
      "messageCount": 4
    }
  ],
  "total": 1
}
```

---

### POST /conversations — Authenticated
Start a new conversation.

**Request**
```json
{
  "scopeType": "category",
  "scopeId": "c1",
  "title": "Q about onboarding"
}
```

**Response 201** — returns full Conversation object

---

### GET /conversations/:id/messages — Authenticated
Retrieve message history for a conversation.

**Response 200**
```json
{
  "data": [
    { "id": "m1", "role": "user", "content": "What is the vacation policy?", "createdAt": "2026-04-13T09:01:00Z" },
    { "id": "m2", "role": "assistant", "content": "According to the HR handbook...", "createdAt": "2026-04-13T09:01:05Z" }
  ],
  "total": 2
}
```

---

### POST /conversations/:id/messages — Authenticated
Send a user message and receive the AI response.

**Non-streaming response (200)**
```json
{
  "userMessage": { "id": "m3", "role": "user", "content": "How many vacation days?", "createdAt": "..." },
  "assistantMessage": { "id": "m4", "role": "assistant", "content": "You get 20 days...", "createdAt": "..." }
}
```

**Streaming response (200, `Content-Type: text/event-stream`)**
```
data: {"type":"token","content":"You "}
data: {"type":"token","content":"get "}
data: {"type":"token","content":"20 days..."}
data: {"type":"done","messageId":"m4"}
```

The frontend `useStreamResponse` hook handles both content types transparently.

---

## Users

### GET /users — Authenticated (Admin only)
List all users in the current tenant.

**Response 200**
```json
{
  "data": [
    { "id": "u1", "email": "owner@acme.com", "name": "Alice", "role": "admin", "createdAt": "..." }
  ],
  "total": 1
}
```

**Errors**: 403 (Member role)

---

### POST /users/invite — Authenticated (Admin only)
Invite a new user to the tenant.

**Request**
```json
{ "email": "bob@acme.com", "role": "member" }
```

**Response 201**
```json
{ "id": "u2", "email": "bob@acme.com", "role": "member", "createdAt": "..." }
```

**Errors**: 400 (invalid email), 403 (Member role), 409 (already a member)

---

### PATCH /users/:id/role — Authenticated (Admin only)
Change a user's role.

**Request**
```json
{ "role": "admin" }
```

**Response 200** — returns updated User object

**Errors**: 403 (Member role), 404 (user not found)

---

### DELETE /users/:id — Authenticated (Admin only)
Remove a user from the tenant.

**Response 204**

**Errors**: 403 (Member role), 404 (user not found)

---

## Dashboard

### GET /dashboard/stats — Authenticated
Return tenant-level summary metrics.

**Response 200**
```json
{
  "totalDocuments": 12,
  "totalConversations": 47,
  "aiUsage": {
    "questionsAsked": 312,
    "tokensConsumed": null
  },
  "updatedAt": "2026-04-13T11:00:00Z"
}
```

---

## Common Error Shape

All API errors return:

```json
{
  "statusCode": 403,
  "code": "FORBIDDEN",
  "message": "Only admins can perform this action."
}
```

The Axios response interceptor maps this to the `ApiError` type defined in
[data-model.md](../data-model.md) and triggers a toast notification.
