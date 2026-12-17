import Link from "next/link";

export function SiteFooter() {
  return <footer className="footer">
    <Link className="brand footer-brand" href="/"><span className="brand-mark">U.</span><span>UMUKO <i>LODGE</i></span></Link>
    <p>A quieter kind of escape.</p>
    <div className="footer-bottom"><span>© 2026 UMUKO LODGE CONCEPT</span><span>INDEPENDENT, UNOFFICIAL DESIGN STUDY</span><a href="#">BACK TO TOP ↑</a></div>
  </footer>;
}
