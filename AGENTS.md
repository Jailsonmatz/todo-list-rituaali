# Project Context: Todo List (Rituaali)

## Tech Stack
- **Backend:** NestJS, Prisma (v6), SQLite.
- **Frontend:** React (Vite), Tailwind CSS, TypeScript.
- **Persistence:** SQLite (`prisma/dev.db`).
- **Tests:** Jest (Backend), Vitest + RTL (Frontend).

## Architecture Decisions
- **Monorepo structure:** `/backend` and `/frontend` directories.
- **Database:** Prisma as the ORM. Migrations must be run before starting the app.
- **CORS:** Enabled in backend to allow frontend communication.
- **Containerization:** Docker for both services, orchestrated via Docker Compose.

## Critical Rules
- Always use **Conventional Commits**.
- Every feature or bug fix must have accompanying tests.
- When adding a new dependency, ensure it is compatible with the containerized environment.
- Use `npm` as the package manager.
- Frontend communicates with backend at `http://localhost:3000`.

## Scripts
- **Backend:** `npm run start:dev`, `npm run test`, `npm run test:e2e`.
- **Frontend:** `npm run dev`, `npm run test`.
- **Docker:** `docker-compose up --build`.