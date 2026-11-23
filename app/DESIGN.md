# Palette & Promise: design system

Direction: **warm storybook, matched to the book covers**. A deep navy band like the Advent cover, cream "paper" sections, crayon colors, rounded shapes. Calm and trustworthy for parents, playful for kids. Not a template look: no purple gradients, no glass effects, no emoji icons, no gradient text.

Basis: the project brief and general web-design rules. It is **not** based on real example sites (the UXKIN library wasn't connected).

## Color (light only; no dark mode)

| Token | Value | Role |
|---|---|---|
| `--paper` | #FFF8EC | page background |
| `--paper-deep` | #F7EAD3 | alternate section background |
| `--card` | #FFFFFF | cards, form fields |
| `--line` | #E6D6BC | borders, dividers |
| `--navy` | #162E6B | hero and footer background (as on the book cover) |
| `--ink` | #162E6B | body text and headings on paper (about 11:1) |
| `--ink-soft` | #5C5670 | secondary text (about 6:1 on paper) |
| `--primary` | #C8441F | buttons (white text, about 4.9:1) |
| `--primary-hover` | #A93615 | button hover |
| `--link` | #1F6B7A | links on paper (about 5:1) |
| `--sun` | #FFC93C | highlights, and button fill on navy (navy text on it) |
| `--band-b` | #C8441F | Band B (ages 4–5) chip |
| `--band-c` | #1F6B7A | Band C (ages 6–8) chip |
| `--band-d` | #6B3FA0 | Band D (ages 9–11) chip |
| `--ok` / `--error` | #2F7D4F / #B3261E | form states |

Rule: color is never the only signal. Band chips always carry the age text.

## Typography

Self-hosted through npm (`@fontsource/poppins`, `@fontsource-variable/nunito`). No Google Fonts requests, so no third-party tracking on a children's site.

- Display: **Poppins** (600, 700). Headings only. Matches the lettering on the book covers.
- Body: **Nunito** (variable, rounded sans). Weights 400, 600, 800.
- Scale (rem): 0.875, 1, 1.125, 1.375, 1.75, 2.25, 3.25. Headings fluid with `clamp()`.
- Body 1rem or larger. Line height 1.6 body, 1.15 headings. Text lines capped near 65ch.

## Spacing, shape, depth

- Spacing scale (px): 4, 8, 12, 16, 24, 32, 48, 72, 112. Section padding 72 mobile, 112 desktop.
- Content width 1080px. Reading width 680px.
- Radius: 12 (inputs), 20 (cards), 999 (buttons, chips). Wavy or scalloped section dividers (SVG) in place of straight lines.
- Shadow: one soft shadow `0 6px 0 rgba(43,37,64,.08)` (flat, paper-cut feel). No blur glows.

## Components

- **Button primary:** `--primary` fill, white text, pill, 48px minimum height. Hover darkens. Focus: 3px `--ink` outline, 3px offset. Disabled: 50% opacity, no hover.
- **Button quiet:** transparent with `--ink` underline.
- **Cards:** white, 20px radius, `--line` border, one soft shadow. Cards differ by purpose (story card, band card, step), not three identical blocks.
- **Inputs:** white, 12px radius, 2px `--line` border, visible label above the field, focus ring as buttons.
- **Nav:** wordmark left, one "Join the waitlist" button right. Sticky only on desktop.
- **Footer:** name, "A BroCo Apps LLC project", contact email, privacy and terms links once they exist.

## Motion

- Gentle: fade and rise on scroll, crayon-stroke underline drawn once, floating decorative shapes.
- Everything is wrapped in `prefers-reduced-motion: reduce` and turns off completely there. No autoplay sound. Nothing flashes.

## Imagery

- Only art we own: Palette & Promise coloring pages and original shapes. No stock photos of children. No real children's names or faces.
- Page art shown as outline line art on white "paper" cards, with one page shown half-colored for the "from crayons" feel.
- Icons: simple line icons from one set (`lucide-react`), 24px, `--ink` stroke.

## Content rules (this site)

- No prices until Dan approves them.
- No Bible translation names until permissions are confirmed.
- No testimonials, ratings, subscriber counts or "verified" claims.
- No collection of children's personal data. The waitlist form is for parents only.
- Waitlist opens January 2027. First books ship spring 2027.
