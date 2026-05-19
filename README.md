# DocuFlow

DocuFlow is a document workflow dashboard for tracking internal documents across `draft`, `review`, `revised`, and `approved` stages. The frontend is built with React + Vite, and the backend uses FastAPI with PostgreSQL.

## The Problem

In many organizations, document handling still happens through chat, spreadsheets, and scattered approvals. That creates several operational issues:

- Document status is hard to track in real time.
- Supervisors do not have a clear view of which files need immediate review.
- Priority decisions are often subjective and inconsistent.
- Manual follow-up makes document turnaround slower than it should be.

This project was designed to simulate a more structured workflow where creators and supervisors can work on the same document pipeline with clearer status visibility.

## The Solution

DocuFlow provides a lightweight kanban-style workflow system backed by FastAPI and PostgreSQL.

Key features:

- Drag-and-drop kanban board for moving documents between workflow stages.
- Persistent document status updates stored in PostgreSQL.
- Supervisor dashboard for high-level monitoring.
- Creator dashboard for tracking personal documents.
- Priority scoring layer for review-focused decision support.
- Simple login page that switches active role based on backend user data.
- Internationalized UI with Indonesian and English support.

## Technical Challenges

Several implementation challenges had to be handled to make the app stable:

- Connecting React to FastAPI without conflicting with local MSW mocks.
- Mapping backend `snake_case` payloads into frontend `camelCase` types consistently.
- Making drag-and-drop updates feel immediate through optimistic UI, while still rolling back safely on API failure.
- Ensuring kanban state stays synchronized with React Query refetches after mutations.
- Handling PostgreSQL schema mismatches and foreign key constraints during FastAPI seed startup.
- Keeping role-based UI simple while still grounded in actual backend user records.

## Stack

- Frontend: React, TypeScript, Vite, Zustand, TanStack Query, dnd-kit, i18next
- Backend: FastAPI, SQLAlchemy, PostgreSQL
- Mocking: MSW, disabled by default when real API is active

## Run Locally

### Backend

```powershell
cd backend
.\venv\Scripts\uvicorn.exe app.main:app --reload