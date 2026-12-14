# GGWire 2.0 — Demonstration and verification checklist

## Public experience
- [ ] Home page loads the game catalogue and news snapshot.
- [ ] Search filters stories by title and description.
- [ ] Game tabs filter stories and matches.
- [ ] Game catalogue opens the correct game detail page.
- [ ] Game detail shows only that game's news and future matches.
- [ ] External story and stream links open safely in a new tab.
- [ ] Original GGWire story opens from the news feed.

## Administrator workflow
- [ ] Unauthenticated user is redirected away from `/admin/dashboard`.
- [ ] Authenticated non-admin user is denied dashboard access.
- [ ] Admin user can sign in and sign out.
- [ ] Invalid title, game, summary, article body, and image file are rejected with clear messages.
- [ ] Valid post is saved and appears in the public feed.
- [ ] Uploaded image is visible on the article page.
- [ ] Admin can preview and delete an original story.
- [ ] Direct unauthorized insert/delete requests are rejected by Supabase RLS.

## Quality checks
- [ ] `npm test` passes.
- [ ] `npm run build` succeeds.
- [ ] Responsive layout checked at 1440px, 768px, and 375px widths.
- [ ] Keyboard users can reach every control and see focus indicators.
- [ ] Images have meaningful alternatives when they convey content; decorative images use empty alt text.
- [ ] GitHub Pages deployment workflow succeeds and the deployed URL loads.
- [ ] Data refresh workflow succeeds using GitHub Actions secrets.
