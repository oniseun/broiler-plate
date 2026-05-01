# Frontend (React)

See the repository **[README.md](../README.md)** for setup and ports.

- **Dev:** `npm run setup` → `npm start` (port from `.env.development.local`, default 3005)
- **API base URL:** `REACT_APP_API_ENDPOINT` in `.env.development.local` (points at the Nest server, e.g. `http://localhost:3006`)

Keep drop-down / radio values aligned with `src/constants/questionnaireOptions.ts` and the backend DTO.
