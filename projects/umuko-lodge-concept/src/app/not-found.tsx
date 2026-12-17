import Link from "next/link";

export default function NotFound() {
  return <main className="not-found">
    <p className="eyebrow">404 · A LITTLE DETOUR</p>
    <h1>This page took<br/><em>a different path.</em></h1>
    <p>The page you’re looking for may have moved or may not exist in this concept yet.</p>
    <Link className="solid-link" href="/">RETURN TO THE HOMEPAGE ↗</Link>
  </main>;
}
