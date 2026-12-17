"use client";

import { useState } from "react";
import { InnerPage } from "@/components/InnerPage";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return <InnerPage eyebrow="LET'S START A CONVERSATION" title={<>We&apos;d love to<br/><em>hear from you.</em></>} intro="A considered enquiry experience concept. This demonstration is not connected to a real booking or contact system.">
    <section className="inner-content contact-layout">
      <div>
        <p className="eyebrow">YOUR NOTE, YOUR WAY</p>
        <h2>What can we<br/><em>help you imagine?</em></h2>
        <p className="body-copy">Preview a simple stay enquiry. The form validates in your browser but does not transmit, save or email your information.</p>
        <p className="disclaimer">No official phone number, address, email or booking channel is shown because those details have not been verified.</p>
      </div>
      <form className="enquiry-form contact-form" onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }}>
        <label>Your name<input required name="name" autoComplete="name" placeholder="Your name" /></label>
        <label>Email address<input required type="email" name="email" autoComplete="email" placeholder="you@example.com" /></label>
        <div className="form-row">
          <label>Arrival date<input type="date" name="arrival" /></label>
          <label>Departure date<input type="date" name="departure" /></label>
        </div>
        <label>Number of guests<select name="guests" defaultValue="2"><option value="1">1 guest</option><option value="2">2 guests</option><option value="3">3 guests</option><option value="4">4 guests</option><option value="5+">5+ guests</option></select></label>
        <label>I&apos;m interested in<select name="interest" defaultValue="A relaxing stay"><option>A relaxing stay</option><option>Dining</option><option>Experiences</option><option>A special occasion</option><option>Something else</option></select></label>
        <label>Your message<textarea required rows={4} name="message" placeholder="Tell us a little more..." /></label>
        <button className="submit-button" type="submit">{submitted ? "DEMO COMPLETE — NOTHING SENT" : "PREVIEW ENQUIRY"} <span>↗</span></button>
        <p className="form-note" role="status" aria-live="polite">{submitted ? "Thank you. This is a visual demo only; your information was not sent or stored." : "Demo only · No information is sent or stored."}</p>
      </form>
    </section>
  </InnerPage>;
}
