# GGWire 2.0 — Esports News & Match Hub

GGWire is a React web application for esports fans. It brings news, game-specific coverage, and upcoming match information together in one responsive interface. The project is structured to demonstrate the core CPIT-405 requirements: semantic HTML, responsive CSS, JavaScript interactivity and validation, reusable React components, props, state management, routing, API integration, deployment, documentation, and accessibility.

## What changed in version 2.0

The original project was a multi-page HTML/CSS/vanilla-JavaScript website. It has been migrated to a React + Vite application while retaining its six-game catalogue, local news/match snapshots, GNews/PandaScore data refresh scripts, and Supabase-based editorial workflow.

### Main features

- **News feed:** featured story, responsive news cards, title/description search, and game filters.
- **Game hubs:** dedicated pages for Valorant, Counter-Strike 2, League of Legends, Dota 2, Fortnite, and Rocket League.
- **Match schedule:** upcoming matches sorted by start time, team logos, tournament names, and safe external stream links when supplied by PandaScore.
- **Original stories:** articles created by the GGWire administrator are displayed alongside API news.
- **Admin portal:** Supabase email/password sign-in, administrator-role gate, article publishing, optional image upload, published-post preview, and deletion.
- **Scheduled data refresh:** GitHub Actions refreshes the JSON snapshots every six hours when the required API secrets are configured.
- **GitHub Pages deployment:** a separate workflow builds and deploys the React app after pushes to `main`.

## Technology stack

| Area | Technology |
|---|---|
| UI | React 19, JSX, reusable functional components |
| Build tooling | Vite |
| Navigation | React Router with `HashRouter` for GitHub Pages compatibility |
| State | React `useState`, `useEffect`, `useMemo`, and Context providers |
| Authentication and content | Supabase Auth, Database, and Storage |
| External data | GNews API and PandaScore API |
| Automation / hosting | GitHub Actions and GitHub Pages |
| Tests | Node.js built-in test runner |

## Run locally

### Requirements

- Node.js 20 or later
- npm
- A modern browser

### Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

The site can be browsed without API keys because the checked-in JSON snapshots provide the public news and match data. Supabase must be configured to use the admin portal and publish original stories.

### Build and test

```bash
npm test
npm run build
npm run preview
```

## Supabase setup

The project uses the existing Supabase project configuration from the original source archive. The `.env.example` file contains the browser-safe project URL and publishable key that were already present in the original project. Copy it to `.env.local` and verify the values against your Supabase dashboard.

**Never use a `service_role` key or Supabase secret key in a Vite `VITE_*` variable.** Browser-exposed publishable/anon keys are safe only when database and storage Row Level Security (RLS) policies are correctly configured.

1. Open the Supabase project SQL Editor.
2. Run [`supabase.sql`](./supabase.sql). It creates the `posts` table, public read policies, admin-only insert/delete policies, and the `post-images` storage bucket policies.
3. In Supabase Authentication, create the administrator user using email/password.
4. Grant the admin role from the SQL Editor. Replace the example email with the administrator's email and run:

   ```sql
   update auth.users
   set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'::jsonb
   where email = 'admin@example.com';
   ```

5. Sign out and sign in again so the updated role is present in the refreshed session token.

The application checks `user.app_metadata.role === 'admin'` before displaying the admin dashboard. Supabase RLS independently enforces the same role for database and storage write operations. Client-side route protection is not treated as the security boundary.

## External API data

The browser reads public snapshots from `public/data/news.json` and `public/data/matches.json`. API credentials are only used by the Node.js scripts and GitHub Actions; they are not embedded in browser code.

Run a refresh locally (PowerShell):

```powershell
$env:GNEWS_API_KEY="your_gnews_key"
$env:PANDASCORE_TOKEN="your_pandascore_token"
npm run fetch:news
npm run fetch:matches
```

Run a refresh locally (macOS/Linux):

```bash
GNEWS_API_KEY="your_gnews_key" npm run fetch:news
PANDASCORE_TOKEN="your_pandascore_token" npm run fetch:matches
```

The scripts validate API responses, remove duplicate news URLs, sort records, and write snapshots atomically. If a refresh returns no usable data, the last good snapshot is preserved. Fortnite is included in the news feed but is skipped by the match script because the current game catalogue has no PandaScore endpoint configured for it.

### GitHub Actions secrets

In the repository, open **Settings → Secrets and variables → Actions** and add:

- `GNEWS_API_KEY`
- `PANDASCORE_TOKEN`
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

The first two are used by the scheduled data workflow. The Supabase values are used at build time by the deployment workflow. The Supabase publishable key is intended for browser use; do not add a service-role key.

## GitHub Pages deployment

1. Push the project to the `main` branch of the GitHub repository.
2. Add the Actions secrets listed above.
3. Open **Settings → Pages** and set the build/deployment source to **GitHub Actions**.
4. Open the **Actions** tab and run **Build and deploy GGWire** (or push a commit to `main`).
5. After the deployment workflow succeeds, open the URL shown in the `github-pages` environment.

`HashRouter` keeps page navigation compatible with GitHub Pages project sites, where server-side rewrite rules are not available by default.

## Project structure

```text
src/
  components/       Reusable UI components (Header, NewsCard, MatchCard, etc.)
  context/          Authentication and application-data providers
  pages/            Home, games, game detail, article, and admin pages
  services/         Supabase and data access functions
  utils/            Filtering, date formatting, validation, and asset helpers
  App.jsx           Route definitions
  main.jsx          React entry point and providers
  styles.css        Responsive design system and accessibility states
public/
  data/             Public JSON snapshots and game catalogue
  images/games/     Game artwork retained from the original project
scripts/            Server-side GNews and PandaScore refresh scripts
supabase.sql        Database schema and RLS/storage policies
.github/workflows/  Scheduled data refresh and Pages deployment
 tests/             Node built-in unit tests for filtering and validation
```

## Rubric alignment and evidence

| CPIT-405 criterion | Implementation in GGWire 2.0 |
|---|---|
| HTML | `index.html` provides semantic document metadata and the React mount point; page content uses semantic React-rendered HTML. |
| CSS | `src/styles.css` provides a responsive layout, focus states, hover states, and reduced-motion support. |
| JavaScript interactivity and form validation | Search, game filters, admin forms, validation helpers, and asynchronous feedback. |
| User events | React event handlers for input, submit, filter selection, deletion, and sign-out. |
| React components | Reusable components in `src/components` and page components in `src/pages`. |
| Prop management | Components receive data and callbacks through props, e.g. `NewsCard`, `MatchCard`, and `GameTabs`. |
| State management | `useState`, `useEffect`, `useMemo`, and Context providers for auth and shared data. |
| Routing and navigation | React Router routes for news, games, game details, articles, and protected admin dashboard. |
| API fetching | GNews and PandaScore refresh scripts plus Supabase Auth/Database/Storage integration. |
| Key features | News, search, filters, game pages, match listings, admin publishing, image upload, and deletion. |
| Deployment | GitHub Actions workflow builds and deploys to GitHub Pages. A successful run and live URL must still be recorded. |
| Documentation | This README, Supabase SQL setup, environment instructions, workflow notes, and project report. |
| Accessibility | Semantic elements, labels, keyboard focus, skip link, alt text for content images, and reduced-motion support. |

## Before final submission

- Run `npm install`, `npm test`, and `npm run build` locally.
- Execute the Supabase SQL and verify the admin role and RLS policies.
- Add the four GitHub Actions secrets and confirm both workflows succeed.
- Test the website at desktop, tablet, and mobile widths, including keyboard-only navigation.
- Capture screenshots of the home page, game catalogue, game detail, article, and admin workflow.
- Add team names, student IDs, repository URL, and deployed URL to the CPIT-405 report.
- Demonstrate the project during the final lecture as required by the course brief.
## Team

| Name | Student ID |
|---|---|
| Hamad Binafif | 2337935 |
| Mohammed Khalid Bahassn | 2242126 |
