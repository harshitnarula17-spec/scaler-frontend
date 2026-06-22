# Scaler Frontend

A Next.js landing page inspired by [Scaler.com](https://www.scaler.com), designed to connect to a **separate backend project**.

## Quick Start

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Backend Integration

Set the backend URL in `.env.local`:

```
NEXT_PUBLIC_API_URL=http://localhost:8080/api
```

When the backend is unavailable, the frontend falls back to mock data in `src/data/mock.ts`.

### Expected API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/homepage` | Returns full homepage payload (see `HomePageData` in `src/lib/types.ts`) |
| `POST` | `/api/callbacks` | Accepts `{ name, email, phone, program? }`, returns `{ success, message }` |
| `GET` | `/api/brochures/:slug` | Returns `{ url: string }` for brochure download |

See `docs/BACKEND_API.md` for the full contract.

## Project Structure

```
src/
├── app/              # Next.js App Router pages
├── components/
│   ├── layout/       # Header, Footer, modals
│   └── sections/     # Landing page sections
├── data/mock.ts      # Fallback data when backend is down
└── lib/
    ├── api.ts        # Server-side API calls
    ├── client-api.ts # Client-side API calls
    └── types.ts      # Shared TypeScript types
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
