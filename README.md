# Gaming Companion

A small web app for logging gaming sessions. Sign in with GitHub, start a session when you begin playing, end it when you stop, and the dashboard keeps track of your total sessions, time played and daily streak.

![Dashboard](docs/screenshots/dashboard.png)

<details>
<summary>Landing page</summary>

![Landing page](docs/screenshots/landing.png)

</details>

## Features

- **GitHub sign-in** with database-backed sessions (Auth.js)
- **Session tracking:** start a session with a game, optional mood and notes; a live "Now playing" timer runs until you end it; delete mistakes
- **Dashboard stats:** total sessions, total time played, current daily streak and time played this week
- **Activity and top games:** a last-7-days activity chart and your most-played games
- **History grouped by day,** with per-day totals
- **Time-zone aware:** days and times follow the user's own time zone, picked up from the browser
- **One active session at a time,** enforced on the server, including against double-submits

## Tech stack

- [Next.js 15](https://nextjs.org) (App Router, React Server Components, Server Actions)
- [Auth.js v5](https://authjs.dev) with the Prisma adapter
- [Prisma 6](https://www.prisma.io) and PostgreSQL
- [Tailwind CSS 4](https://tailwindcss.com)
- TypeScript

## Running locally

### 1. Prerequisites

- Node.js 20 or newer
- PostgreSQL 14 or newer, via either option below

**Homebrew (macOS)**

```bash
brew install postgresql@16
brew services start postgresql@16
createdb gamer_companion
```

Your connection string is `postgresql://<your-mac-username>@localhost:5432/gamer_companion`.

**Docker**

```bash
docker compose up -d
```

Your connection string is `postgresql://postgres:postgres@localhost:5432/gamer_companion` (the default in `.env.example`).

### 2. Create a GitHub OAuth app

Go to [GitHub → Settings → Developer settings → OAuth Apps](https://github.com/settings/developers) and create a new app:

- **Homepage URL:** `http://localhost:3000`
- **Authorization callback URL:** `http://localhost:3000/api/auth/callback/github`

Copy the client ID and generate a client secret.

### 3. Configure and run

```bash
npm install
cp .env.example .env      # then fill in the values
npx auth secret           # writes AUTH_SECRET to .env.local (or paste one into .env)
npm run db:migrate        # creates the database tables
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Generate the Prisma client and build for production |
| `npm start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npm run db:migrate` | Apply database migrations |
| `npm run db:studio` | Browse the database in Prisma Studio |

## Project structure

```
prisma/
  schema.prisma          Database schema
  migrations/            SQL migrations
src/
  app/
    page.tsx             Landing page
    auth/signin/         Sign-in page
    dashboard/           Signed-in dashboard
    actions/sessions.ts  Server Actions: start, end and delete sessions
    api/auth/            Auth.js route handler
  components/            UI components (dashboard panels, icons, shared styles in ui.ts)
  lib/
    auth.ts              Auth.js configuration
    prisma.ts            Prisma client
    sessions.ts          Read queries and stats
    time.ts              Time-zone, streak and formatting helpers
    moods.ts             Mood options shared by client and server
```

## Status and future ideas

This project is feature-complete for its current scope: personal session tracking. The database schema already includes models for ideas that were planned but not built:

- Friends and comparing activity (`Friendship`)
- User profiles and preferences beyond time zone (`UserProfile`, `UserPreference`)
- Achievements (`Achievement`, `UserAchievement`)
- Game metadata: genres, platforms, cover art (`Genre`, `Platform`, `Game`)
- Pre-aggregated daily stats for larger datasets (`DailyGameSummary`)

Other natural next steps: editing sessions and adding past ones, game search backed by a catalogue such as IGDB, playtime charts, and more sign-in providers.
