import Link from "next/link";
import { InnerPage } from "@/components/InnerPage";
const questions=[
 ["What accommodation can I choose?","The lodge's published options include furnished glamping tents, a campsite, and single or double rooms. Facilities differ by option, so review the room details and confirm what is available for your dates."],
 ["Can I get a price online?","The lodge's website asks visitors to contact the team for current rates and a quote. The reservation form in this concept helps organise your enquiry; it does not calculate live prices."],
 ["Do I need to book activities in advance?","The lodge advises booking certain activities ahead of time, especially safaris and nautical activities, so the team can arrange them and confirm availability."],
 ["What food is available?","The lodge describes homemade Western cuisine and local specialities, using ingredients sourced from local markets and its own organic produce. Ask for the current menu, dietary options and service times."],
 ["How do I confirm a reservation?","Send your dates, group size, preferred accommodation and any special requests through the lodge's official contact channels. Your booking is confirmed only when the lodge responds directly."]
];
export default function FAQPage(){return <InnerPage eyebrow="A FEW USEFUL DETAILS" title={<>Before you<br/><em>make your way here.</em></>} intro="A quick guide to planning your stay, based on the information published by Umuko Lodge.">
<section className="inner-content narrow"><div className="faq-list">{questions.map(([q,a],i)=><details className="faq-item" key={q} open={i===0}><summary><span>0{i+1}</span>{q}<b>+</b></summary><p>{a}</p></details>)}</div><p className="disclaimer">Details can change. Please verify current prices, facilities, activity availability and booking arrangements directly with the lodge.</p><Link className="solid-link" href="/reserve">PLAN YOUR VISIT ↗</Link><p className="source-note">Information source: <a href="https://umukolodge.com/en/accueille.php" target="_blank" rel="noreferrer">Umuko Lodge official website</a> and its published FAQ.</p></section></InnerPage>}
