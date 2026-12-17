import Link from "next/link";
import { InnerPage } from "@/components/InnerPage";

const activities = [
 {n:"01",title:"Pontoon & boat rides",type:"ON THE WATER",text:"Take in the lake from the water on a relaxed boat experience.",image:"https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=88"},
 {n:"02",title:"Kayaking & sailing",type:"ON THE WATER",text:"Explore the shoreline at your own pace or catch the breeze across the lake.",image:"https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=88"},
 {n:"03",title:"Jet-ski & water sports",type:"ON THE WATER",text:"For guests looking for a faster, more energetic lake adventure.",image:"https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?auto=format&fit=crop&w=1200&q=88"},
 {n:"04",title:"Swimming & pool time",type:"SLOW DOWN",text:"Cool off with a swim or settle into an easy afternoon by the water.",image:"https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1200&q=88"},
 {n:"05",title:"Hiking & outdoor games",type:"ON LAND",text:"Enjoy the outdoors with walking, friendly games and time in the fresh air.",image:"https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=1200&q=88"},
 {n:"06",title:"Motorbike outings",type:"ASK THE TEAM",text:"Interested in exploring further by motorbike? Ask the lodge whether a suitable local operator or guided option can be arranged.",image:"https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1200&q=88"}
];

export default function ExperiencesPage(){return <InnerPage eyebrow="LAKE DAYS · OUTDOOR DISCOVERY" title={<>Take the long way<br/><em>to a good day.</em></>} intro="From calm boat rides to energetic water sports, find your pace on and around Lake Muhazi.">
<section className="activities-lead"><div><p className="eyebrow">MAKE THE MOST OF THE OUTDOORS</p><h2>Out on the lake.<br/><em>Out in the open.</em></h2><p className="body-copy">A selection of experiences described by the lodge, alongside activities to ask about. Specific operators, equipment, age limits, fees and weather conditions must be confirmed before booking.</p></div><div className="activities-lead-photo"/></section>
<section className="activities-gallery"><div className="activities-heading"><p className="eyebrow">CHOOSE YOUR ADVENTURE</p><span>06 EXPERIENCES / LAKE MUHAZI</span></div><div className="activity-card-grid">{activities.map(item=><article className="activity-photo-card" key={item.n}><div className="activity-photo" style={{backgroundImage:`url("${item.image}")`}}/><div className="activity-photo-shade"/><div className="activity-card-meta"><span>{item.n} / {item.type}</span><span>↗</span></div><div className="activity-card-copy"><h3>{item.title}</h3><p>{item.text}</p></div></article>)}</div></section>
<section className="activity-booking"><div><p className="eyebrow light">MAKE A DAY OF IT</p><h2>Find your kind<br/><em>of adventure.</em></h2></div><div><p>Some experiences require advance arrangements. Send an enquiry with your preferred date and the team can confirm what is possible during your visit.</p><Link className="cinema-cta" href="/reserve">PLAN YOUR VISIT <span>↗</span></Link></div></section>
</InnerPage>}
