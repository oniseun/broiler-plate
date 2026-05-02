# Silver Journey — intake questionnaire

Bare-metal local development: **MySQL** + **NestJS** (`backend/`) + **React** (`frontend/`).

## Prerequisites

- Node **18.19** (`nvm use` reads `.nvmrc`)
- Docker (only for MySQL), or any MySQL 8 reachable from `.env`

## One-time setup

```bash
cd backend && npm run setup
cd ../frontend && npm run setup
```

`setup` copies env samples and installs dependencies.

## Run (two terminals)

**1 — Database**

```bash
cd backend && npm run start:db
```

Starts MySQL from `backend/docker-compose.yml` on port **3306** (aligns with `backend/.envexample`).

**2 — API**

```bash
cd backend && npm run start:dev
```

- API: [http://localhost:3006](http://localhost:3006)  
- Swagger: [http://localhost:3006/api](http://localhost:3006/api)

**3 — UI**

```bash
cd frontend && npm start
```

- App: [http://localhost:3005](http://localhost:3005)

## API shape

- `POST /questionnaires` — create (validated with `class-validator`)
- `GET /questionnaires` — list all submissions (newest first); used by the **All submissions** tab in the UI
- `GET /remote/posts/:id` — demo outbound HTTP via `@nestjs/axios` → [JSONPlaceholder](https://jsonplaceholder.typicode.com) (`REMOTE_API_BASE_URL` in `.env`)
- `GET /remote/config` — shows the resolved remote base URL

Environment variables for the API live in `backend/.env` (from `.envexample`). Sync drop-down options between:

- `backend/src/questionnaire/dto/create-questionnaire.dto.ts` → `QUESTIONNAIRE_OPTIONS`
- `frontend/src/constants/questionnaireOptions.ts`

## Optional: full stack in Docker

From the repo root:

```bash
docker compose up --build
```

## Tests

```bash
cd backend && npm test
cd ../frontend && CI=true npm test
```

`npm run test:e2e` in the backend expects a running MySQL with the same settings as `.env`.
