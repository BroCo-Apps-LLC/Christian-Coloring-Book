# Christian Coloring Book

**New to the project? Start with [docs/TEAM_ONBOARDING.md](docs/TEAM_ONBOARDING.md).**

The code for the Christian Coloring Book (app/site), plus a pointer to where the artwork lives.

## Layout
- **app/**: the Palette & Promise website (Vite + React + TypeScript). Vercel deploys it from `main` with root directory `app`. Add Capacitor later only if it ships to iOS/Android.
- **docs/**: product notes, page list and print specs.
- **artwork/**: **not stored in git.** See `artwork/README.md` for the source-art location.

## Why the artwork isn't in git
Artwork (high-res PNG, PSD, AI, PDF) is large and binary. Git keeps every version forever, so the repo would balloon. Keep source art in OneDrive and commit only small, web-ready images the app actually ships, under `app/public/`. If the artwork needs proper version history later, switch on Git LFS for those file types.

## Services (decide before building)
- Hosting: Vercel?
- Accounts / saved pages: Supabase?
- Purchases (printable book, premium pages): Stripe?
- Email list: Brevo?

See the GitHub-Management repo, `playbooks/NEW_PROJECT_CHECKLIST.md`.
