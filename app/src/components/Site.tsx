/* Shared pieces used by every page: announcement bar, sticky header, scallop divider, footer. */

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
            <a href="https://www.facebook.com/profile.php?id=61596903809347">Facebook</a>
            <a href="https://www.instagram.com/paletteandpromise/">Instagram</a>
            <a href="https://www.pinterest.com/CrayonToCrown/">Pinterest</a>
          </p>
          <p>Palette &amp; Promise: from crayons to crowns. A BroCo Apps LLC project.</p>
          <p>Questions? <a href="mailto:info@broco-apps.com">info@broco-apps.com</a></p>
        </div>
      </div>
    </footer>
  );
}
