import { useEffect, useState } from "react";
import { BookOpen, Headphones, MessageCircleHeart, Truck, CalendarHeart, ShieldCheck, Gift, Church, Tablet, Check } from "lucide-react";

/* DRAFT. Prices are Finance's proposals (Unit Economics Model v3/v5, Oct 2026) and are
   NOT approved by Dan yet. Change them here only. The store isn't open, so every
   "choose" button goes to the waitlist until checkout is built. */
const PRICE = {
  monthly: "$25.99",
  six: "$143.94",
  sixPer: "$23.99",
  annual: "$279",
  annualPer: "$23.25",
  sibling: "$14.49",
  founding: "$275",
  foundingPer: "$22.92",
  digitalMonth: "$7.99",
  digitalYear: "$79.99",
  gift3: "$89.99",
  gift6: "$161.94",
  gift12: "$299",
  sponsorFrom: "$9.95",
};
const SIGNUP = "/#waitlist";

type Kind = "print" | "digital";

function Plan({ name, price, per, note, points, featured, cta }: {
  name: string; price: string; per: string; note?: string; points: string[]; featured?: boolean; cta: string;
}) {
  return (
    <article className={`plan${featured ? " featured" : ""}`}>
      {featured && <span className="ribbon">Best value</span>}
      <h3>{name}</h3>
      <p className="price"><strong>{price}</strong> <span>{per}</span></p>
      {note && <p className="pnote">{note}</p>}
      <ul>{points.map((p) => <li key={p}><Check aria-hidden="true" size={18} /><span>{p}</span></li>)}</ul>
      <a className={`btn${featured ? "" : " outline"}`} href={SIGNUP}>{cta}</a>
    </article>
  );
}

export default function SubscribePage() {
  const [kind, setKind] = useState<Kind>("print");

  useEffect(() => {
    document.title = "Plans and pricing | Palette & Promise";
    document.querySelector('meta[name="description"]')?.setAttribute("content",
      "A Bible-story coloring book every month, matched to your child's age, with a read-along app and a parent guide. Plans for families, gifts and churches.");
  }, []);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <div className="top">
        <div className="wrap">
          <nav className="nav" aria-label="Main">
            <a className="logo" href="/" aria-label="Palette & Promise, home">
              <img src="/img/logo.webp" alt="Palette & Promise: from crayons to crowns" width="682" height="128" />
            </a>
            <a className="btn sun" href={SIGNUP}>Join the waitlist</a>
          </nav>
          <header className="hero shero">
            <div>
              <p className="eyebrow" style={{ color: "var(--sun)" }}>The monthly subscription</p>
              <h1>A Bible story to color, <em>every month.</em></h1>
              <p className="lede">Each month your child gets a new coloring book with one Bible story, written and drawn for their age. Scan the code inside to hear it read aloud and get ideas for talking about it together.</p>
              <div className="herobtns">
                <a className="btn sun" href="#plans">See the plans</a>
                <a className="btn ghost" href="#how">How it works</a>
              </div>
              <p className="fine">First books ship in spring 2027. US addresses only for now. Join the waitlist and we'll tell you when the store opens.</p>
            </div>
            <div className="paper xcover">
              <img src="/img/page-joseph-colored.webp" alt="A finished coloring page of Joseph and Mary walking with a donkey" width="734" height="956" />
            </div>
          </header>
        </div>
        <svg className="scallop" viewBox="0 0 1200 36" preserveAspectRatio="none" aria-hidden="true">
          <path fill="currentColor" d="M0 36V18c25 0 25-18 50-18s25 18 50 18 25-18 50-18 25 18 50 18 25-18 50-18 25 18 50 18 25-18 50-18 25 18 50 18 25-18 50-18 25 18 50 18 25-18 50-18 25 18 50 18 25-18 50-18 25 18 50 18 25-18 50-18 25 18 50 18 25-18 50-18 25 18 50 18 25-18 50-18 25 18 50 18 25-18 50-18 25 18 50 18 25-18 50-18 25 18 50 18 25-18 50-18 25 18 50 18 25-18 50-18 25 18 50 18 25-18 50-18 25 18 50 18 25-18 50-18 25 18 50 18 25-18 50-18 25 18 50 18 25-18 50-18 25 18 50 18 25-18 50-18 25 18 50 18V36z" />
        </svg>
      </div>

      <main id="main">
        <section aria-labelledby="inbox">
          <div className="wrap">
            <p className="eyebrow" style={{ color: "var(--primary)" }}>In every box</p>
            <h2 id="inbox">One story, one book, every month.</h2>
            <div className="feats">
              {[
                { i: <BookOpen aria-hidden="true" />, t: "A new coloring book", p: "One Bible story or parable, with story text and a picture to color on every page, plus puzzles that fit your child's age." },
                { i: <Headphones aria-hidden="true" />, t: "The read-along app", p: "Scan the code in the book to hear the story read aloud, page by page, with the Bible verses behind it." },
                { i: <MessageCircleHeart aria-hidden="true" />, t: "A parent guide", p: "Questions for dinner, a short prayer and verses to read next, so you can share the story, not just hand it over." },
                { i: <Truck aria-hidden="true" />, t: "Delivered to your door", p: "Mailed before the new month starts. Shipping is included in every US plan." },
              ].map((f) => (
                <article key={f.t} className="feat">{f.i}<h3>{f.t}</h3><p>{f.p}</p></article>
              ))}
            </div>
          </div>
        </section>

        <section className="alt" id="plans" aria-labelledby="plansh">
          <div className="wrap">
            <p className="eyebrow" style={{ color: "var(--primary)" }}>Plans</p>
            <h2 id="plansh">Choose a plan for your family.</h2>
            <p className="sub">Prices are per child and include US shipping. Every age band costs the same.</p>
            <div className="tabs" role="radiogroup" aria-label="Plan type">
              {([["print", "Printed book + app"], ["digital", "Digital only"]] as [Kind, string][]).map(([k, label]) => (
                <button key={k} type="button" role="radio" aria-checked={kind === k} className="tab"
                  style={{ ["--c" as string]: "var(--navy)" }} onClick={() => setKind(k)}>{label}</button>
              ))}
            </div>

            {kind === "print" ? (
              <>
                <div className="plans">
                  <Plan name="Monthly" price={PRICE.monthly} per="per month"
                    points={["A new book every month", "Read-along app and parent guides", "Skip or pause a month", "Cancel anytime online"]}
                    cta="Join the waitlist" />
                  <Plan name="12 months" price={PRICE.annual} per="per year" featured
                    note={`Works out to ${PRICE.annualPer} a book`}
                    points={["12 books, one each month", "Read-along app and parent guides", "Full archive of past stories", "Renews yearly; cancel anytime"]}
                    cta="Join the waitlist" />
                  <Plan name="6 months" price={PRICE.six} per="every 6 months"
                    note={`Works out to ${PRICE.sixPer} a book`}
                    points={["6 books, one each month", "Read-along app and parent guides", "Renews every 6 months; cancel anytime"]}
                    cta="Join the waitlist" />
                </div>
                <div className="addons">
                  <article className="addon">
                    <h3>Brothers and sisters</h3>
                    <p>Add each extra child for <strong>{PRICE.sibling} a month</strong>. Their book matches their own age band and ships in the same parcel, so the whole family hears the same story at dinner.</p>
                  </article>
                  <article className="addon founding">
                    <h3>Founding families</h3>
                    <p>Join before launch and get 12 months for <strong>{PRICE.founding}</strong> ({PRICE.foundingPer} a book). Your price stays the same for as long as you stay subscribed. Limited to the first 500 families.</p>
                  </article>
                </div>
              </>
            ) : (
              <div className="plans two-up">
                <Plan name="Digital monthly" price={PRICE.digitalMonth} per="per month, per family"
                  points={["Color each month's book on a tablet", "Works with Apple Pencil and S Pen", "Read-along audio and parent guides", "Up to 4 children"]}
                  cta="Join the waitlist" />
                <Plan name="Digital yearly" price={PRICE.digitalYear} per="per year, per family" featured
                  note="About two months free"
                  points={["Everything in digital monthly", "Full archive of past stories", "Up to 4 children", "Renews yearly; cancel anytime"]}
                  cta="Join the waitlist" />
              </div>
            )}
            <p className="note" style={{ marginTop: 20 }}>
              {kind === "print" ? "Printed plans include digital access for every child in the household at no extra cost." : "Digital plans don't include printed books. Digital access is included free with every printed plan."}
            </p>
          </div>
        </section>

        <section aria-labelledby="ages">
          <div className="wrap">
            <p className="eyebrow" style={{ color: "var(--primary)" }}>Matched to your child</p>
            <h2 id="ages">Three age bands to start.</h2>
            <p className="sub">We pick the band from your child's birth month and year. You can move them up or down if their reading level fits a different band.</p>
            <div className="bandrow">
              {[
                { n: "Ages 4–5", c: "var(--band-b)", p: "Big shapes, a short story to read aloud together, and little color challenges." },
                { n: "Ages 6–8", c: "var(--band-c)", p: "Short sentences an early reader can follow, more detail, and a memory verse." },
                { n: "Ages 9–11", c: "var(--band-d)", p: "Richer pictures, the full story with verses, and puzzles that go deeper." },
              ].map((b) => (
                <article key={b.n} className="bandcard" style={{ ["--c" as string]: b.c }}>
                  <span className="chip">{b.n}</span><p>{b.p}</p>
                </article>
              ))}
            </div>
            <p className="note" style={{ marginTop: 16 }}>When your child has a birthday that moves them to the next band, we'll ask you before switching their book.</p>
          </div>
        </section>

        <section className="alt" id="how" aria-labelledby="howh">
          <div className="wrap">
            <p className="eyebrow" style={{ color: "var(--primary)" }}>How it works</p>
            <h2 id="howh">Set up once. A new story arrives every month.</h2>
            <ol className="steps">
              <li className="step"><h3>Create your family account</h3><p>A parent signs up with an email address and password, and adds the birth month and year of each child. That's all we ask about your children.</p></li>
              <li className="step"><h3>Choose a plan</h3><p>Pick a plan for each child. Billing is the same day each month, and you can skip, pause or cancel online.</p></li>
              <li className="step"><h3>Color, listen, talk</h3><p>The book arrives before the new month. Your child colors, scans the code to hear the story, and you use the parent guide together.</p></li>
            </ol>
          </div>
        </section>

        <section aria-labelledby="more">
          <div className="wrap">
            <h2 id="more">Gifts and churches</h2>
            <div className="addons" style={{ marginTop: 28 }}>
              <article className="addon">
                <Gift aria-hidden="true" />
                <h3>Give it as a gift</h3>
                <p>Perfect for grandparents, birthdays, baptisms and Christmas. <strong>3 months {PRICE.gift3}</strong> · <strong>6 months {PRICE.gift6}</strong> · <strong>12 months {PRICE.gift12}</strong>. Gifts don't renew automatically.</p>
              </article>
              <article className="addon">
                <Church aria-hidden="true" />
                <h3>Sponsor books for a church or school</h3>
                <p>Buy books for 10, 25, 50 or 100 children in a children's ministry, Christian school or Sunday school, from <strong>{PRICE.sponsorFrom} per child</strong> a month when shipped together. Leaders get a group mode to play the story for the room. Sponsorships are not tax-deductible donations, because Palette &amp; Promise is run by a for-profit company.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="alt" aria-labelledby="promises">
          <div className="wrap two">
            <div>
              <p className="eyebrow" style={{ color: "var(--primary)" }}>Our promises to parents</p>
              <h2 id="promises">Honest, simple and safe.</h2>
            </div>
            <ul className="checks">
              <li><CalendarHeart aria-hidden="true" /><span>Cancel online in one step, anytime. We email you before a yearly plan renews.</span></li>
              <li><ShieldCheck aria-hidden="true" /><span>No ads, no tracking and no chat in the kids' part of the app. Children never type anything in.</span></li>
              <li><BookOpen aria-hidden="true" /><span>Every story is checked against the Bible text before it prints.</span></li>
              <li><Tablet aria-hidden="true" /><span>The app runs in the phone's browser. Nothing to install.</span></li>
            </ul>
          </div>
        </section>

        <section aria-labelledby="sfaq">
          <div className="wrap read">
            <h2 id="sfaq" style={{ marginBottom: 24 }}>Questions</h2>
            <details><summary>When does my first book arrive?</summary><p>First books ship in spring 2027. After that, each month's book is mailed so it arrives before the new month begins.</p></details>
            <details><summary>How does billing work?</summary><p>Monthly plans are charged once a month on the same date. 6- and 12-month plans are charged up front and renew at the end of the term unless you cancel. We send a reminder before a 6- or 12-month plan renews.</p></details>
            <details><summary>Can I skip a month or cancel?</summary><p>Yes. Skip, pause or cancel from your account in one step. Books already shipped are yours to keep, and their stories stay in your account.</p></details>
            <details><summary>What information do you collect about my children?</summary><p>Only the birth month and year of each child, entered by you, so we can send the right book. We don't ask for children's names, photos or anything else, and children never sign in or type anything. You can delete your family's information at any time.</p></details>
            <details><summary>Do you ship outside the US?</summary><p>Not yet. Canada, Mexico and a Spanish edition are planned after launch. Tell us your country on the waitlist so we know where families are waiting.</p></details>
            <details><summary>Which Bible translation do you use?</summary><p>We'll confirm the translation before the first books print.</p></details>
            <details><summary>Can I buy a single book instead?</summary><p>Yes. Our Advent book, <a href="/christmas">The Christmas Story</a>, is on Amazon now, and single-story books will follow.</p></details>
          </div>
        </section>

        <section className="waitlist" aria-labelledby="ready">
          <div className="wrap">
            <p className="eyebrow" style={{ color: "var(--sun)" }}>The store opens soon</p>
            <h2 id="ready">Be first in line.</h2>
            <p className="sub">Join the waitlist for founding-family pricing and an email the day the store opens.</p>
            <p style={{ marginTop: 24 }}><a className="btn sun" href={SIGNUP}>Join the waitlist</a></p>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <p><strong>Palette &amp; Promise: from crayons to crowns.</strong></p>
          <p><a href="/">Home</a> · <a href="/christmas">The Christmas Story family guide</a> · <a href={SIGNUP}>Join the waitlist</a></p>
          <p>A BroCo Apps LLC project. Questions? <a href="mailto:info@broco-apps.com">info@broco-apps.com</a></p>
        </div>
      </footer>
    </>
  );
}
