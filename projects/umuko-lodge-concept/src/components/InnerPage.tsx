import type { ReactNode } from "react";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";

export function InnerPage({ eyebrow, title, intro, children }: { eyebrow: string; title: ReactNode; intro: string; children: ReactNode }) {
  return <main>
    <SiteHeader />
    <section className="inner-hero">
      <p className="eyebrow light">{eyebrow}</p>
      <h1>{title}</h1>
      <p>{intro}</p>
    </section>
    {children}
    <SiteFooter />
  </main>;
}
