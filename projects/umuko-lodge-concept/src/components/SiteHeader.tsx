"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";

const links = [
  ["Stay", "/rooms"],
  ["Dining", "/dining"],
  ["Activities", "/experiences"],
  ["Gallery", "/gallery"],
  ["Book", "/reserve"],
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      <div className="site-scroll-progress" aria-hidden="true" />
      <div className="concept-note">INDEPENDENT DESIGN CONCEPT · NOT THE OFFICIAL LODGE WEBSITE</div>
      <header className="site-header">
        <Link className="brand" href="/" aria-label="Umuko Lodge concept home" onClick={() => setOpen(false)}>
          <span className="brand-mark">U.</span>
          <span>UMUKO <i>LODGE</i></span>
        </Link>
        <button
          className="menu-toggle"
          type="button"
          onClick={() => setOpen((current) => !current)}
          aria-expanded={open}
          aria-controls="primary-navigation"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        >
          {open ? "CLOSE −" : "MENU +"}
        </button>
        <nav id="primary-navigation" className={open ? "nav-links open" : "nav-links"} aria-label="Main navigation">
          {links.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              aria-current={pathname === href ? "page" : undefined}
            >
              {label.toUpperCase()}
            </Link>
          ))}
        </nav>
        <Link className="header-cta" href="/reserve">BOOK <span>↗</span></Link>
      </header>
    </>
  );
}
