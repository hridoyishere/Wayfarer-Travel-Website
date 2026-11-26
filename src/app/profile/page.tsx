import Link from "next/link";
import { ArrowUpRight, Compass, MapPin, Sparkles } from "lucide-react";

export const metadata = { title: "Your profile — Wayfarer" };

export default function ProfilePage() {
  return (
    <div className="profile-page">
      <div className="container profile-container">
        <span className="eyebrow">YOUR WAYFARER SPACE</span>
        <div className="profile-heading">
          <div className="profile-avatar">S</div>
          <div><h1>Hi, Sam.</h1><p>Your next story is out there.</p></div>
        </div>
        <div className="profile-panels">
          <section className="profile-panel">
            <span className="eyebrow"><Compass size={14} /> YOUR TRAVEL STYLE</span>
            <h2>Curious by nature.</h2>
            <p>You love slow mornings, fresh air, and finding the local place everyone recommends.</p>
            <div className="profile-tags"><span>Nature</span><span>Local food</span><span>Easy-going</span></div>
          </section>
          <section className="profile-panel profile-suggestion">
            <span className="eyebrow"><Sparkles size={14} /> PICKED FOR YOU</span>
            <h2>A little closer to the clouds.</h2>
            <p><MapPin size={14} /> Sajek Valley · 3 days</p>
            <Link className="text-link" href="/destinations/sajek-valley">Take a look <ArrowUpRight size={15} /></Link>
          </section>
        </div>
        <div className="profile-cta">
          <h2>Ready to make a plan?</h2>
          <p>Find a thoughtful trip that feels like you.</p>
          <Link className="button button-dark" href="/search">Explore journeys <ArrowUpRight size={16} /></Link>
        </div>
      </div>
    </div>
  );
}
