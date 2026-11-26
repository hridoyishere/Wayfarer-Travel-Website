import Link from "next/link";
import { Instagram, Facebook, ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="site-footer" id="about">
      <div className="container footer-main">
        <div className="footer-brand">
          <Link className="brand brand-light" href="/">
            <span className="brand-mark"><ArrowUpRight size={20} /></span>
            <span>wayfarer<span className="brand-period">.</span></span>
          </Link>
          <p>Take the scenic route.<br />Thoughtful journeys, closer to home.</p>
        </div>
        <div className="footer-column">
          <h3>Explore</h3>
          <Link href="/#destinations">Destinations</Link>
          <Link href="/#experiences">Travel styles</Link>
          <Link href="/search">Find a trip</Link>
        </div>
        <div className="footer-column">
          <h3>Say hello</h3>
          <a href="mailto:hello@wayfarer.travel">hello@wayfarer.travel</a>
          <span>Dhaka, Bangladesh</span>
          <div className="social-links">
            <a href="https://instagram.com" aria-label="Instagram"><Instagram size={17} /></a>
            <a href="https://facebook.com" aria-label="Facebook"><Facebook size={17} /></a>
          </div>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© 2025 Wayfarer. Made for the curious.</span>
        <span>Demo experiences · Prices shown in USD</span>
      </div>
    </footer>
  );
}
