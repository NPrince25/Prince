import Link from "next/link";
import { InnerPage } from "@/components/InnerPage";

const dishes = [
 {category:"BREADS & BITES",name:"Warm bread basket",description:"A selection of freshly baked breads, served with a choice of savoury accompaniments.",image:"https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1100&q=88",number:"01"},
 {category:"STARTERS",name:"Garden-fresh salad",description:"Crisp seasonal greens, fresh market vegetables and a bright house dressing.",image:"https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1100&q=88",number:"02"},
 {category:"SOUPS",name:"Soup of the day",description:"A comforting seasonal soup inspired by fresh ingredients from the local market.",image:"https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1100&q=88",number:"03"},
 {category:"MAIN PLATES",name:"Lake-side grill",description:"A generous main-plate concept, prepared with seasonal sides and a fresh, balanced finish.",image:"https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1100&q=88",number:"04"},
 {category:"MAIN PLATES",name:"Rwandan-inspired plate",description:"A contemporary presentation inspired by the flavours and ingredients of Rwanda.",image:"https://images.unsplash.com/photo-1515003197210-e0cd7184f8b5?auto=format&fit=crop&w=1100&q=88",number:"05"},
 {category:"DESSERTS",name:"Something sweet",description:"A simple, seasonal dessert to finish the table on a lovely note.",image:"https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=1100&q=88",number:"06"}
];

const drinks = [
 {title:"Wine",items:["Red wine","White wine","Rosé"]},
 {title:"Champagne & sparkling",items:["Champagne","Sparkling wine"]},
 {title:"Whisky & spirits",items:["Whisky","Gin","Vodka","Rum","Liqueurs"]},
 {title:"Cocktails & refreshments",items:["Classic cocktails","Beer","Soft drinks","Juices","Coffee & tea"]}
];

export default function DiningPage(){return <InnerPage eyebrow="THE TABLE · THE BAR · THE MOMENT" title={<>Come hungry.<br/><em>Leave happy.</em></>} intro="A visual menu concept inspired by the lodge’s description of homemade food, local-market ingredients, Western favourites and Rwandan specialities.">
<section className="menu-intro"><div><p className="eyebrow">A MENU TO EXPLORE</p><h2>Good food is<br/><em>best shared.</em></h2><p className="body-copy">Browse the menu inspiration below, then send a dining enquiry. Final dishes, ingredients, dietary options and prices must be confirmed by the lodge.</p><Link className="solid-link" href="/reserve">BOOK A TABLE ↗</Link></div><div className="menu-intro-photo" role="img" aria-label="Beautifully set dining table with food" /></section>
<section className="menu-section"><div className="menu-heading"><div><p className="eyebrow">FROM THE KITCHEN</p><h2>The food <em>menu.</em></h2></div><span>01 — 06 / MENU INSPIRATION</span></div><div className="dish-grid">{dishes.map(dish=><article className="dish-card" key={dish.number}><div className="dish-photo" style={{backgroundImage:`url("${dish.image}")`}}><span>{dish.number}</span></div><div className="dish-copy"><small>{dish.category}</small><h3>{dish.name}</h3><p>{dish.description}</p></div></article>)}</div></section>
<section className="drinks-section"><div className="drinks-image" /><div className="drinks-copy"><p className="eyebrow light">THE BAR · POUR SOMETHING GOOD</p><h2>Raise a glass<br/><em>to being here.</em></h2><p>Explore the drinks categories and ask the team for the current selection.</p><div className="drinks-list">{drinks.map(group=><div className="drink-group" key={group.title}><h3>{group.title}</h3><p>{group.items.join("  ·  ")}</p></div>)}</div><Link className="cinema-cta" href="/reserve">BOOK A TABLE <span>↗</span></Link></div></section>
<section className="menu-note"><p className="eyebrow">A NOTE BEFORE YOU ORDER</p><p>This is a design concept, not a verified live restaurant menu. Menu items and photographs are illustrative; please confirm actual dishes, drink brands, availability, allergens and prices directly with the lodge.</p></section>
</InnerPage>}
