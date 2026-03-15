# Simple Todo

A responsive todo application built with Next.js, React, TypeScript, and Bootstrap 5.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## What is included

- Create, edit, delete, and complete or reactivate tasks
- Clear task status badges and card accents for quick scanning
- Browser `localStorage` persistence so tasks survive refreshes
- A minimal backend route at `/api/health`

## Architecture notes

- The UI is rendered with the Next.js App Router.
- Todo CRUD is intentionally client-side in v1, with `localStorage` as the source of truth.
- The backend route exists to provide API server structure without introducing server-side persistence yet.
