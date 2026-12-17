"use client";

import Link from "next/link";
import { useEffect, useState, type PointerEvent as ReactPointerEvent } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

const messages = [
  { eyebrow: "LAKE MUHAZI · RWANDA", title: <>Come closer<br/><em>to the quiet.</em></>, copy: "A lakeside escape, where the day can unfold at its own pace." },
  { eyebrow: "STAY · DINE · UNWIND", title: <>Make time<br/><em>for living.</em></>, copy: "Find a place to rest, share a table and make a day of it." },
  { eyebrow: "DISCOVER UMUKO", title: <>Your next story<br/><em>starts here.</em></>, copy: "Explore the lake, discover local experiences and plan your visit." }
];

const moments = [
  { no:"01", title:"Stay a little longer", tag:"ACCOMMODATION", image:"https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=88", href:"/rooms", note:"Glamping · campsite · rooms" },
  { no:"02", title:"Gather around the table", tag:"FOOD & DRINK", image:"https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=88", href:"/dining", note:"Food · drinks · good company" },
  { no:"03", title:"Let the lake lead", tag:"ACTIVITIES", image:"https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=88", href:"/experiences", note:"Water · outdoors · discovery" }
];

const rituals = [
  { number:"01", title:"Arrive slowly", text:"Leave room in the day to settle in, take in the view and decide what comes next." },
  { number:"02", title:"Follow your appetite", text:"Make time for a shared meal, a favourite drink or a new flavour." },
  { number:"03", title:"Take the long way", text:"Explore the water and the surrounding landscape at your own pace." }
];

export default function Home() {
  const [active, setActive] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [videoEnabled, setVideoEnabled] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    setVideoEnabled(true);
    const timer = window.setInterval(() => {
      if (!document.hidden) setActive((current) => (current + 1) % messages.length);
    }, 7200);
    return () => window.clearInterval(timer);
  }, []);

  function moveHero(event: ReactPointerEvent<HTMLElement>) {
    if (event.pointerType === "touch" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: y * -2.8, y: x * 3.5 });
  }

  return <main>
    <SiteHeader />
    <div className="site-scroll-progress" aria-hidden="true" />
    <section className="cinema-hero" aria-label="Discover Umuko Lodge" onPointerMove={moveHero} onPointerLeave={() => setTilt({ x: 0, y: 0 })}>
      <div className="cinema-poster" />
      {videoEnabled && <div className="cinema-video" style={{ transform: `translate3d(${tilt.y * -2}px, ${tilt.x * -2}px, 0) scale(1.08)` }}>
        <iframe
          src="https://www.youtube-nocookie.com/embed/zohWtFatvYQ?autoplay=1&mute=1&controls=0&loop=1&playlist=zohWtFatvYQ&playsinline=1&rel=0&modestbranding=1"
          title="Visitor film of Umuko Lodge and Lake Muhazi by Kamu TV"
          allow="autoplay; encrypted-media; picture-in-picture"
          referrerPolicy="strict-origin-when-cross-origin"
          tabIndex={-1}
          aria-hidden="true"
        />
      </div>}
      <div className="cinema-shade" />
      <div className="cinema-grain" />
      <div className="cinema-copy" key={active} style={{ transform: `translate3d(${tilt.y * .45}px, ${tilt.x * .45}px, 0)` }}>
        <p className="eyebrow light">{messages[active].eyebrow}</p>
        <h1>{messages[active].title}</h1>
        <p className="cinema-description">{messages[active].copy}</p>
        <div className="cinema-actions"><Link href="/reserve" className="cinema-cta">PLAN YOUR VISIT <span>↗</span></Link><Link href="/experiences" className="cinema-secondary">EXPLORE THE LODGE</Link></div>
      </div>
      <div className="cinema-bottom">
        <div className="cinema-pagination"><span>0{active + 1}</span><i>/</i><span>0{messages.length}</span></div>
        <div className="cinema-progress">{messages.map((message,index)=><button key={message.eyebrow} type="button" aria-label={`Show slide ${index+1}: ${message.eyebrow}`} aria-pressed={active===index} onClick={()=>setActive(index)}><span className={active===index?"is-current":""}/></button>)}</div>
        <a className="film-credit" href="https://www.youtube.com/watch?v=zohWtFatvYQ" target="_blank" rel="noreferrer">VISITOR FILM · KAMU TV ↗</a>
      </div>
      <span className="cinema-scroll">SCROLL TO DISCOVER <b>↓</b></span>
      <div className="cinema-location"><span>UMUKO LODGE</span><i>LAKE MUHAZI, RWANDA</i></div>
    </section>

    <section className="home-moments">
      <div className="moments-heading"><div><p className="eyebrow">THE UMUKO EXPERIENCE</p><h2>One place.<br/><em>Many ways to feel away.</em></h2></div><Link className="moments-all" href="/experiences">DISCOVER THE EXPERIENCE ↗</Link></div>
      <div className="moments-grid">{moments.map(item=><Link href={item.href} className="moment-card" key={item.no}><div className="moment-photo-wrap"><div className="moment-photo" style={{backgroundImage:`url("${item.image}")`}}/><span className="moment-arrow">↗</span></div><div className="moment-meta"><span>{item.no} / {item.tag}</span><span>{item.note}</span></div><h3>{item.title}</h3></Link>)}</div>
    </section>

    <section className="home-rituals">
      <div className="rituals-visual">
        <div className="rituals-image" role="img" aria-label="Quiet lake landscape at golden hour" />
        <span className="rituals-image-caption">A MOMENT TO YOURSELF · RWANDA</span>
      </div>
      <div className="rituals-content">
        <p className="eyebrow">A DIFFERENT KIND OF GETAWAY</p>
        <h2>Let the day<br/>find its <em>own rhythm.</em></h2>
        <p className="rituals-intro">No over-planning. No rush to be anywhere else. Just space to enjoy the little moments that make time away feel special.</p>
        <div className="rituals-list">{rituals.map(item=><div className="ritual-row" key={item.number}><span>{item.number}</span><div><h3>{item.title}</h3><p>{item.text}</p></div><i>↗</i></div>)}</div>
        <Link href="/experiences" className="rituals-link">FIND YOUR MOMENT <span>↗</span></Link>
      </div>
    </section>

    <section className="home-reserve">
      <div><p className="eyebrow light">YOUR TIME, YOUR WAY</p><h2>Make a little<br/>space for <em>yourself.</em></h2></div>
      <div><p>Planning a stay, a meal or a special occasion? Share your dates, group size and the experiences you have in mind. The lodge can confirm availability and current rates.</p><Link className="cinema-cta" href="/reserve">START A RESERVATION ENQUIRY <span>↗</span></Link></div>
    </section>
    <SiteFooter />
  </main>;
}
