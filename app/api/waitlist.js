// Vercel serverless function: adds a parent's email to the Brevo waitlist.
// Keys live in Vercel environment variables and never reach the browser.
//   BREVO_API_KEY            (required)  Brevo API key
//   BREVO_LIST_ID            (required)  numeric id of the waitlist list
//   BREVO_DOI_TEMPLATE_ID    (optional)  if set, sends a double opt-in confirmation email
//   BREVO_DOI_REDIRECT_URL   (optional)  page shown after the parent confirms
// Must match WAITLIST_BANDS in src/ageBands.ts (charter bands A–E) plus "other".
const BANDS = new Set(["2-3", "4-5", "6-8", "9-11", "12-14", "other"]);
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "method" });
  }
  const key = process.env.BREVO_API_KEY;
  const listId = Number(process.env.BREVO_LIST_ID);
  if (!key || !listId) return res.status(503).json({ error: "not_open" });

  const body = typeof req.body === "string" ? safeParse(req.body) : req.body || {};
  if (body.company) return res.status(200).json({ ok: true }); // honeypot: pretend success
  const email = String(body.email || "").trim().toLowerCase();
  const band = String(body.age_band || "");
  if (!EMAIL.test(email) || email.length > 254 || !BANDS.has(band) || body.consent !== true) {
    return res.status(400).json({ error: "invalid" });
  }

  const templateId = Number(process.env.BREVO_DOI_TEMPLATE_ID);
  const headers = { "api-key": key, "content-type": "application/json", accept: "application/json" };
  const attributes = { AGE_BAND: band };
  const doi = Boolean(templateId);
  const url = doi
    ? "https://api.brevo.com/v3/contacts/doubleOptinConfirmation"
    : "https://api.brevo.com/v3/contacts";
  const payload = doi
    ? {
        email,
        attributes,
        includeListIds: [listId],
        templateId,
        redirectionUrl: process.env.BREVO_DOI_REDIRECT_URL || "https://paletteandpromise.com/",
      }
    : { email, attributes, listIds: [listId], updateEnabled: true };

  try {
    const r = await fetch(url, { method: "POST", headers, body: JSON.stringify(payload) });
    if (r.ok || r.status === 204) return res.status(200).json({ ok: true, confirm: doi });
    const j = await r.json().catch(() => ({}));
    if (j && j.code === "duplicate_parameter") return res.status(200).json({ ok: true, already: true });
    console.error("brevo_error", r.status, j && j.code);
    return res.status(502).json({ error: "upstream" });
  } catch {
    return res.status(502).json({ error: "upstream" });
  }
}

function safeParse(s) {
  try { return JSON.parse(s); } catch { return {}; }
}
