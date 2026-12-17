import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { HeroDepth } from "@/components/HeroDepth";

const experiences = [
  { number: "01", title: "Stay a little longer", type: "THE ROOMS", href: "/rooms", image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1100&q=85", copy: "Spaces shaped for deep rest, slow mornings and the luxury of doing nothing." },
  { number: "02", title: "Gather around the table", type: "FOOD & DRINK", href: "/dining", image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1100&q=85", copy: "A considered take on local flavours, seasonal ingredients and shared moments." },
  { number: "03", title: "Find your own rhythm", type: "EXPERIENCES", href: "/experiences", image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1100&q=85", copy: "Step outside, breathe deeply and let the landscape set the pace." }
];

export default function Home() {
  return (
    <main>
      <SiteHeader />

      <section className="hero">
        <div className="hero-image" />
        <div className="hero-shade" />
        <HeroDepth />
        <div className="hero-content">
          <p className="eyebrow light">A PLACE TO PAUSE · RWANDA</p>
          <span className="hero-kicker">THE ART OF ESCAPE — 2027 EDITION</span>
          <h1>Find your<br /><em>stillness.</em></h1>
          <p className="hero-copy">A slower kind of escape.<br />A little closer to what matters.</p>
          <Link className="round-link" href="/rooms" aria-label="Explore the rooms">↓</Link>
        </div>
        <div className="hero-caption"><span>01 / 04</span><span>THE ART OF SLOW LIVING</span><span>A SENSE OF PLACE · A DESIGN STUDY</span></div>
      </section>

      <section className="intro section-pad" id="story">
        <p className="eyebrow">WELCOME TO A DIFFERENT PACE</p>
        <div className="intro-grid">
          <h2>Some places<br />stay <em>with you.</em></h2>
          <div className="intro-text"><p className="lead">Away from the rush. Close to the feeling.</p><p>Imagine unhurried mornings, thoughtful details and the kind of welcome that makes a place feel familiar. This is a celebration of hospitality rooted in the warmth and quiet beauty of Rwanda.</p><Link className="text-link" href="/experiences">DISCOVER THE FEELING <span>↗</span></Link></div>
        </div>
      </section>

      <section className="feature" id="stay">
        <div className="feature-photo" role="img" aria-label="Sunlit, peaceful lodge interior" />
        <div className="feature-panel">
          <p className="eyebrow">01 — THE ART OF REST</p>
          <h2>Room to<br /><em>reconnect.</em></h2>
          <p>Natural textures. Quiet corners. Space to breathe. Explore a stay designed around the simple pleasure of feeling at ease.</p>
          <Link className="text-link" href="/rooms">EXPLORE THE STAY <span>↗</span></Link>
        </div>
      </section>

      <section className="experiences section-pad" id="experiences">
        <div className="section-heading"><div><p className="eyebrow">THE LITTLE THINGS, THOUGHTFULLY DONE</p><h2>Make time for <em>living.</em></h2></div><p className="heading-aside">Three ways to slow down.<br />A thousand ways to remember.</p></div>
        <div className="experience-grid">
          {experiences.map((item) => <Link className="experience-card" href={item.href} key={item.number}>
            <div className="card-image" style={{ backgroundImage: `url("${item.image}")` }}><span>{item.number}</span></div>
            <p className="eyebrow">{item.type}</p><h3>{item.title}</h3><p className="card-copy">{item.copy}</p>
          </Link>)}
        </div>
      </section>

      <section className="quote-band" id="table">
        <div className="quote-image" />
        <div className="quote-content"><p className="eyebrow light">A MOMENT AT THE TABLE</p><blockquote>“The best memories are made when we make time for each other.”</blockquote><Link className="text-link light-link" href="/dining">SAVOUR THE MOMENT <span>↗</span></Link></div>
      </section>

      <section className="enquiry section-pad" id="enquire">
        <div><p className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</p><h2>Let’s make<br /><em>room for you.</em></h2><p className="enquiry-copy">Have a question or imagining a future stay? Send a note and start the conversation.</p></div>
        <div className="home-enquiry-action">
          <p className="eyebrow">A NOTE IS A GOOD PLACE TO START</p>
          <p className="body-copy">Explore the enquiry experience and share what a future stay might look like. This is a design demonstration, not a live booking channel.</p>
          <Link className="solid-link" href="/contact">OPEN THE ENQUIRY FORM ↗</Link>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}