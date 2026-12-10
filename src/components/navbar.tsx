"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Compass, Search, UserRound } from "lucide-react";
import { AUTH_CHANGE_EVENT, readStoredAuth, type AuthUser } from "@/lib/auth";

export function Navbar() {
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    const syncUser = () => setUser(readStoredAuth()?.user ?? null);
    syncUser();
    window.addEventListener(AUTH_CHANGE_EVENT, syncUser);
    window.addEventListener("storage", syncUser);
    return () => {
      window.removeEventListener(AUTH_CHANGE_EVENT, syncUser);
      window.removeEventListener("storage", syncUser);
    };
  }, []);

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
          <Link className="profile-link" href="/profile" aria-label={user ? `View ${user.name}'s profile` : "Log in or register"}>
            <UserRound size={18} /><span>{user?.name ?? "Profile"}</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
