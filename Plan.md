# Scaffold Next.js Todo App

## Summary

Build a greenfield Next.js + React + TypeScript app using the App Router, styled with the current Bootstrap 5 release from npm. The app will be a responsive single-page todo experience with CRUD, complete/active toggle, clear visual status cues, and browser `localStorage` persistence. Because you chose browser-only persistence, the “API Server” requirement will be satisfied with a minimal Next.js API route for health/sample backend structure, but task CRUD will remain client-side in v1.

## Implementation Changes

- Initialize a new Next.js TypeScript app in the current workspace with standard scripts for `dev`, `build`, `start`, and `lint`.
- Add Bootstrap and wire global Bootstrap styles in the app entrypoint; keep the UI responsive with Bootstrap layout/components rather than custom CSS-heavy styling.
- Create a small todo domain model:
  - `Todo`: `id`, `title`, `completed`, `createdAt`, `updatedAt`
  - Client helpers for load/save/validate against `localStorage`
- Build a single main todo page with:
  - Input to create tasks, rejecting empty/whitespace-only titles
  - List of tasks with clear status at a glance using Bootstrap badges/checkbox styling/text decoration
  - Inline or modal editing flow for title updates
  - Delete action per task
  - Toggle action to mark each task completed or active
  - Empty state when no tasks exist
- Add a minimal Next.js API route such as `/api/health` returning app status JSON so the scaffold includes backend structure without making it the persistence layer.
- Keep state management local to the page or a focused client component tree; initialize from `localStorage` on mount and persist after each mutation.
- Add concise documentation in the repo root explaining setup, architecture, and why CRUD is client-persisted in v1.

## Public Interfaces / Types

- Expose a shared `Todo` TypeScript type for UI and storage helpers.
- Add a storage utility interface with explicit operations: load all todos, save all todos, create/update/delete/toggle helpers or a reducer-backed equivalent.
- Add one backend route contract:
  - `GET /api/health` -> simple JSON payload indicating service availability and app name/version marker.

## Test Plan

- Verify app boots with `npm run dev` and renders correctly on mobile and desktop widths.
- Verify creating a task adds it immediately and persists after refresh.
- Verify empty task submission is blocked with visible feedback.
- Verify editing a task updates the title and preserves status.
- Verify deleting a task removes it and persists after refresh.
- Verify toggling between active/completed updates the visual treatment immediately and persists after refresh.
- Verify empty state renders correctly before first task and after deleting all tasks.
- Verify `/api/health` responds with success JSON.

## Assumptions

- Use the latest stable Bootstrap 5 package available at scaffold time.
- Use Next.js App Router rather than the legacy Pages Router.
- Keep v1 scope to CRUD + status toggle only; do not include filters, counts, Kanban, SQLite, auth, or other Phase 2 enhancements.
- Use browser `localStorage` as the source of truth for tasks; no server-side task persistence in this phase.
