# Quickstart: SaaS Multi-Tenant PDF Chatbot Frontend

**Date**: 2026-04-13

## Prerequisites

- Node.js 20+ and npm 10+ (or pnpm 9+)
- A running instance of the NestJS backend API
- Git

## 1. Install dependencies

```bash
npm install
```

## 2. Configure environment

Copy the example environment file and fill in your backend URL:

```bash
cp .env.example .env.local
```

`.env.example`:
```
VITE_API_BASE_URL=http://localhost:3000
```

## 3. Start the development server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## 4. Register a tenant

1. Navigate to `/register`.
2. Enter a company name, email, and password.
3. You will be redirected to the Dashboard.

## 5. Upload a document

1. Navigate to **Documents** in the sidebar.
2. Click **Upload PDF** and select a file ≤ 20 MB.
3. The document appears with status **Processing**. Wait for it to change to **Ready**
   (polling every 3 seconds).

## 6. Create a category and start a chat

1. Navigate to **Categories**, create a category, and assign the uploaded document.
2. Navigate to **Chat**, select the category, and type a question.
3. The AI response streams in real time (if the backend supports SSE).

## 7. Invite a team member (Admin only)

1. Navigate to **Users** (visible only to Admins).
2. Click **Invite**, enter the email and choose a role.

## Build for production

```bash
npm run build
```

Output is in the `dist/` directory. Serve with any static file host (Nginx, Vercel,
Netlify, AWS S3 + CloudFront).

## Dark mode

Click the theme toggle in the top-right corner of the sidebar. The preference is saved
to the Redux store and persisted in `localStorage`.

## Troubleshooting

| Symptom | Likely cause | Fix |
|---------|-------------|-----|
| Blank screen after login | `VITE_API_BASE_URL` misconfigured | Check `.env.local` |
| 401 on every request | JWT expired or missing | Log out and log in again |
| Document stuck on "Processing" | Backend embedding service is down | Check backend logs |
| Chat returns empty response | No ready documents in selected scope | Upload and wait for Ready status |
