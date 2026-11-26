import Link from "next/link";
import { Compass, Search, UserRound } from "lucide-react";

export function Navbar() {
  return (
    <header className="site-header">
      <div className="container nav-inner">
        <Link className="brand" href="/" aria-label="Wayfarer home">
          <span className="brand-mark"><Compass size={21} strokeWidth={2.2} /></span>
          <span>wayfarer<span className="brand-period">.</span></span>
        </Link>
        <nav className="main-nav" aria-label="Main navigation">
          <Link href="/#experiences">Experiences</Link>
          <Link href="/#destinations">Destinations</Link>
          <Link href="/#about">Our story</Link>
        </nav>
        <div className="nav-actions">
          <Link className="nav-search" href="/search"><Search size={17} /> <span>Search trips</span></Link>
          <Link className="profile-link" href="/profile" aria-label="View demo profile"><UserRound size={18} /><span>Sam</span></Link>
        </div>
      </div>
    </header>
  );
}
