import Link from "next/link";
import { InnerPage } from "@/components/InnerPage";

export default function DiningPage() {
  return <InnerPage eyebrow="GATHER · TASTE · SHARE" title={<>Good food.<br/><em>Good company.</em></>} intro="A dining concept inspired by generous tables, seasonal thinking and the joy of sharing something delicious.">
    <section className="split-story"><div className="story-photo dining-photo"/><div className="story-copy"><p className="eyebrow">THE TABLE IS YOURS</p><h2>Made for<br/><em>togetherness.</em></h2><p>Picture an unhurried meal, ingredients treated with care and a setting that lets conversation take the lead. This page is a creative direction only; no menu or restaurant service is being represented as confirmed.</p><Link className="text-link" href="/contact">START A CONVERSATION ↗</Link></div></section>
    <section className="inner-content narrow"><p className="eyebrow">A THOUGHTFUL APPROACH</p><h2>Local inspiration.<br/><em>Memorable moments.</em></h2><p className="body-copy">The visual story celebrates food culture and hospitality without making claims about a real menu, opening hours, dietary options or available services.</p></section>
  </InnerPage>;
}
