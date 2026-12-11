# Asian Enterprises — Backend (`server`)

Express + Mongoose REST API for **Asian Enterprises**.

## Setup & Development

```bash
npm install
npm run dev
```

- Listens on **`http://localhost:5000`** (`PORT=5000` in `.env`).
- Accepts requests from the frontend repository (`client`) running on port **`5173`** (`CLIENT_URL=http://localhost:5173,...` in `.env`).

## Scripts

- `npm start` — Start server (`node src/server.js`)
- `npm run dev` — Start dev server with Nodemon
- `npm run seed` — Seed products, team members, and admin account
- `npm test` — Run Jest + Supertest integration tests
