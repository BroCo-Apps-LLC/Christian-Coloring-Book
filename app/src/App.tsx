const bands = [
  { name: "Band B", ages: "Ages 4–5", note: "Big, simple pictures and a short story read aloud together." },
  { name: "Band C", ages: "Ages 6–8", note: "Early readers: a longer story, verses and a small puzzle." },
  { name: "Band D", ages: "Ages 9–11", note: "Deeper questions, richer pictures and more to think about." },
];

const steps = [
  { title: "A new story every month", text: "Each month's book follows one Bible story or parable, with pictures to color on every page." },
  { title: "Scan the QR code", text: "The app plays the story aloud with its verses, and gives parents ideas for talking about it together." },
  { title: "Grow with your child", text: "Books match your child's age and reading level, and go deeper as they grow." },
];

export default function App() {
  return (
    <>
      <header className="hero">
        <p className="eyebrow">Palette &amp; Promise</p>
        <h1>From crayons to crowns</h1>
        <p className="lede">
          A monthly Bible-story coloring book, mailed to your home. Every book has a story, the verses behind it,
          and pictures made for your child's age.
        </p>
        <a className="button" href="#waitlist">Join the waitlist</a>
      </header>

      <main>
        <section>
          <h2>How it works</h2>
          <div className="grid">
            {steps.map((s) => (
              <article key={s.title} className="card">
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section>
          <h2>Made for your child's age</h2>
          <p className="muted">We launch with three age bands. Every band tells the same story each month.</p>
          <div className="grid">
            {bands.map((b) => (
              <article key={b.name} className="card">
                <p className="eyebrow">{b.ages}</p>
                <h3>{b.name}</h3>
                <p>{b.note}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="waitlist" className="waitlist">
          <h2>Join the waitlist</h2>
          <p>
            The waitlist opens in January 2027 and the first books ship in spring 2027. Pricing will be shared
            when founding-member sign-up opens.
          </p>
        </section>
      </main>

      <footer>
        <p>Palette &amp; Promise: from crayons to crowns. A BroCo Apps LLC project.</p>
      </footer>
    </>
  );
}
