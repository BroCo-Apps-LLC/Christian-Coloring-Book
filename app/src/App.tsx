import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { BookOpen, ShieldCheck, MessageCircleHeart } from "lucide-react";

/* Fade-and-rise on scroll. CSS only animates when the visitor allows motion. */
function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) { el.classList.add("in"); return; }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))),
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`rv ${className}`}>{children}</div>;
}

const Scallop = ({ color = "var(--paper)" }: { color?: string }) => (
  <svg className="scallop" style={{ color }} viewBox="0 0 1200 36" preserveAspectRatio="none" aria-hidden="true">
    <path fill="currentColor" d="M0 36V18c25 0 25-18 50-18s25 18 50 18 25-18 50-18 25 18 50 18 25-18 50-18 25 18 50 18 25-18 50-18 25 18 50 18 25-18 50-18 25 18 50 18 25-18 50-18 25 18 50 18 25-18 50-18 25 18 50 18 25-18 50-18 25 18 50 18 25-18 50-18 25 18 50 18 25-18 50-18 25 18 50 18 25-18 50-18 25 18 50 18 25-18 50-18 25 18 50 18 25-18 50-18 25 18 50 18 25-18 50-18 25 18 50 18 25-18 50-18 25 18 50 18 25-18 50-18 25 18 50 18 25-18 50-18 25 18 50 18 25-18 50-18 25 18 50 18 25-18 50-18 25 18 50 18 25-18 50-18 25 18 50 18 25-18 50-18 25 18 50 18V36z" />
  </svg>
);

function ColorReveal() {
  const [pos, setPos] = useState(50);
  return (
    <figure className="reveal" style={{ ["--pos" as string]: `${pos}%` }}>
      <div className="reveal-frame">
        <img src="/img/page-joseph.webp" alt="A coloring page of Joseph and Mary walking with a donkey and a lamb, as line art." width="734" height="956" />
        <img className="color" src="/img/page-joseph-colored.webp" alt="" aria-hidden="true" width="734" height="956" />
        <div className="handle" aria-hidden="true" />
        <input
          type="range" min={0} max={100} value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label="Slide to see the page colored in"
        />
      </div>
      <figcaption>Slide to color it in. A page from our Advent book.</figcaption>
    </figure>
  );
}

const bands = [
  { id: "b", name: "Ages 4–5", color: "var(--band-b)", lead: "Big shapes and simple pictures.", points: ["A short story to read aloud together", "Large, easy-to-color pictures", "Little color challenges you can do side by side"] },
  { id: "c", name: "Ages 6–8", color: "var(--band-c)", lead: "Early readers get a longer story.", points: ["Short sentences a young reader can follow", "More detail in the pictures", "A color challenge on each page"] },
  { id: "d", name: "Ages 9–11", color: "var(--band-d)", lead: "More to look at and more to think about.", points: ["Richer pictures with finer detail", "Questions that go a little deeper", "A story that grows with your child"] },
];

function Bands() {
  const [i, setI] = useState(0);
  const b = bands[i];
  return (
    <>
      <div className="tabs" role="tablist" aria-label="Age bands">
        {bands.map((x, n) => (
          <button
            key={x.id} role="tab" id={`tab-${x.id}`} className="tab" style={{ ["--c" as string]: x.color }}
            aria-selected={i === n} aria-controls="band-panel" tabIndex={i === n ? 0 : -1}
            onClick={() => setI(n)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") setI((i + 1) % bands.length);
              if (e.key === "ArrowLeft") setI((i + bands.length - 1) % bands.length);
            }}
          >{x.name}</button>
        ))}
      </div>
      <div className="panel" id="band-panel" role="tabpanel" aria-labelledby={`tab-${b.id}`} style={{ ["--c" as string]: b.color }}>
        <span className="chip">{b.name}</span>
        <h3>{b.lead}</h3>
        <ul>{b.points.map((p) => <li key={p}>{p}</li>)}</ul>
        <p className="note" style={{ marginTop: 16 }}>Every age band tells the same story each month, so the whole family can talk about it together.</p>
      </div>
    </>
  );
}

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
    <form className="card" onSubmit={onSubmit} aria-describedby="wl-note">
      <div className="hp" aria-hidden="true"><label>Company<input name="company" tabIndex={-1} autoComplete="off" /></label></div>
      <div>
        <label htmlFor="email">Parent or guardian email</label>
        <input id="email" name="email" type="email" required autoComplete="email" />
      </div>
      <div>
        <label htmlFor="age">Your child's age band</label>
        <select id="age" name="age_band" required defaultValue="">
          <option value="" disabled>Choose one</option>
          <option value="4-5">Ages 4–5</option>
          <option value="6-8">Ages 6–8</option>
          <option value="9-11">Ages 9–11</option>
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
      <a className="skip" href="#main">Skip to content</a>

      <div className="top">
        <a className="announce" href="/christmas">
          <span><strong>New:</strong> a free day-by-day family guide for The Christmas Story.</span>
          <span className="announce-go">Open the guide <span aria-hidden="true">→</span></span>
        </a>
        <div className="wrap">
          <nav className="nav" aria-label="Main">
            <a className="logo" href="#top" aria-label="Palette & Promise, home">
              <img src="/img/logo.webp" alt="Palette & Promise: from crayons to crowns" width="682" height="128" />
            </a>
            <a className="btn sun" href="#waitlist">Join the waitlist</a>
          </nav>
          <header className="hero" id="top">
            <div>
              <p className="eyebrow" style={{ color: "var(--sun)" }}>A monthly Bible-story coloring book</p>
              <h1>From crayons <em className="underline">to crowns.</em></h1>
              <p className="lede">A Bible story to color every month, with the verses behind it and an app to share it together.</p>
              <div className="herobtns">
                <a className="btn sun" href="#books">Get the Advent books</a>
                <a className="btn ghost" href="/christmas">Free Christmas family guide</a>
              </div>
              <p className="fine">Our Advent coloring books are on Amazon now. Monthly books are coming soon.</p>
            </div>
            <ColorReveal />
          </header>
        </div>
        <Scallop />
      </div>

      <main id="main">
        <section className="alt" id="books" aria-labelledby="buy">
          <div className="wrap">
            <Reveal>
              <p className="eyebrow" style={{ color: "var(--primary)" }}>Available now on Amazon</p>
              <h2 id="buy">The Christmas Story: An Advent Coloring Book.</h2>
              <p className="sub">One page a day from December 1 to 25, from the angel's visit to Mary to the baby in the manger. Started late? Catch up any day. $11.99 on Amazon.</p>
            </Reveal>
            <div style={{ display: "grid", gap: 24, gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", alignItems: "center", marginTop: 40 }}>
              <Reveal>
                <div className="paper" style={{ maxWidth: 300, margin: "0 auto" }}>
                  <img src="/img/cover-front.webp" alt="Cover of The Christmas Story: An Advent Coloring Book" width="690" height="900" loading="lazy" />
                </div>
              </Reveal>
              {[
                { t: "Ages 5 to 8", p: "Simple scenes and short, easy-to-read story text.", href: "https://www.amazon.com/dp/B0HSHJ8765" },
                { t: "Ages 9 to 11", p: "More detailed scenes and fuller story text.", href: "https://www.amazon.com/dp/B0HS651VSC" },
              ].map((b) => (
                <Reveal key={b.t}>
                  <article style={{ background: "var(--card)", border: "2px solid var(--line)", borderRadius: 20, padding: 28, boxShadow: "var(--shadow)" }}>
                    <h3>{b.t}</h3>
                    <p style={{ margin: "8px 0 20px" }}>{b.p}</p>
                    <a className="btn" href={b.href} target="_blank" rel="noopener noreferrer">Buy on Amazon</a>
                  </article>
                </Reveal>
              ))}
            </div>
            <Reveal>
              <p className="sub" style={{ marginTop: 32 }}>Already have the book? Use our free <a href="/christmas">day-by-day family companion</a>: the Bible reading, a question to talk about, and a short prayer for every day.</p>
            </Reveal>
          </div>
        </section>
        <section aria-labelledby="how">
          <div className="wrap">
            <Reveal>
              <p className="eyebrow" style={{ color: "var(--primary)" }}>How it works</p>
              <h2 id="how">One story. One book. Every month.</h2>
              <p className="sub">Each month's book follows one Bible story or parable. Your child colors. You read and talk together.</p>
            </Reveal>
            <div className="steps">
              {[
                { t: "A new book arrives", p: "A story to read and a picture to color on every page, matched to your child's age." },
                { t: "Scan the QR code", p: "The app reads the story aloud, shows the verses behind it, and gives you ideas for talking about it." },
                { t: "Grow together", p: "Each month goes a little deeper, so the story grows as your child does." },
              ].map((s) => (
                <Reveal key={s.t}>
                  <article className="step">
                    <h3>{s.t}</h3>
                    <p>{s.p}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="alt" aria-labelledby="inside">
          <div className="wrap">
            <Reveal>
              <p className="eyebrow" style={{ color: "var(--primary)" }}>A peek inside</p>
              <h2 id="inside">Pages made to be colored.</h2>
              <p className="sub">Clear lines, big spaces and a color challenge on every page. These pages are from our Advent book, The Christmas Story.</p>
            </Reveal>
            <div className="pages">
              {[
                { src: "/img/page-angel.webp", alt: "Coloring page: an angel visits Mary." },
                { src: "/img/page-dream.webp", alt: "Coloring page: Joseph dreams of the baby Jesus." },
                { src: "/img/page-promise.webp", alt: "Coloring page: Joseph holds a scroll with the promise of Jesus." },
              ].map((p) => (
                <Reveal key={p.src}><div className="paper"><img src={p.src} alt={p.alt} width="730" height="950" loading="lazy" /></div></Reveal>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="ages">
          <div className="wrap">
            <Reveal>
              <p className="eyebrow" style={{ color: "var(--primary)" }}>Made for your child's age</p>
              <h2 id="ages">Three bands to start.</h2>
              <p className="sub">Pick the band that fits your child's age and reading level.</p>
            </Reveal>
            <Bands />
          </div>
        </section>

        <section className="alt" aria-labelledby="parents">
          <div className="wrap two">
            <Reveal>
              <p className="eyebrow" style={{ color: "var(--primary)" }}>For parents</p>
              <h2 id="parents">Share the story, don't just hand it over.</h2>
              <p className="sub">The app gives you simple ways to talk about each story, with questions that fit your child's age.</p>
            </Reveal>
            <Reveal>
              <ul className="checks">
                <li><MessageCircleHeart aria-hidden="true" /><span>Ideas for talking about the story together</span></li>
                <li><BookOpen aria-hidden="true" /><span>The Bible verses behind every story</span></li>
                <li><ShieldCheck aria-hidden="true" /><span>No child accounts and no child personal data</span></li>
              </ul>
            </Reveal>
          </div>
        </section>

        <section className="waitlist" id="waitlist" aria-labelledby="wl">
          <div className="wrap">
            <Reveal>
              <p className="eyebrow" style={{ color: "var(--sun)" }}>Be first to know</p>
              <h2 id="wl">Join the waitlist.</h2>
              <p className="sub">Monthly books are on the way. Leave your email and we'll tell you when it's time.</p>
            </Reveal>
            <Waitlist />
          </div>
        </section>

        <section aria-labelledby="faq">
          <div className="wrap read">
            <h2 id="faq" style={{ marginBottom: 24 }}>Questions</h2>
            <details><summary>Where can I buy a book now?</summary><p>Our Advent coloring book, The Christmas Story, is on Amazon in two editions: <a href="https://www.amazon.com/dp/B0HSHJ8765" target="_blank" rel="noopener noreferrer">ages 5 to 8</a> and <a href="https://www.amazon.com/dp/B0HS651VSC" target="_blank" rel="noopener noreferrer">ages 9 to 11</a>. Monthly books are coming soon. Join the waitlist and we'll tell you when they're ready.</p></details>
            <details><summary>How do I choose my child's band?</summary><p>Start with your child's age. If they read above or below their age, pick the band that fits their reading level.</p></details>
            <details><summary>What does the app do?</summary><p>Scan the QR code in the book to hear the story read aloud, see the verses behind it, and get ideas for talking about it as a family.</p></details>
            <details><summary>Is there a guide for the Advent book?</summary><p>Yes. Our free <a href="/christmas">Christmas Story family companion</a> has the Bible reading, a question to talk about and a short prayer for each of the 25 days and the 6 bonus pages, for both editions. No sign-up needed.</p></details>
            <details><summary>Do you collect my child's information?</summary><p>No. The waitlist is for parents and asks only for an email address and an age band.</p></details>
            <details><summary>Who makes Palette &amp; Promise?</summary><p>Palette &amp; Promise is a project of BroCo Apps LLC.</p></details>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <p><strong>Palette &amp; Promise: from crayons to crowns.</strong></p>
          <p><a href="/subscribe">Plans and pricing</a> · <a href="/christmas">The Christmas Story family guide</a> · <a href="/#waitlist">Join the waitlist</a></p>
          <p>A BroCo Apps LLC project. Questions? <a href="mailto:info@broco-apps.com">info@broco-apps.com</a></p>
        </div>
      </footer>
    </>
  );
}
