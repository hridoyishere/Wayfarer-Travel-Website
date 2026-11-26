import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="not-found-page">
      <span className="eyebrow">WRONG TURN?</span>
      <h1>We can help<br /><em>you find your way.</em></h1>
      <p>That trip doesn't seem to exist. Let's find another somewhere.</p>
      <Link className="button button-dark" href="/search"><ArrowLeft size={17} /> Explore journeys</Link>
    </div>
  );
}
