"use client";

import { useState } from "react";

const experiences = [
  { number: "01", title: "Stay a little longer", type: "THE ROOMS", image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1100&q=85", copy: "Spaces shaped for deep rest, slow mornings and the luxury of doing nothing." },
  { number: "02", title: "Gather around the table", type: "FOOD & DRINK", image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1100&q=85", copy: "A considered take on local flavours, seasonal ingredients and shared moments." },
  { number: "03", title: "Find your own rhythm", type: "EXPERIENCES", image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1100&q=85", copy: "Step outside, breathe deeply and let the landscape set the pace." }
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [requestSent, setRequestSent] = useState(false);

  return (
    <main>
      <div className="concept-note">INDEPENDENT DESIGN CONCEPT · NOT THE OFFICIAL LODGE WEBSITE</div>
      <header className="site-header">
        <a className="brand" href="#" aria-label="Umuko Lodge home"><span className="brand-mark">U.</span><span>UMUKO <i>LODGE</i></span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label="Toggle navigation">{menuOpen ? "CLOSE −" : "MENU +"}</button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"} aria-label="Main navigation">
          <a href="#stay" onClick={() => setMenuOpen(false)}>STAY</a>
          <a href="#table" onClick={() => setMenuOpen(false)}>THE TABLE</a>
          <a href="#experiences" onClick={() => setMenuOpen(false)}>EXPERIENCES</a>
          <a href="#story" onClick={() => setMenuOpen(false)}>OUR STORY</a>
        </nav>
        <a className="header-cta" href="#enquire">MAKE AN ENQUIRY <span>↗</span></a>
      </header>

      <section className="hero">
        <div className="hero-image" />
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="eyebrow light">A PLACE TO PAUSE · RWANDA</p>
          <h1>Find your<br /><em>stillness.</em></h1>
          <p className="hero-copy">A slower kind of escape.<br />A little closer to what matters.</p>
          <a className="round-link" href="#stay" aria-label="Explore the lodge">↓</a>
        </div>
        <div className="hero-caption"><span>01 / 04</span><span>THE ART OF SLOW LIVING</span><span>EST. IN THE LAND OF A THOUSAND HILLS</span></div>
      </section>

      <section className="intro section-pad" id="story">
        <p className="eyebrow">WELCOME TO A DIFFERENT PACE</p>
        <div className="intro-grid">
          <h2>Some places<br />stay <em>with you.</em></h2>
          <div className="intro-text"><p className="lead">Away from the rush. Close to the feeling.</p><p>Imagine unhurried mornings, thoughtful details and the kind of welcome that makes a place feel familiar. This is a celebration of hospitality rooted in the warmth and quiet beauty of Rwanda.</p><a className="text-link" href="#experiences">DISCOVER THE FEELING <span>↗</span></a></div>
        </div>
      </section>

      <section className="feature" id="stay">
        <div className="feature-photo" role="img" aria-label="Sunlit, peaceful lodge interior" />
        <div className="feature-panel">
          <p className="eyebrow">01 — THE ART OF REST</p>
          <h2>Room to<br /><em>reconnect.</em></h2>
          <p>Natural textures. Quiet corners. Space to breathe. Explore a stay designed around the simple pleasure of feeling at ease.</p>
          <a className="text-link" href="#enquire">EXPLORE THE STAY <span>↗</span></a>
        </div>
      </section>

      <section className="experiences section-pad" id="experiences">
        <div className="section-heading"><div><p className="eyebrow">THE LITTLE THINGS, THOUGHTFULLY DONE</p><h2>Make time for <em>living.</em></h2></div><p className="heading-aside">Three ways to slow down.<br />A thousand ways to remember.</p></div>
        <div className="experience-grid">
          {experiences.map((item) => <article className="experience-card" key={item.number}>
            <div className="card-image" style={{ backgroundImage: `url("${item.image}")` }}><span>{item.number}</span></div>
            <p className="eyebrow">{item.type}</p><h3>{item.title}</h3><p className="card-copy">{item.copy}</p>
          </article>)}
        </div>
      </section>

      <section className="quote-band" id="table">
        <div className="quote-image" />
        <div className="quote-content"><p className="eyebrow light">A MOMENT AT THE TABLE</p><blockquote>“The best memories are made when we make time for each other.”</blockquote><a className="text-link light-link" href="#enquire">SAVOUR THE MOMENT <span>↗</span></a></div>
      </section>

      <section className="enquiry section-pad" id="enquire">
        <div><p className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</p><h2>Let’s make<br /><em>room for you.</em></h2><p className="enquiry-copy">Have a question or imagining a future stay? Send a note and start the conversation.</p></div>
        <form className="enquiry-form" onSubmit={(event) => { event.preventDefault(); setRequestSent(true); }}>
          <label>Your name<input required name="name" placeholder="How should we address you?" /></label>
          <label>Email address<input required type="email" name="email" placeholder="you@example.com" /></label>
          <label>What are you dreaming of?<select name="interest" defaultValue="A relaxing stay"><option>A relaxing stay</option><option>Dining experience</option><option>A special occasion</option><option>Something else</option></select></label>
          <button className="submit-button" type="submit">{requestSent ? "THANK YOU — DEMO RECEIVED" : "SEND AN ENQUIRY"} <span>↗</span></button>
          <p className="form-note">Concept demonstration only. This form does not send or store personal information.</p>
        </form>
      </section>

      <footer className="footer">
        <a className="brand footer-brand" href="#"><span className="brand-mark">U.</span><span>UMUKO <i>LODGE</i></span></a>
        <p>A quieter kind of escape.</p>
        <div className="footer-bottom"><span>© 2026 UMUKO LODGE CONCEPT</span><span>INDEPENDENT, UNOFFICIAL DESIGN STUDY</span><a href="#">BACK TO TOP ↑</a></div>
      </footer>
    </main>
  );
}