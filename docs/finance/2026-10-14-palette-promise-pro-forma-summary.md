# Palette & Promise Pro Forma & Project Summary (team briefing)

> **Brand name updated 2026.11.16.** The project is now **Palette & Promise: from crayons to crowns** (chosen 2026.11.15). Only the name changed since this summary was built on 2026.10.14. The numbers, assumptions and prices below are unchanged. The interactive page linked below was not regenerated and may still show an older name.

**Date:** 2026.10.14 · **Interactive page:** https://claude.ai/artifact/QPnAJPDEtfqZM9Rs3XAfre (a standalone copy is in `2026-10-14-palette-promise-pro-forma-summary.html`)
**Built from:** Charter v0.11, Unit Economics Model v5, WS1–WS7 files. Prices are the v3 proposal (not yet approved, T01).

## Product
Monthly Bible-story coloring book for each child, **personalized with the child's name on the cover and a "This book belongs to…" page** (no added cost on Lulu print-on-demand; bulk-printed bands use a name sticker or blank name line). A QR code opens the web app for narration, verses, lessons and parent tips. Seven age bands (2–21); launch bands B, C, D (ages 4–11), US and English, first ship April 2027.

## Choices Dan made for this summary
- 3-year monthly pro forma, Apr 2027 – Mar 2030 (fiscal years Apr–Mar), Conservative / Base / Upside ramps
- v3 pricing + price ladder ($25.99 → $23.99 @1,500 → $21.99 @2,000 → $20.99 @3,000 → $19.99 @5,000)
- Streams: print subscriptions, digital edition, sponsor packs, Amazon KDP (from Jul 2027). Expansion (CA/MX/Spanish) excluded
- Funding framed as founder capital + founding-member presale

## Results
| | Conservative | Base | Upside |
|---|---|---|---|
| FY1 revenue / EBITDA | $220k / −1.0% | $359k / 9.3% | $523k / 14.1% |
| FY3 revenue / EBITDA | $668k / 18.6% | $1.21M / 21.4% | $1.99M / 22.0% |
| Boxes Mar 2030 | 2,565 | 5,240 | 9,502 |
| First profitable month | Oct 2027 | Jul 2027 | May 2027 |
| Peak founder capital | $45.7k | $21.4k | $21.4k |

## New assumptions (not in Model v5 — test against waitlist/presale)
Founding families 200/300/450; new boxes at launch 70/110/160 per month growing 3.5/4/4.5% with seasonality; blended churn 7/5.5/4.5%; CAC $55/45/35; founding renewal 60/70/80%; digital-only adds 0.35/0.5/0.6 per new print family (7.5% churn, $35 CAC); sponsored children by Mar 2030 750/1,500/2,500 at $13.95 avg; KDP $3.15 royalty/unit. Pre-launch one-time spend $33.0k midpoint. From month 7, EBITDA above 22% is shown as a "range give-back" (price cuts or value-adds, pricing rule 2). Not modeled: paid hire, income tax, prepaid-plan cash timing.

Model script: `pro_forma_model.py` (Python 3; writes `out.json`).
