import { InnerPage } from "@/components/InnerPage";

const moments = [
  ["01", "A slower morning", "Make room for a gentle start, a warm drink and a moment without a schedule.", "https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1200&q=85"],
  ["02", "Out in the open", "Let fresh air and the surrounding landscape inspire a little exploration.", "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=85"],
  ["03", "Evenings together", "Close the day with good conversation and the simple pleasure of being present.", "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=85"]
];

export default function ExperiencesPage() {
  return <InnerPage eyebrow="MAKE TIME FOR LIVING" title={<>Follow your<br/><em>own rhythm.</em></>} intro="A moodboard for meaningful moments, designed to help visitors imagine the feeling of a restorative escape.">
    <section className="inner-content"><div className="listing-grid">{moments.map(([no,name,detail,image]) => <article className="listing-card" key={no}><div className="listing-photo" style={{backgroundImage:`url("${image}")`}}/><p className="eyebrow">{no} / THE MOMENT</p><h3>{name}</h3><p>{detail}</p></article>)}</div><p className="disclaimer">These are illustrative experience themes, not confirmed activities or bookable packages.</p></section>
  </InnerPage>;
}
