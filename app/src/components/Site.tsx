/* Shared pieces used by every page: announcement bar, sticky header, scallop divider, footer. */

const socialProfiles = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61596903809347",
    icon: "M14 21v-8h2.8l.4-3H14V8c0-.9.3-1.5 1.6-1.5h1.7V3.8a22 22 0 0 0-2.5-.1C12.3 3.7 10.6 5.2 10.6 8v2H8v3h2.6v8H14Z",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/paletteandpromise/",
    icon: "M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3H8Zm4 2.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Zm4.9-3.2a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z",
  },
  {
    name: "Pinterest",
    href: "https://www.pinterest.com/CrayonToCrown/",
    icon: "M12 2a10 10 0 0 0-3.6 19.3c-.1-.8-.2-2 .1-3l1.2-5.1s-.3-.6-.3-1.5c0-1.4.8-2.4 1.8-2.4.9 0 1.3.7 1.3 1.5 0 .9-.6 2.2-.9 3.4-.2 1 .5 1.8 1.5 1.8 1.8 0 3-2.3 3-4.9 0-2-1.4-3.5-3.8-3.5-2.8 0-4.5 2.1-4.5 4.4 0 .8.2 1.3.6 1.8.2.2.2.3.1.6l-.2.8c-.1.2-.3.3-.5.2-1.3-.5-1.9-1.8-1.9-3.3 0-2.5 2.1-5.6 6.6-5.6 3.5 0 5.7 2.5 5.7 5.2 0 3.6-2 6.3-4.9 6.3-1 0-2-.6-2.3-1.2l-.6 2.5a11 11 0 0 1-1.3 2.3A10 10 0 1 0 12 2Z",
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@paletteandpromise",
    icon: "M21.6 7.1a2.8 2.8 0 0 0-2-2C17.9 4.7 12 4.7 12 4.7s-5.9 0-7.6.4a2.8 2.8 0 0 0-2 2A29 29 0 0 0 2 12c0 1.6.1 3.3.4 4.9a2.8 2.8 0 0 0 2 2c1.7.4 7.6.4 7.6.4s5.9 0 7.6-.4a2.8 2.8 0 0 0 2-2c.3-1.6.4-3.3.4-4.9s-.1-3.3-.4-4.9ZM10 15.4V8.6l5.8 3.4-5.8 3.4Z",
  },
];

export function AnnounceBar() {
  return (
    <a className="announce" href="/christmas">
      <span><strong>New:</strong> a free day-by-day family guide for The Christmas Story.</span>
      <span className="announce-go">Open the guide <span aria-hidden="true">→</span></span>
    </a>
  );
}

export function SiteHeader({ home = false }: { home?: boolean }) {
  const h = home ? "" : "/";
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="wrap bar">
          <a className="brand" href={home ? "#top" : "/"} aria-label="Palette & Promise, home">
            <img src="/img/logo-stacked.webp" alt="Palette & Promise: from crayons to crowns" width="330" height="196" />
          </a>
          <nav aria-label="Main">
            <a href={`${h}#books`}>Our books</a>
            <a href={`${h}#how`}>How it works</a>
            <a href="/christmas">Christmas guide</a>
            <a href={`${h}#mission`}>Our mission</a>
            <a className="btn" href={`${h}#books`}>Shop books</a>
          </nav>
          <nav className="header-socials" aria-label="Social media">
            {socialProfiles.map(({ name, href, icon }) => (
              <a key={name} href={href} aria-label={`Palette & Promise on ${name}`} title={name}>
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <path d={icon} fill="currentColor" fillRule="evenodd" />
                </svg>
              </a>
            ))}
          </nav>
        </div>
      </header>
    </>
  );
}

export const Scallop = ({ color }: { color: string }) => (
  <div className="scallop" style={{ ["--c" as string]: color }} aria-hidden="true" />
);

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <img src="/img/logo-stacked.webp" alt="Palette & Promise" width="330" height="196" loading="lazy" />
        <div className="foot-text">
          <p className="foot-links">
            <a href="/#books">Our books</a>
            <a href="/christmas">Christmas family guide</a>
            <a href="/#waitlist">Join the waitlist</a>
          </p>
          <p className="foot-links">
            <span>Follow us on</span>
            {socialProfiles.map(({ name, href }) => <a key={name} href={href}>{name}</a>)}
          </p>
          <p>Palette &amp; Promise: from crayons to crowns. A BroCo Apps LLC project.</p>
          <p>Questions? <a href="mailto:info@broco-apps.com">info@broco-apps.com</a></p>
        </div>
      </div>
    </footer>
  );
}
