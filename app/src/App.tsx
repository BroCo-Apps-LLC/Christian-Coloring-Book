import { useState, type FormEvent } from "react";
import { BookOpen, ShieldCheck, MessageCircleHeart, Headphones } from "lucide-react";
import { AnnounceBar, SiteHeader, SiteFooter, Scallop } from "./components/Site";
import { WAITLIST_BANDS } from "./ageBands";

const AMAZON = {
  young: "https://www.amazon.com/dp/B0HSHJ8765",
  older: "https://www.amazon.com/dp/B0HS651VSC",
};

type Status = { kind: "idle" } | { kind: "busy" } | { kind: "ok"; text: string } | { kind: "err"; text: string };

function Waitlist() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setStatus({ kind: "busy" });
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: String(f.get("email")).trim().toLowerCase(),
          age_band: f.get("age_band"),
          consent: f.get("consent") === "on",
          company: f.get("company"),
        }),
      });
      const j = await res.json().catch(() => ({}));
      if (res.ok && j.confirm) setStatus({ kind: "ok", text: "Almost there. Check your email and tap the link to confirm." });
      else if (res.ok && j.already) setStatus({ kind: "ok", text: "You're already on the list. Thank you!" });
      else if (res.ok) setStatus({ kind: "ok", text: "You're on the list. We'll email you when the waitlist opens." });
      else if (res.status === 503) setStatus({ kind: "err", text: "The waitlist isn't open yet. Please check back in January 2027." });
      else if (res.status === 400) setStatus({ kind: "err", text: "Please check your email address and the boxes above." });
      else setStatus({ kind: "err", text: "Something went wrong. Please try again in a moment." });
    } catch {
      setStatus({ kind: "err", text: "We couldn't reach the server. Please try again." });
    }
  }

  return (
    <form className="wl-form" onSubmit={onSubmit} aria-describedby="wl-note">
      <div className="hp" aria-hidden="true"><label>Company<input name="company" tabIndex={-1} autoComplete="off" /></label></div>
      <div>
        <label htmlFor="email">Parent or guardian email</label>
        <input id="email" name="email" type="email" required autoComplete="email" />
      </div>
      <div>
        <label htmlFor="age">Your child's age band</label>
        <select id="age" name="age_band" required defaultValue="">
          <option value="" disabled>Choose one</option>
          {WAITLIST_BANDS.map((b) => (
            <option key={b.id} value={b.id}>Ages {b.ages}{b.status === "development" ? " (coming later)" : ""}</option>
          ))}
          <option value="other">Another age</option>
        </select>
      </div>
      <label className="consent" style={{ fontWeight: 600 }}>
        <input type="checkbox" name="consent" required />
        <span>I'm a parent or guardian (18 or older), and I'd like email updates about Palette &amp; Promise. I can unsubscribe at any time.</span>
      </label>
      <button className="btn" type="submit" disabled={status.kind === "busy"}>
        {status.kind === "busy" ? "Sending…" : "Join the waitlist"}
      </button>
      <div aria-live="polite">
        {status.kind === "ok" && <p className="msg ok">{status.text}</p>}
        {status.kind === "err" && <p className="msg err">{status.text}</p>}
      </div>
      <p className="note" id="wl-note">For parents only. We never ask for a child's name or details here.</p>
    </form>
  );
}

export default function App() {
  return (
    <>
      <AnnounceBar />
      <SiteHeader home />

      <main id="main">
        <div className="hero" id="top">
          <div className="wrap">
            <div>
              <h1>Bible stories to read, color, and{" "}
                <span className="scribble">share together
                  <svg viewBox="0 0 300 18" preserveAspectRatio="none" aria-hidden="true"><path d="M3 11 C 40 2, 70 16, 110 8 S 190 3, 230 10 S 280 12, 297 6" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" /></svg>
                </span>
              </h1>
              <p className="lead">Bible-story coloring books for kids that bring Scripture to life, one story and one picture at a time.</p>
              <div className="cta">
                <a className="btn" href="#books">See our books</a>
                <a className="btn alt" href="/christmas">Free Christmas family guide</a>
              </div>
            </div>
            <div className="hero-art">
              <div className="blob" />
              <img className="cover a" src="/img/cover-5-8.webp" alt="The Christmas Story Advent coloring book, Ages 5 to 8" width="640" height="828" />
              <img className="cover b" src="/img/cover-9-11.webp" alt="The Christmas Story Advent coloring book, Ages 9 to 11" width="640" height="828" />
              <div className="sticker" aria-hidden="true">25 days<br />of story<br />&amp; color</div>
            </div>
          </div>
        </div>

        <Scallop color="var(--blue)" />
        <section id="books" className="band-blue" aria-labelledby="books-h">
          <div className="wrap">
            <div className="sec-head">
              <h2 id="books-h">Our books</h2>
              <p>Every book pairs a short, Scripture-based story with a full-page picture to color. Choose the edition that fits your child.</p>
            </div>
            <div className="books">
              <article className="card">
                <div className="advent">
                  <div>
                    <h3>The Christmas Story</h3>
                    <p className="kicker">An Advent Coloring Book</p>
                    <p className="desc">Walk through the true Christmas story from December 1 to 25. Each day has a story page and a picture to color, plus 6 bonus pages. Started late? Catch up any day.</p>
                    <ul className="ticks">
                      <li>25 days of story and color</li>
                      <li>Scripture references on every page</li>
                      <li>Read and color together</li>
                    </ul>
                    <div className="buy">
                      <a className="btn" href={AMAZON.young} target="_blank" rel="noopener noreferrer">Ages 5–8 on Amazon</a>
                      <a className="btn" href={AMAZON.older} target="_blank" rel="noopener noreferrer">Ages 9–11 on Amazon</a>
                    </div>
                    <p className="guide-link"><a href="/christmas">Free day-by-day family guide <span aria-hidden="true">→</span></a></p>
                    <p className="guide-link"><a href="/christmas#printables">Free printable Advent coloring pages for ages 3–4</a></p>
                  </div>
                  <div className="pair">
                    <figure><img src="/img/cover-5-8.webp" alt="Ages 5 to 8 edition cover" width="640" height="828" loading="lazy" />Ages 5–8<br /><span>bold, simple lines</span></figure>
                    <figure><img src="/img/cover-9-11.webp" alt="Ages 9 to 11 edition cover" width="640" height="828" loading="lazy" />Ages 9–11<br /><span>more detail</span></figure>
                  </div>
                </div>
              </article>

              <article className="card soon">
                <span className="ribbon">Coming soon</span>
                <h3>In the Beginning</h3>
                <p className="kicker">A Genesis Coloring Book</p>
                <p className="desc">Explore the creation story from the first day to the garden of Eden, in 15 stories with pictures to color. Ages 5–8 and 9–11.</p>
                <svg viewBox="0 0 400 200" role="img" aria-label="A sunrise over water drawn in crayon colors">
                  <rect width="400" height="200" fill="#fde3a0" />
                  <circle cx="200" cy="140" r="78" fill="#f9bfd0" />
                  <circle cx="200" cy="140" r="54" fill="#fff6d6" />
                  <g stroke="#4f2a1d" strokeWidth="3" strokeLinecap="round" fill="none">
                    <path d="M200 40 V22 M268 62 L281 49 M132 62 L119 49 M300 112 H320 M100 112 H80" />
                  </g>
                  <rect y="140" width="400" height="60" fill="#b9dcf7" />
                  <path d="M0 158 q25 -12 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
                  <path d="M0 182 q25 -12 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0" fill="none" stroke="#d9c8f0" strokeWidth="5" strokeLinecap="round" />
                </svg>
                <a className="btn alt" href="#waitlist">Tell me when it's out</a>
              </article>
            </div>
          </div>
        </section>

        <section id="how" aria-labelledby="how-h">
          <div className="wrap">
            <div className="sec-head">
              <h2 id="how-h">Ten quiet minutes, one story a day</h2>
              <p>No prep needed. The book works on its own, and a free <a href="/christmas">family guide online</a> adds a question and a prayer for each day.</p>
            </div>
            <div className="steps">
              <div className="step"><div className="n">1</div><h3>Read the story</h3><p>Each day opens with a short story and its Scripture reference, written to be read aloud.</p></div>
              <div className="step"><div className="n">2</div><h3>Color the picture</h3><p>A full-page picture follows, so little hands have something to do while big ideas sink in.</p></div>
              <div className="step"><div className="n">3</div><h3>Talk about it</h3><p>Coloring opens the door to questions. Ask what they noticed and what they wonder about.</p></div>
            </div>
          </div>
        </section>

        <Scallop color="var(--lilac)" />
        <section className="band-lilac" aria-labelledby="inside-h">
          <div className="wrap inside">
            <div className="photo">
              <img src="/img/page-joseph.webp" alt="A coloring page from The Christmas Story: Mary and Joseph walking with a donkey and a lamb, as line art" width="734" height="956" loading="lazy" />
              <span className="tag">Mary and Joseph on the road</span>
            </div>
            <div>
              <h2 id="inside-h">A real story, drawn to be loved</h2>
              <p>Our pictures are friendly and clear, with room for every color in the box. Younger children get bolder, simpler lines. Older children get more detail to work on.</p>
              <p>Every story points back to Scripture, so families can open the Bible and read the verses for themselves.</p>
            </div>
          </div>
        </section>

        <section aria-labelledby="monthly-h">
          <div className="wrap monthly">
            <div>
              <span className="ribbon">Coming in 2027</span>
              <h2 id="monthly-h">A new story every month</h2>
              <p className="desc">Our monthly books are on the way: one Bible story or parable each month, matched to your child's age, mailed to your door.</p>
              <a className="btn" href="#waitlist">Join the waitlist</a>
            </div>
            <ul className="features">
              <li><BookOpen aria-hidden="true" /><span><strong>A new book each month,</strong> written and drawn for ages 4–5, 6–8 or 9–11</span></li>
              <li><Headphones aria-hidden="true" /><span><strong>A read-along app:</strong> scan the code in the book to hear the story and the verses</span></li>
              <li><MessageCircleHeart aria-hidden="true" /><span><strong>A parent guide</strong> with questions and a prayer, like our Christmas guide</span></li>
              <li><ShieldCheck aria-hidden="true" /><span><strong>Safe for kids:</strong> no ads, no tracking, and children never type anything in</span></li>
            </ul>
          </div>
        </section>

        <Scallop color="var(--pink)" />
        <section id="waitlist" className="band-pink" aria-labelledby="wl">
          <div className="wrap wl">
            <div className="sec-head">
              <h2 id="wl">Join the waitlist</h2>
              <p>Be the first to hear when new books and the monthly subscription are ready. One email when it's time, and you can unsubscribe anytime.</p>
            </div>
            <Waitlist />
          </div>
        </section>

        <section id="mission" className="mission" aria-labelledby="mission-h">
          <div className="wrap">
            <div className="crayons" aria-hidden="true"><i /><i /><i /></div>
            <h2 id="mission-h">From crayons to crowns</h2>
            <p>We make coloring books that help children know God's Word. It starts at home, one page at a time.</p>
          </div>
        </section>

        <section className="faq" aria-labelledby="faq-h">
          <div className="wrap read">
            <h2 id="faq-h">Questions</h2>
            <details><summary>Where can I buy a book now?</summary><p>Our Advent coloring book, The Christmas Story, is on Amazon in two editions: <a href={AMAZON.young} target="_blank" rel="noopener noreferrer">ages 5 to 8</a> and <a href={AMAZON.older} target="_blank" rel="noopener noreferrer">ages 9 to 11</a>. Monthly books are coming in 2027. Join the waitlist and we'll tell you when they're ready.</p></details>
            <details><summary>Is there a guide for the Advent book?</summary><p>Yes. Our free <a href="/christmas">Christmas Story family guide</a> has the Bible reading, a question to talk about and a short prayer for each of the 25 days and the 6 bonus pages, for both editions. No sign-up needed.</p></details>
            <details><summary>How do I choose my child's edition?</summary><p>Start with your child's age. If they read above or below their age, pick the edition that fits their reading level.</p></details>
            <details><summary>What will the app do?</summary><p>With our monthly books, a QR code in each book will open the story read aloud, the Bible verses behind it, and ideas for talking about it as a family. It runs in your phone's browser, so there's nothing to install.</p></details>
            <details><summary>Do you collect my child's information?</summary><p>No. The waitlist is for parents and asks only for an email address and an age band.</p></details>
            <details><summary>Who makes Palette &amp; Promise?</summary><p>Palette &amp; Promise is a project of BroCo Apps LLC.</p></details>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
