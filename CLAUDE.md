# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm install           # install dependencies
npm run dev:all       # start frontend (localhost:3000) + backend (localhost:3001) together
npm run dev           # frontend only (API calls will fail without the backend)
npm run dev:server    # backend only (tsx watch server/index.ts)
npm run build         # production build to /build
```

No test runner or linter is configured.

## Architecture

Full-stack single-page app: React 18 + Vite + TypeScript frontend, Express 5 + SQLite backend.

**Frontend** (`src/`) — all game UI and state.
- `src/App.tsx` — root component; owns all game state (`useState`) for boxes, score, auth, and history. Renders either the landing screen or the game screen depending on `gameStarted`.
- `src/components/AuthDialog.tsx` — sign-in / sign-up modal using `react-hook-form` and shadcn Tabs/Dialog.
- `src/components/UserHeader.tsx` — top-right bar shown during gameplay for signed-in users.
- `src/components/ScoreHistory.tsx` — modal listing past scores fetched from the backend.
- `src/lib/auth.ts` — localStorage helpers (`saveAuth`, `loadAuth`, `clearAuth`) keyed to `treasure_auth_token`.
- `src/lib/api.ts` — typed `fetch` wrapper that injects the JWT Bearer token and clears auth on 401. Exposes `signUp`, `signIn`, `postScore`, `fetchMyScores`.
- `src/types/auth.ts` — shared types: `AuthUser` (`userId`, `username`, `token`) and `ScoreRecord`.

**Backend** (`server/`) — Express REST API on port 3001.
- `server/index.ts` — Express app; mounts `/api/auth` and `/api/scores`. CORS is locked to `http://localhost:3000` — update here if changing the frontend port.
- `server/db.ts` — opens (and auto-creates) a SQLite database at `server/data/game.db` via `better-sqlite3`. Tables: `users` (id, username, password, created_at) and `game_scores` (id, user_id, score, treasure_found as INTEGER 0/1, played_at as unix epoch).
- `server/routes/auth.ts` — `POST /api/auth/signup`, `POST /api/auth/signin`; passwords hashed with `bcryptjs`, JWT tokens expire in 7 days. Username: 3–30 alphanumeric/underscores; password: min 6 chars.
- `server/routes/scores.ts` — `POST /api/scores` (save game result), `GET /api/scores/me` (returns last 20 scores, newest first); requires JWT.
- `server/middleware/auth.ts` — validates Bearer token, attaches `req.user` (`{ id, username }`). JWT secret read from `process.env.JWT_SECRET`, defaults to `dev-secret-change-in-production`.

**Vite proxy:** `/api` requests from the frontend are proxied to `http://localhost:3001`, so no CORS issues in dev.

**UI stack:**
- Tailwind CSS (amber color palette throughout).
- `motion/react` (Framer Motion) for chest-open animations.
- `src/components/ui/` — full shadcn/ui component library (Radix UI primitives). Import from here rather than installing additional packages.
- Path alias `@` resolves to `src/`.

**Game mechanics:** Three chests, one randomly holds treasure (+$100), the others contain skeletons (-$50). Finding the treasure or opening all chests ends the game. Signed-in users have scores saved automatically via `postScore`; guests play without persistence.

**Assets:**
- `src/assets/` — chest images (`treasure_closed.png`, `treasure_opened.png`, `treasure_opened_skeleton.png`, `key.png`).
- `src/audios/` — `chest_open.mp3` (treasure) and `chest_open_with_evil_laugh.mp3` (skeleton).

**Other components:**
- `src/components/figma/ImageWithFallback.tsx` — utility wrapper that renders an `<img>` with a fallback; imported by Figma-generated code.

**Guidelines file:** `src/guidelines/Guidelines.md` is a template for project-specific AI guidelines — add rules there when expanding the project.
