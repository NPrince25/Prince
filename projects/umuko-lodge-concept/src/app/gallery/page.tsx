import { InnerPage } from "@/components/InnerPage";

const photos = [
  "photo-1449158743715-0a90ebb6d2d8","photo-1611892440504-42a792e24d32","photo-1470252649378-9c29740c9fa8",
  "photo-1616486338812-3dadae4b4ace","photo-1470770841072-f978cf4d019e","photo-1414235077428-338989a2e8c0"
];

export default function GalleryPage() {
  return <InnerPage eyebrow="A VISUAL JOURNAL" title={<>A feeling worth<br/><em>remembering.</em></>} intro="An editorial gallery direction using temporary stock imagery to explore the atmosphere of a premium hospitality brand.">
    <section className="inner-content"><div className="gallery-grid">{photos.map((id,index) => <div key={id} className={index===0 || index===5 ? "gallery-tile wide" : "gallery-tile"} style={{backgroundImage:`url(https://images.unsplash.com/${id}?auto=format&fit=crop&w=1400&q=85)`}} aria-label={`Concept gallery image ${index+1}`}/>)}</div><p className="disclaimer">Photography is placeholder imagery from Unsplash and is not represented as photographs of Umuko Lodge.</p></section>
  </InnerPage>;
}
