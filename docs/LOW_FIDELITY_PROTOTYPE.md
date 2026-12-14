# GGWire 2.0 — Low-Fidelity Paper Prototype

These wireframes document the intended layout and main interactions before visual styling. They are intentionally low fidelity: they describe structure, hierarchy, and navigation rather than final colors or pixel-perfect measurements.

## 1. Home / News Feed

```text
┌────────────────────────────────────────────────────────────────────┐
│ GGWIRE                 News       Games             Admin portal    │
├────────────────────────────────────────────────────────────────────┤
│ THE ESPORTS BRIEFING                                                │
│ Stay ahead of the game.                          [GGW visual mark]   │
│ Breaking stories, game updates, and match days — all in one place.  │
│ [Explore latest news]  [Browse games]                               │
├────────────────────────────────────────────────────────────────────┤
│ THE FEED                                       [ Search stories... ] │
│ [All games] [Valorant] [CS2] [LoL] [Dota 2] [Fortnite] [Rocket...]   │
│                                                                    │
│ LATEST STORIES                                  UPCOMING MATCHES     │
│ ┌─────────────────────────────┐                 ┌─────────────────┐  │
│ │       FEATURED STORY        │                 │ Team A  VS B    │  │
│ │       image / game tag      │                 │ League / time   │  │
│ │       headline + summary    │                 │ [Watch stream]  │  │
│ └─────────────────────────────┘                 └─────────────────┘  │
│ ┌─────────────────┐ ┌─────────────────┐       ┌─────────────────┐  │
│ │ Story card      │ │ Story card      │       │ Match card      │  │
│ └─────────────────┘ └─────────────────┘       └─────────────────┘  │
└────────────────────────────────────────────────────────────────────┘
```

## 2. Games Catalogue

```text
┌────────────────────────────────────────────────────────────────────┐
│ GGWIRE                 News       Games             Admin portal    │
├────────────────────────────────────────────────────────────────────┤
│ PICK YOUR ARENA                                                     │
│ Explore the games.                                                  │
│ Choose a title to see its latest stories and upcoming matches.      │
│                                                                    │
│ ┌──────────────────┐ ┌──────────────────┐ ┌──────────────────┐     │
│ │ Game artwork     │ │ Game artwork     │ │ Game artwork     │     │
│ │ VALORANT         │ │ COUNTER-STRIKE 2 │ │ LEAGUE OF LEGENDS│     │
│ │ stories · matches│ │ stories · matches│ │ stories · matches│     │
│ └──────────────────┘ └──────────────────┘ └──────────────────┘     │
│ ┌──────────────────┐ ┌──────────────────┐ ┌──────────────────┐     │
│ │ DOTA 2           │ │ FORTNITE         │ │ ROCKET LEAGUE    │     │
│ └──────────────────┘ └──────────────────┘ └──────────────────┘     │
└────────────────────────────────────────────────────────────────────┘
```

## 3. Game Detail / Article

```text
GAME DETAIL                              ARTICLE DETAIL
┌──────────────────────────────┐         ┌─────────────────────────────┐
│ ← All games                  │         │ ← Back to all news          │
│ GAME HUB / VALORANT          │         │ GAME TAG / ORIGINAL TAG     │
│ VALORANT                     │         │ Article headline            │
│ stories · upcoming matches   │         │ author · publication date   │
├──────────────────────────────┤         │                             │
│ Latest Valorant news         │         │       article image         │
│ ┌──────────────┐ ┌──────────┐ │         │                             │
│ │ Story card   │ │ Story    │ │         │ Full article body           │
│ └──────────────┘ └──────────┘ │         └─────────────────────────────┘
│ Upcoming matches             │
│ ┌──────────────────────────┐ │
│ │ Team A VS Team B         │ │
│ └──────────────────────────┘ │
└──────────────────────────────┘
```

## 4. Admin Portal / Dashboard

```text
ADMIN SIGN-IN                          ADMIN DASHBOARD
┌─────────────────────────────┐        ┌──────────────────────────────────┐
│ GGWIRE CONTROL ROOM         │        │ CONTENT STUDIO            Sign out│
│ Admin portal                │        ├───────────────────┬──────────────┤
│                             │        │ CREATE A STORY    │ PUBLISHED    │
│ Email                       │        │ Title             │ Story title  │
│ [_______________________]   │        │ Game              │ Date · game  │
│ Password                    │        │ Summary           │ [Preview] [×]│
│ [_______________________]   │        │ Article body      │              │
│                             │        │ Cover image       │ Story title  │
│ [Sign in securely]          │        │ [Publish story]   │ [Preview] [×]│
│                             │        └───────────────────┴──────────────┘
│ ← Return to GGWire          │        Note: only users with admin role can
└─────────────────────────────┘        access the dashboard and write data.
```

## Navigation Flow

```text
Home ──> Games ──> Game Detail
  │                      │
  ├──> External News     └──> External Stream
  │
  ├──> Original Article <── Admin Dashboard
  │                           ↑
  └──> Admin Sign-in ──────────┘
```
