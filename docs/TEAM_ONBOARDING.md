# Palette & Promise (Christian Coloring Books): Team Onboarding

This has two parts:

- **Part 1 (5–10 minutes, for each team member):** get access to the files.
- **Part 2:** a prompt to paste into Claude at the start of your work, so Claude reads the right files and helps you plan next steps.

---

## Part 1: Get access to the files

All project files are in two private GitHub repos owned by **BroCo-Apps-LLC**:

| Repo | What's in it | You'll use it for |
|---|---|---|
| **AI-Brain**<br>github.com/BroCo-Apps-LLC/AI-Brain | All planning docs for the project: charter, decision log, story calendar, illustration style guide, app requirements, pricing, brand and legal notes. Also Dan's D41 agents (Desire, Cody, Scout, etc.). | Reading the plan, and adding design and planning docs |
| **Christian-Coloring-Book**<br>github.com/BroCo-Apps-LLC/Christian-Coloring-Book | The code repo for the app. Currently just a skeleton (`app/`, `docs/`, `artwork/` pointer). | Building the app |

**The project folder inside AI-Brain is:**
`My AI Brain/my-work (outputs)/projects/christian-coloring-books/`

**Important:** AI-Brain also contains Dan's D41 Consulting business files (clients, internal plans, finances). Only open, edit or quote files in the `christian-coloring-books` folder unless Dan asks you to.

### Step 1: Check GitHub access
Open both repo links above while signed in to GitHub. If you get a 404, ask Dan to add you under each repo's **Settings → Collaborators and teams**: **Write** access for AI-Brain, and **Maintain** for Christian-Coloring-Book if you're leading the app.

### Step 2: Set up Claude
**For planning and design chats (Claude.ai Project):**
1. In Claude, create a Team Project called **Palette & Promise**, or join the one Dan shares.
2. In the project's knowledge, click **+**, choose **GitHub**, pick **BroCo-Apps-LLC/AI-Brain**, and select only the `christian-coloring-books` folder.
3. Add **BroCo-Apps-LLC/Christian-Coloring-Book** the same way (the whole repo).
4. Spreadsheets (`.xlsx`) and PDFs may not come through the GitHub sync. Open the To-Do Tracker and Unit Economics Model straight from GitHub (or your local copy), and attach them to a chat when you need them.
5. When files change on GitHub, use the project's sync/refresh option so Claude sees the latest version.

**For building and editing files (Claude Code or Cowork):**
```bash
# pick a folder outside OneDrive/Dropbox, e.g. Documents/GitHub
git clone https://github.com/BroCo-Apps-LLC/Christian-Coloring-Book.git
git clone https://github.com/BroCo-Apps-LLC/AI-Brain.git
```
Or use GitHub Desktop: **File → Clone repository**. Then open the folder in Claude Code, or connect it in Cowork.

### Step 3: Ground rules
- **Never commit to `main` directly.** Work on a branch (`design/...`, `feature/...`, `docs/...`) and open a pull request. Dan approves merges.
- **Code goes in the Christian-Coloring-Book repo. Planning and design docs go in the AI-Brain project folder.** Don't copy files between them; link to them instead.
- **Artwork:** no artwork exists yet. Large source art (PSD, AI, high-res PNG, print PDFs) does **not** go in git. Ask Dan to set up a shared OneDrive folder (`BroCo Apps LLC/Christian Coloring Books/Artwork`). Only final, web-ready SVG/PNG files the app actually uses go in the code repo, under `app/public/`.
- **No secrets in git.** Supabase service keys, Stripe secret keys and similar go only in Vercel environment variables or a local `.env` file.
- **Children's privacy (COPPA) applies to everything.** No child personal data, no tracking, no ads, nothing outward-facing in kid mode.
- **Log decisions.** When something is decided, add a row to the charter's Decision Log (Section 10) in the same pull request.

---

## Part 2: Prompt to paste into Claude

Copy everything in the box into a new chat, and fill in the two bracketed lines at the bottom.

```text
You're helping the Palette & Promise team (Christian Coloring Books, owned by BroCo Apps LLC). I'm leading [creative design / app development / both]. Act as my senior partner for this workstream. Read before you advise, cite the file for every fact, and tell me when something is still undecided rather than assuming.

## Where the files are
Two private GitHub repos, both owned by BroCo-Apps-LLC:

1. AI-Brain: planning docs. ONLY use this folder:
   My AI Brain/my-work (outputs)/projects/christian-coloring-books/
   (Everything else in AI-Brain is private D41 Consulting business material. Don't read, quote or change it.)

2. Christian-Coloring-Book: the app code repo (currently a skeleton: app/, docs/, artwork/README.md).

## Read these first, in this order
1. 00 - Project Charter/2026.10.04 - Christian Coloring Books - Project Charter.md
   (the source of truth; read Section 10, the Decision Log, carefully)
2. 00 - Project Charter/2026.10.04 - Christian Coloring Books - Project To-Do Tracker.xlsx (tasks and dates; ask me to attach it if you can't open it)
3. For CREATIVE DESIGN:
   - 02 - Illustration & Book Design/2026.10.04 - Illustration Style Guide v0.1.md
   - 02 - Illustration & Book Design/2026.10.04 - Coloring Page Quality Checklist v0.1.md
   - 02 - Illustration & Book Design/Working Files/check_page.py (automated page checker)
   - 01 - Content & Curriculum/2026.10.04 - 36-Month Story Calendar.md
   - 01 - Content & Curriculum/2026.10.04 - Sample Story - Month 1 Creation - Bands B C D.md
   - 06 - Marketing & Sales/2026.10.04 - Brand Positioning & Name Options.md and 2026.10.05 - Brand Name Options Round 2.md
4. For APP DEVELOPMENT:
   - 03 - App & Audio/2026.10.04 - App Requirements & User Flows.md (requirements, data model, MVP scope, 9-week build plan, dependencies)
   - 03 - App & Audio/2026.10.04 - QR Landing Prototype.html
   - 05 - Finance/2026.10.05 - Digital Edition Pricing Research.md
   - 04 - Subscription Print & Fulfillment/2026.10.04 - Print & Platform Recommendation.md
5. For legal limits on both: the COPPA and NIV licensing entries in the charter's Decision Log. No trademark search has been done for the current name yet.

After reading, give me a short summary:
- what's decided
- what's proposed but waiting on Dan
- what's open
- anything in the files that conflicts with something else

## Key facts to confirm against the files (don't take my word for it)
- Brand: Palette & Promise: from crayons to crowns (chosen by Dan, 2026.11.15). A web search found no one using it for a kids' coloring book, but no attorney trademark search has been done yet. Spanish name: not being worked on now.
- Launch: US and English only. First books ship April 2027, with a founding-member presale around Easter (March 28, 2027). Canada, Mexico and the Spanish edition follow about 3 months later, so all text must be stored separately from code (no rebuild needed to add Spanish).
- Launch age bands: B (4–5), C (6–8), D (9–11). Same Bible story every month across all bands. NIV translation (permission pending).
- Art: AI-generated only, with a human quality check on every page. Final print art must be vector (SVG/PDF) or 1-bit 600 DPI. Every page needs closed fill regions so it also works for tap-to-fill on tablets. Proposed (waiting for the theological board): God the Father is never shown as a human figure, Jesus comes from one locked character sheet, no halos.
- App:
  - A mobile web app (PWA) opened by a QR code printed in each book. Kid mode and parent mode are separate, with no child personal data.
  - A digital edition was decided 2026.10.05: kids color the book on a tablet (Apple Pencil / S Pen pressure, autosave, undo). It launches first as a pilot, before print. Pricing approved: $7.99/mo or $79.99/yr.
- Stack: Supabase (database, auth, storage) and Vercel (hosting). The app requirements doc proposes Next.js. Dan's other apps use Vite + React. Treat the framework as an open decision and recommend one with reasons.
- Money rule: every feature and cost decision must keep EBITDA in the 18–22% range (see the Unit Economics Model).

## Decisions still waiting on Dan (check the files; some may have been made since)
Creative:
- Approve the house art style (warm storybook cartoon, from the 3 Creation samples)
- God the Father / Jesus / no-halos depiction rules (needs the board too)
- Main image generator: Canva vs Adobe Firefly (depends on commercial print rights from Legal)
- Logo: the earlier logo concepts no longer apply. A new logo is still to be designed for the current name

App:
- Approve P2–P5 in the app requirements: the book is the key (no login to play), an account unlocks extras, one QR per edition, free audio for non-subscribers
- Buy a short permanent domain for QR codes before anything prints
- Narrator: one voice for all bands, or a younger voice for Band B
- Keep secret word and badges in the MVP or not
- Archive access after cancelling
- Subscription platform choice (its webhook drives app access)

## How to help me
1. Start with the summary above. Then propose my next 2 weeks of work as a short, ordered checklist: what I can do now, what's blocked and on whom, and which of Dan's decisions to request first.
2. For creative design, help me:
   - lock the style guide to v1.0
   - build a character sheet system (Jesus, recurring figures)
   - make page templates per band (book interior, cover with QR placement)
   - define the vector tracing and closed-region workflow (print + tablet)
   - prepare avatar and badge art for the app
   - plan the Month 1–3 page production pipeline (9 books)
   Run every page against the Quality Checklist and check_page.py.
3. For app development, help me:
   - recommend and scaffold the stack in the Christian-Coloring-Book repo (app/)
   - turn the draft data model into Supabase migrations (supabase/migrations/)
   - build the QR landing → kid mode → parent mode flow from the prototype
   - plan the tablet coloring canvas (Pointer Events pressure, palm rejection, autosave, block iPad Scribble)
   - follow the 9-week MVP plan (Dec 2026 – Feb 2027)
   Keep all user-facing text in translation files from day one.
4. Work in branches and give me pull-request-ready changes. Never suggest pushing to main.
5. When we make or propose a decision, draft the Decision Log row for the charter (date | decision | made in | notes) so I can add it in my PR.
6. Flag anything that touches child privacy, scripture accuracy, licensing (NIV, AI art, fonts), or cost, and say who must approve it (Dan, Legal, the theological board, or Finance).
7. If a file I named is missing or you can't open it, say so. Don't guess its contents.

## About me
My role: [your name, and what you're leading]
My first goal today: [e.g., "approve-ready style guide v1.0" or "pick the stack and scaffold the app"]
```

---

*Prepared 2026.10.14 from Project Charter v0.11, App Requirements & User Flows (2026.10.04), and Illustration Style Guide v0.1. If the charter has moved past v0.11, trust the charter.*
