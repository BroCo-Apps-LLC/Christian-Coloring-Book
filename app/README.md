# Palette & Promise website

Vite + React + TypeScript. Deployed by Vercel from `main` (project root directory: `app`).

```
npm install
npm run dev      # local preview
npm run build    # type-check and build to dist/
```

Copy rules: no prices, translation names or "verified" claims on the public site until Dan approves them.

## Waitlist (Brevo)

The form posts to `api/waitlist.js`, a Vercel function that adds the parent to a Brevo list.
Set these in Vercel (Project, Settings, Environment Variables). Never put them in the repo.

| Variable | Required | What it is |
|---|---|---|
| `BREVO_API_KEY` | yes | Brevo API key (SMTP & API, API Keys) |
| `BREVO_LIST_ID` | yes | Numeric id of the waitlist list |
| `BREVO_DOI_TEMPLATE_ID` | no | Double opt-in email template id. If set, parents must confirm by email |
| `BREVO_DOI_REDIRECT_URL` | no | Page shown after confirming. Defaults to the home page |

In Brevo, create a contact attribute named `AGE_BAND` (text) before going live. Values sent: `2-3`, `4-5`, `6-8`, `9-11`, `12-14` or `other` (charter bands A–E; A and E are in development). The age bands live in `src/ageBands.ts`.
Until the two required variables are set, the form says the waitlist isn't open yet.
