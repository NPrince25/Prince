"use client";

import { useState } from "react";

const links = [
  ["Stay", "/rooms"],
  ["Dining", "/dining"],
  ["Experiences", "/experiences"],
  ["Gallery", "/gallery"],
  ["Contact", "/contact"],
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="concept-note">INDEPENDENT DESIGN CONCEPT · NOT THE OFFICIAL LODGE WEBSITE</div>
      <header className="site-header">
        <a className="brand" href="/" aria-label="Umuko Lodge concept home"><span className="brand-mark">U.</span><span>UMUKO <i>LODGE</i></span></a>
        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle navigation">{open ? "CLOSE −" : "MENU +"}</button>
        <nav className={open ? "nav-links open" : "nav-links"} aria-label="Main navigation">
          {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label.toUpperCase()}</a>)}
        </nav>
        <a className="header-cta" href="/contact">MAKE AN ENQUIRY <span>↗</span></a>
      </header>
    </>
  );
}
