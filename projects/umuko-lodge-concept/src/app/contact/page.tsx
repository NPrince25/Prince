"use client";

import { useState } from "react";
import { InnerPage } from "@/components/InnerPage";

export default function ContactPage() {
  const [submitted,setSubmitted] = useState(false);
  return <InnerPage eyebrow="LET&apos;S START A CONVERSATION" title={<>We&apos;d love to<br/><em>hear from you.</em></>} intro="A simple enquiry experience concept. Contact details and message delivery are intentionally not connected until the business owner authorizes them.">
    <section className="inner-content contact-layout"><div><p className="eyebrow">YOUR NOTE, YOUR WAY</p><h2>What can we<br/><em>help you imagine?</em></h2><p className="body-copy">Use this demo form to preview the interaction. It does not transmit, save or email your details.</p><p className="disclaimer">No official phone number, address, email or booking channel is included because those details have not been verified.</p></div>
    <form className="enquiry-form contact-form" onSubmit={e=>{e.preventDefault();setSubmitted(true);}}><label>Your name<input required name="name" autoComplete="name" placeholder="Your name"/></label><label>Email address<input required type="email" name="email" autoComplete="email" placeholder="you@example.com"/></label><label>I&apos;m interested in<select defaultValue="A relaxing stay"><option>A relaxing stay</option><option>Dining</option><option>Experiences</option><option>Something else</option></select></label><label>Your message<textarea required rows={4} placeholder="Tell us a little more..."/></label><button className="submit-button" type="submit">{submitted ? "DEMO COMPLETE — NOTHING SENT" : "PREVIEW ENQUIRY"} <span>↗</span></button><p className="form-note" role="status">{submitted ? "Thanks. This is a visual demo only; your information was not sent or stored." : "Demo only · No information is sent or stored."}</p></form></section>
  </InnerPage>;
}
