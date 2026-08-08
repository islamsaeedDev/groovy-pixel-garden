# Portfolio Prisma API

Standalone Node/Express + Prisma API for the portfolio's PostgreSQL database.
This folder is **not** part of the Vite frontend build — deploy it separately
(Railway, Render, Fly.io, a VPS, etc.).

## Local setup

```bash
cd server
cp .env.example .env      # fill in DATABASE_URL + ADMIN_API_TOKEN
npm install
npm run prisma:push       # create/sync tables
npm run dev               # http://localhost:4000
```

## Endpoints

| Method | Path                    | Auth  |
| ------ | ----------------------- | ----- |
| GET    | `/health`               | none  |
| GET    | `/api/hero`             | none  |
| PUT    | `/api/hero`             | admin |
| GET    | `/api/about`            | none  |
| PUT    | `/api/about`            | admin |
| GET    | `/api/contact`          | none  |
| PUT    | `/api/contact`          | admin |
| GET    | `/api/projects`         | none  |
| GET    | `/api/projects/:id`     | none  |
| POST   | `/api/projects`         | admin |
| PUT    | `/api/projects/:id`     | admin |
| DELETE | `/api/projects/:id`     | admin |
| ...    | same for `/api/experiences`, `/api/skills` | |

Admin routes require `Authorization: Bearer <ADMIN_API_TOKEN>`.

## Deploy

Build command: `npm install && npm run build`
Start command: `npm run start`
Env vars: `DATABASE_URL`, `CORS_ORIGIN` (your published frontend URL), `ADMIN_API_TOKEN`, `PORT`.

Then set `VITE_API_URL` in the frontend to the deployed URL (e.g. `https://my-api.up.railway.app`).
