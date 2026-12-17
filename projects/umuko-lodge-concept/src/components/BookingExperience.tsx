"use client";

import { useMemo, useState, type FormEvent } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

const stays = [
  { id: "glamping", name: "Furnished glamping tent", detail: "A nature-led stay with the comfort of a furnished tent.", image: "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?auto=format&fit=crop&w=1100&q=88" },
  { id: "room", name: "Single or double room", detail: "A comfortable room for a solo guest or a shared escape.", image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1100&q=88" },
  { id: "camp", name: "Campsite", detail: "A closer-to-nature option for guests bringing their own camping setup.", image: "https://images.unsplash.com/photo-1504851149312-7a075b496cc7?auto=format&fit=crop&w=1100&q=88" }
];

const menuChoices = ["Breakfast", "Lunch", "Dinner", "Drinks", "Celebration / special occasion"];

export function BookingExperience() {
  const [kind, setKind] = useState<"stay" | "dining">("stay");
  const [arrival, setArrival] = useState("");
  const [departure, setDeparture] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("19:00");
  const [guests, setGuests] = useState("2");
  const [stay, setStay] = useState("room");
  const [requests, setRequests] = useState<string[]>(["Dinner"]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [sent, setSent] = useState(false);
  const nights = useMemo(() => {
    if (!arrival || !departure) return 0;
    const value = (new Date(departure).getTime() - new Date(arrival).getTime()) / 86400000;
    return Number.isFinite(value) && value > 0 ? Math.round(value) : 0;
  }, [arrival, departure]);
  const selectedStay = stays.find((item) => item.id === stay) ?? stays[1];

  function toggleRequest(value: string) {
    setRequests((current) => current.includes(value) ? current.filter((item) => item !== value) : [...current, value]);
    setSent(false);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  return <main className="booking-page">
    <SiteHeader />
    <section className="booking-masthead">
      <div className="booking-masthead-copy">
        <p className="eyebrow light">A PLACE BY THE WATER · LAKE MUHAZI</p>
        <h1>Make it<br/><em>a moment.</em></h1>
        <p>Choose the experience you’re planning. We’ll help you shape the details.</p>
      </div>
      <div className="booking-masthead-stamp"><span>UMUKO</span><i>BOOKING ENQUIRY</i><b>↗</b></div>
    </section>

    <section className="booking-shell">
      <div className="booking-lead">
        <p className="eyebrow">BEGIN WITH WHAT BRINGS YOU HERE</p>
        <h2>One beautiful<br/><em>plan at a time.</em></h2>
        <p>Whether you’re staying overnight or joining us for a meal, start here. The lodge will confirm the available options and current prices directly.</p>
        <div className="booking-side-note"><span>01</span><p><b>Thoughtful details.</b><br/>Choose the dates, guests and experience that suit your visit.</p></div>
        <div className="booking-side-note"><span>02</span><p><b>Clear confirmation.</b><br/>No invented rates, hidden fees or assumed availability.</p></div>
      </div>

      <div className="booking-main">
        <div className="booking-tabs" role="tablist" aria-label="Choose booking type">
          <button type="button" role="tab" aria-selected={kind === "stay"} className={kind === "stay" ? "active" : ""} onClick={() => { setKind("stay"); setSent(false); }}>01 <span>Stay</span><i>↗</i></button>
          <button type="button" role="tab" aria-selected={kind === "dining"} className={kind === "dining" ? "active" : ""} onClick={() => { setKind("dining"); setSent(false); }}>02 <span>Dining</span><i>↗</i></button>
        </div>

        <form className="booking-form-premium" onSubmit={submit}>
          {kind === "stay" ? <>
            <div className="booking-section-title"><span>01 / THE STAY</span><h3>Where would you<br/>like to wake up?</h3></div>
            <div className="stay-choice-grid">{stays.map((item) => <button type="button" key={item.id} className={stay === item.id ? "stay-choice selected" : "stay-choice"} onClick={() => { setStay(item.id); setSent(false); }}><span className="stay-choice-image" style={{ backgroundImage: `url("${item.image}")` }} /><span className="stay-choice-text"><small>{item.id === "room" ? "ROOMS" : item.id === "camp" ? "OUTDOORS" : "GLAMPING"}</small><b>{item.name}</b><i>{item.detail}</i></span><span className="stay-choice-check">{stay === item.id ? "✓" : "+"}</span></button>)}</div>
            <div className="booking-fields-premium two">
              <label>CHECK-IN<input required type="date" value={arrival} min={new Date().toISOString().slice(0, 10)} onChange={(e) => { setArrival(e.target.value); setSent(false); }}/></label>
              <label>CHECK-OUT<input required type="date" value={departure} min={arrival || new Date().toISOString().slice(0, 10)} onChange={(e) => { setDeparture(e.target.value); setSent(false); }}/></label>
            </div>
            <div className="booking-fields-premium two">
              <label>GUESTS<select value={guests} onChange={(e) => setGuests(e.target.value)}>{["1","2","3","4","5","6","7","8","9","10+"].map((n) => <option key={n}>{n}</option>)}</select></label>
              <label>ROOM / STAY TYPE<input readOnly value={selectedStay.name} /></label>
            </div>
          </> : <>
            <div className="booking-section-title"><span>01 / THE TABLE</span><h3>Let’s save you<br/>a place.</h3></div>
            <div className="booking-fields-premium two">
              <label>DATE<input required type="date" value={date} min={new Date().toISOString().slice(0, 10)} onChange={(e) => { setDate(e.target.value); setSent(false); }}/></label>
              <label>TIME<select value={time} onChange={(e) => setTime(e.target.value)}>{["12:00","12:30","13:00","13:30","18:00","18:30","19:00","19:30","20:00","20:30"].map((v) => <option key={v}>{v}</option>)}</select></label>
            </div>
            <div className="booking-fields-premium two">
              <label>GUESTS<select value={guests} onChange={(e) => setGuests(e.target.value)}>{["1","2","3","4","5","6","7","8","9","10+"].map((n) => <option key={n}>{n}</option>)}</select></label>
              <label>OCCASION<select><option>Just because</option><option>Birthday</option><option>Anniversary</option><option>Family gathering</option><option>Business meal</option></select></label>
            </div>
            <fieldset className="booking-preferences"><legend>WHAT ARE YOU JOINING US FOR?</legend><div>{menuChoices.map((choice) => <label key={choice}><input type="checkbox" checked={requests.includes(choice)} onChange={() => toggleRequest(choice)}/><span>{choice}</span></label>)}</div></fieldset>
            <a className="booking-menu-link" href="/dining">VIEW THE FOOD & DRINK MENU <span>↗</span></a>
          </>}

          <div className="booking-divider-premium" />
          <div className="booking-section-title compact"><span>02 / YOUR DETAILS</span><h3>Who are we welcoming?</h3></div>
          <div className="booking-fields-premium two">
            <label>YOUR NAME<input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name"/></label>
            <label>EMAIL ADDRESS<input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com"/></label>
          </div>
          <label className="booking-notes">A NOTE FOR THE TEAM<textarea rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Dietary needs, special requests, arrival details..."/></label>
          <div className="booking-quote">
            <div><small>YOUR SELECTION</small><b>{kind === "stay" ? selectedStay.name : "Dining at Umuko"}</b><span>{kind === "stay" ? (nights > 0 ? `${nights} night(s) · ${arrival} → ${departure}` : "Choose your check-in and check-out dates") : (date ? `${date} · ${time}` : "Choose your dining date and time")}</span></div>
            <div className="booking-quote-price"><small>PRICE & AVAILABILITY</small><b>Confirmed by the lodge</b></div>
          </div>
          <button className="booking-send" type="submit">{sent ? "ENQUIRY PREVIEW READY" : "CONTINUE WITH THIS ENQUIRY"} <span>↗</span></button>
          <p className="booking-disclaimer" role="status" aria-live="polite">{sent ? "Demo only: this enquiry has not been sent or reserved. A live, secure booking connection and property approval are still required." : "Independent concept demo · No payment is taken and no booking or personal information is transmitted or stored."}</p>
        </form>
      </div>
    </section>
    <SiteFooter />
  </main>;
}
