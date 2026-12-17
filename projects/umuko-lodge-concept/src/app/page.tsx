"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

const scenes = [
  { label: "THE STAY", title: <>Stay close<br/><em>to what matters.</em></>, copy: "A thoughtful escape, shaped around your own pace.", image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=2200&q=90" },
  { label: "THE TABLE", title: <>Savour every<br/><em>little moment.</em></>, copy: "Good food, warm company and time well spent.", image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=2200&q=90" },
  { label: "THE EXPERIENCE", title: <>Find your own<br/><em>kind of stillness.</em></>, copy: "Discover the moments that make a stay memorable.", image: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=2200&q=90" }
];

const moments = [
  { no:"01", title:"Rest well", tag:"STAY", image:"https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1000&q=85", href:"/rooms" },
  { no:"02", title:"Taste the moment", tag:"DINE", image:"https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1000&q=85", href:"/dining" },
  { no:"03", title:"Get out there", tag:"EXPLORE", image:"https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1000&q=85", href:"/experiences" }
];

export default function Home() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(() => setActive((current) => (current + 1) % scenes.length), 6500);
    return () => window.clearInterval(timer);
  }, []);
  return <main>
    <SiteHeader />
    <section className="film-hero" aria-label="Umuko Lodge visual story">
      {scenes.map((scene,index)=><div key={scene.label} className={`film-scene ${active===index?"is-active":""}`} style={{backgroundImage:`url("${scene.image}")`}} aria-hidden={active!==index}/>)}
      <div className="film-shade"/>
      <div className="film-copy" key={active}>
        <p className="eyebrow light">{scenes[active].label} · RWANDA</p>
        <h1>{scenes[active].title}</h1>
        <p>{scenes[active].copy}</p>
        <Link href="/reserve" className="film-cta">PLAN YOUR VISIT <span>↗</span></Link>
      </div>
      <div className="film-controls"><div className="film-counter">0{active+1}<i>/</i>0{scenes.length}</div><div className="film-progress">{scenes.map((scene,index)=><button key={scene.label} type="button" aria-label={`Show ${scene.label.toLowerCase()} slide`} aria-pressed={active===index} onClick={()=>setActive(index)}><span style={{transform:active===index?"scaleX(1)":"scaleX(0)"}}/></button>)}</div><span className="film-side-note">A PLACE TO PAUSE · A MOMENT TO REMEMBER</span></div>
      <span className="film-scroll">SCROLL TO DISCOVER ↓</span>
    </section>
    <section className="home-moments">
      <div className="moments-heading"><div><p className="eyebrow">A STAY THAT STAYS WITH YOU</p><h2>Make the most<br/>of <em>every moment.</em></h2></div><Link className="moments-all" href="/experiences">DISCOVER THE EXPERIENCE ↗</Link></div>
      <div className="moments-grid">{moments.map(item=><Link href={item.href} className="moment-card" key={item.no}><div className="moment-photo" style={{backgroundImage:`url("${item.image}")`}}/><div className="moment-meta"><span>{item.no} / {item.tag}</span><span>↗</span></div><h3>{item.title}</h3></Link>)}</div>
    </section>
    <section className="home-reserve">
      <div><p className="eyebrow light">YOUR TIME, YOUR WAY</p><h2>Some moments<br/>deserve <em>more time.</em></h2></div>
      <div><p>Planning a stay, a meal or a special occasion? Start with your dates and the details that matter to you.</p><Link className="film-cta" href="/reserve">EXPLORE RESERVATIONS <span>↗</span></Link></div>
    </section>
    <SiteFooter />
  </main>;
}
