import { useEffect, useState } from "react";
import { BookOpen, MessageCircleHeart, HandHeart, Headphones } from "lucide-react";
import { SiteHeader, SiteFooter } from "../components/Site";
import { days, kjvLink, memoryVerse, type Day } from "./days";

type Edition = "5-8" | "9-11";
const AMAZON: Record<Edition, string> = {
  "5-8": "https://www.amazon.com/dp/B0HSHJ8765",
  "9-11": "https://www.amazon.com/dp/B0HS651VSC",
};

/* Which day is "today" in the visitor's own time zone: Dec 1-25 -> that day. */
function todayDay(now = new Date()): number | null {
  return now.getMonth() === 11 && now.getDate() <= 25 ? now.getDate() : null;
}

function loadEdition(): Edition {
  try { return localStorage.getItem("pp-advent-edition") === "9-11" ? "9-11" : "5-8"; } catch { return "5-8"; }
}

function ColoringPageLinks({ day }: { day: Day }) {
  const path = `/advent-coloring/ages-3-4/day-${String(day.n).padStart(2, "0")}`;
  const site = "https://paletteandpromise.com";
  const pin = new URL("https://www.pinterest.com/pin/create/button/");
  pin.search = new URLSearchParams({
    url: `${site}/christmas#${day.id}`,
    media: `${site}${path}.png`,
    description: `${day.title} · Free Advent coloring page for ages 3–4 · Palette & Promise`,
  }).toString();

  return (
    <div className="coloring-links">
      <a className="btn" href={`${path}.pdf`} download={`palette-and-promise-day-${day.n}-ages-3-4.pdf`}>
        Download coloring page (ages 3–4)
      </a>
      <a className="btn outline" href={pin.href} target="_blank" rel="noopener noreferrer"
        aria-label={`Save Day ${day.n} coloring page for ages 3–4 to Pinterest`}>
        Save to Pinterest
      </a>
    </div>
  );
}

function DayCard({ d, edition, isToday }: { d: Day; edition: Edition; isToday: boolean }) {
  const label = d.bonus ? `Bonus page ${d.n}` : `Day ${d.n} · December ${d.n}`;
  return (
    <article className={`daycard${isToday ? " today" : ""}`} id={d.id} aria-labelledby={`${d.id}-t`}>
      <header>
        <p className="daylabel">{label}{isToday && <span className="todaychip">Today</span>}</p>
        <h3 id={`${d.id}-t`}>{d.title}</h3>
        <p className="refs">
          <BookOpen aria-hidden="true" size={18} />
          <span>Read it in your Bible: <a href={kjvLink(d.refs)} target="_blank" rel="noopener noreferrer">{d.refs}</a></span>
        </p>
        {d.promise && <p className="promise"><strong>God’s promise:</strong> {d.promise}</p>}
        {d.id === "bonus-6" && <blockquote className="verse">“{memoryVerse}” <cite>Luke 2:11 (KJV)</cite></blockquote>}
      </header>
      <div className="dayrows">
        <div>
          <MessageCircleHeart aria-hidden="true" size={22} />
          <p><strong>Talk about it:</strong> {edition === "5-8" ? d.young : d.older}</p>
        </div>
        <div>
          <HandHeart aria-hidden="true" size={22} />
          <p><strong>Pray together:</strong> {d.pray}</p>
        </div>
      </div>
      {!d.bonus && <ColoringPageLinks day={d} />}
    </article>
  );
}

export default function ChristmasPage() {
  const [edition, setEdition] = useState<Edition>(loadEdition);
  const today = todayDay();

  useEffect(() => {
    document.title = "The Christmas Story: Family Companion | Palette & Promise";
    document.querySelector('meta[name="description"]')?.setAttribute("content",
      "A free day-by-day guide for families using The Christmas Story: An Advent Coloring Book. Bible reading, a question to talk about and a short prayer for each day.");
  }, []);

  /* A link like /christmas#day-7 arrives before the page is drawn, so scroll once it is. */
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    const go = () => document.getElementById(id)?.scrollIntoView({ behavior: "instant" as ScrollBehavior });
    requestAnimationFrame(go);
    document.fonts?.ready.then(go);
  }, []);

  function pick(e: Edition) {
    setEdition(e);
    try { localStorage.setItem("pp-advent-edition", e); } catch { /* storage blocked: keep in memory */ }
  }

  const main = days.filter((d) => !d.bonus);
  const bonus = days.filter((d) => d.bonus);
  const jump = today ? `#day-${today}` : "#day-1";

  return (
    <>
      <SiteHeader />
      <div className="hero page-hero xhero" id="top">
        <div className="wrap">
            <div>
              <p className="eyebrow">Free family companion</p>
              <h1>The Christmas Story, <em>day by day.</em></h1>
              <p className="lede">For families coloring <strong>The Christmas Story: An Advent Coloring Book</strong>. Each day has the Bible reading, a question to talk about, and a short prayer.</p>
              <a className="btn" href={jump}>{today ? `Go to today: Day ${today}` : "Start with Day 1"}</a>
              <p className="fine">{today ? "Started late? Pick any day below and catch up." : "Day 1 is December 1. Started late? Catch up any day."}</p>
            </div>
            <div className="paper xcover">
              <img src="/img/cover-5-8.webp" alt="Cover of The Christmas Story: An Advent Coloring Book" width="640" height="828" />
            </div>
          </div>
      </div>


      <main id="main">
        <section className="xhow" aria-labelledby="use">
          <div className="wrap">
            <h2 id="use">How to use this page</h2>
            <ol className="xsteps">
              <li><strong>Read</strong> the day’s page in the book together, then the Bible passage. Tap the reference to open it.</li>
              <li><strong>Color</strong> the picture while you talk about the question below.</li>
              <li><strong>Pray</strong> the short prayer, or use your own words.</li>
            </ol>
            <div className="edition">
              <p id="ed-label"><strong>Which book do you have?</strong> The questions change to fit.</p>
              <div className="tabs" role="radiogroup" aria-labelledby="ed-label">
                {(["5-8", "9-11"] as Edition[]).map((e) => (
                  <button key={e} type="button" role="radio" aria-checked={edition === e}
                    className="tab" style={{ ["--c" as string]: e === "5-8" ? "var(--band-c)" : "var(--band-d)" }} onClick={() => pick(e)}>Ages {e.replace("-", " to ")}</button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="alt xdays" aria-labelledby="advent">
          <div className="wrap">
            <h2 id="advent">25 days to Christmas</h2>
            <nav className="daynav" aria-label="Jump to a day">
              {main.map((d) => (
                <a key={d.id} href={`#${d.id}`} className={today === d.n ? "cur" : ""} aria-label={`Day ${d.n}: ${d.title}`}
                  aria-current={today === d.n ? "date" : undefined}>{d.n}</a>
              ))}
            </nav>
            <div className="daylist">
              {main.map((d) => <DayCard key={d.id} d={d} edition={edition} isToday={today === d.n} />)}
            </div>
          </div>
        </section>

        <section aria-labelledby="bonus">
          <div className="wrap">
            <h2 id="bonus">Bonus pages</h2>
            <p className="sub">Six extra pages at the back of the book, for the days after Christmas.</p>
            <div className="daylist">
              {bonus.map((d) => <DayCard key={d.id} d={d} edition={edition} isToday={false} />)}
            </div>
          </div>
        </section>

        <section className="waitlist" aria-labelledby="next">
          <div className="wrap two">
            <div>
              <p className="eyebrow">Coming with our monthly books</p>
              <h2 id="next">Listen along in the app.</h2>
              <p className="sub">Starting with our monthly books in 2027, a QR code in each book opens the story read aloud, the Bible verses, and a parent guide like this one. No app to install, no child accounts.</p>
              <p style={{ marginTop: 24 }}><a className="btn" href="/#waitlist">Join the waitlist</a></p>
            </div>
            <ul className="checks xchecks">
              <li><Headphones aria-hidden="true" /><span>The story read aloud, page by page</span></li>
              <li><BookOpen aria-hidden="true" /><span>The verses behind every story</span></li>
              <li><MessageCircleHeart aria-hidden="true" /><span>Questions and prayers for your family</span></li>
            </ul>
          </div>
        </section>

        <section aria-labelledby="buy2">
          <div className="wrap read">
            <h2 id="buy2">Don’t have the book yet?</h2>
            <p className="sub">The Christmas Story: An Advent Coloring Book is on Amazon in two editions.</p>
            <p className="buyrow">
              <a className="btn" href={AMAZON["5-8"]} target="_blank" rel="noopener noreferrer">Ages 5 to 8 on Amazon</a>
              <a className="btn" href={AMAZON["9-11"]} target="_blank" rel="noopener noreferrer">Ages 9 to 11 on Amazon</a>
            </p>
            <p className="note" style={{ marginTop: 24 }}>Bible quotations on this page are from the King James Version (public domain), the same translation used in the book. Bible links open BibleGateway in a new tab. This page doesn’t ask for any information and has no sign-up.</p>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}

