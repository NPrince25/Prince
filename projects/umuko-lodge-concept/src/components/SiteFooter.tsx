import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="footer">
      <Link className="brand footer-brand" href="/" aria-label="Umuko Lodge concept home">
        <span className="brand-mark">U.</span>
        <span>UMUKO <i>LODGE</i></span>
      </Link>
      <p>A quieter kind of escape.</p>
      <nav className="footer-quick-links" aria-label="Information">
        <Link href="/faq">FAQ</Link>
        <Link href="/contact">CONTACT</Link>
        <Link href="/gallery">GALLERY</Link>
        <Link href="/reserve">BOOK YOUR VISIT ↗</Link>
      </nav>
      <div className="footer-bottom">
        <span>© 2026 UMUKO LODGE CONCEPT</span>
        <span>INDEPENDENT, UNOFFICIAL DESIGN STUDY</span>
        <Link href="/" aria-label="Return to the homepage">BACK TO TOP ↑</Link>
      </div>
    </footer>
  );
}
