import Link from "next/link";
import { InnerPage } from "@/components/InnerPage";

const rooms = [
  { no: "01", name: "The Garden Room", detail: "A calm, light-filled retreat imagined around natural textures and a slower start to the day.", image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1400&q=85" },
  { no: "02", name: "The View Suite", detail: "A generous hideaway with room to pause, read, reconnect and simply take in the moment.", image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=85" },
  { no: "03", name: "The Courtyard Stay", detail: "An intimate concept for guests who find comfort in thoughtful details and quiet corners.", image: "https://images.unsplash.com/photo-1615874694520-474822394e73?auto=format&fit=crop&w=1400&q=85" },
];

export default function RoomsPage() {
  return <InnerPage eyebrow="THE ART OF REST" title={<>A little space<br/><em>to be.</em></>} intro="A conceptual collection of restful spaces, shaped around comfort, calm and the pleasure of slowing down.">
    <section className="inner-content">
      <div className="content-intro"><p className="eyebrow">A PLACE TO LAND</p><h2>Come as you are.<br/><em>Unwind as you wish.</em></h2></div>
      <div className="listing-grid">{rooms.map(room => <article className="listing-card" key={room.no}><div className="listing-photo" style={{backgroundImage:`url("${room.image}")`}}/><p className="eyebrow">{room.no} / CONCEPT ROOM</p><h3>{room.name}</h3><p>{room.detail}</p></article>)}</div>
      <p className="disclaimer">Room names and descriptions are creative placeholders, not confirmed accommodation categories or facilities.</p>
      <Link className="solid-link" href="/contact">ASK ABOUT A STAY ↗</Link>
    </section>
  </InnerPage>;
}
