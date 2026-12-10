import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CirclePlay,
  Compass,
  MoveUpRight,
} from "lucide-react";
import { DestinationCard } from "@/components/destination-card";
import { StyleCard } from "@/components/style-card";
import { travelStyles } from "@/data/travel-styles";
import { getTours } from "@/lib/tours";

const banners = [
  {
    title: "Travel deeper",
    subtitle: "Small-group journeys with local heart",
    mark: "✳",
  },
  {
    title: "Leave room for wonder",
    subtitle: "Your next story starts here",
    mark: "✳",
  },
  {
    title: "The scenic route, always",
    subtitle: "Discover Bangladesh with us",
    mark: "✳",
  },
];

export default async function HomePage() {
  const destinations = await getTours().catch(() => []);

  return (
    <>
      <section className="hero">
        <Image
          className="hero-image"
          src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=2400&q=90"
          alt="Mountain valley opening up beneath a dramatic sky"
          fill
          priority
          sizes="100vw"
        />
        <div className="hero-shade" />
        <div className="container hero-content">
          <span className="hero-kicker">
            <span /> GO A LITTLE FURTHER
          </span>
          <h1>
            Take the
            <br />
            <em>scenic route.</em>
          </h1>
          <p>
            Find your kind of somewhere.
            <br />
            Thoughtful journeys through Bangladesh and beyond.
          </p>
          <div className="hero-actions">
            <Link href="/search" className="button button-light">
              Find your trip <ArrowUpRight size={17} />
            </Link>
            <Link href="#experiences" className="hero-discover">
              <span className="play-icon">
                <CirclePlay size={22} />
              </span>{" "}
              Discover our way
            </Link>
          </div>
          <div className="hero-caption">
            <span>01 — 06</span>
            <span className="caption-line" />
            <span>SAJEK VALLEY, BANGLADESH</span>
          </div>
        </div>
        <Link className="hero-scroll" href="#experiences">
          <ArrowDown size={16} /> SCROLL TO EXPLORE
        </Link>
        <div className="hero-stamp">
          <Compass size={21} />
          <span>
            MADE FOR
            <br />
            THE CURIOUS
          </span>
        </div>
      </section>

      <section className="ticker" aria-label="Travel inspiration">
        <div className="ticker-track">
          {[...banners, ...banners].map((banner, index) => (
            <div className="ticker-item" key={`${banner.title}-${index}`}>
              <span className="ticker-mark">{banner.mark}</span>
              <strong>{banner.title}</strong>
              <span className="ticker-dot">·</span>
              <span>{banner.subtitle}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section experiences-section" id="experiences">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">A DIFFERENT KIND OF GETAWAY</span>
              <h2>
                Find your <em>way out.</em>
              </h2>
            </div>
            <p>
              Big on feeling, light on footprint. Pick the pace and perspective
              that feels like you.
            </p>
          </div>
          <div className="styles-grid" >
            {travelStyles.map((style, index) => (
              <StyleCard key={style.title} style={style} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="places-section" id="destinations">
        <div className="container">
          <div className="section-heading places-heading">
            <div>
              <span className="eyebrow">A LITTLE CLOSER TO WONDER</span>
              <h2>
                Bangladesh, <em>beautifully.</em>
              </h2>
            </div>
            <Link className="text-link" href="/search">
              Explore all places <ArrowRight size={16} />
            </Link>
          </div>
          <div className="destination-grid">
            {destinations.slice(0, 3).map((destination, index) => (
              <DestinationCard
                key={destination.slug}
                destination={destination}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="feature-section">
        <div className="container feature-inner">
          <div className="feature-copy">
            <span className="eyebrow">GO WITH THE LOCALS</span>
            <h2>
              More than a<br />
              <em>change of scenery.</em>
            </h2>
            <p>
              We believe the best way to see a place is to feel a part of it.
              Our local hosts open the door to the stories, flavors, and
              little-known paths that make every place unforgettable.
            </p>
            <Link className="button button-dark" href="/search">
              Meet your next adventure <MoveUpRight size={17} />
            </Link>
          </div>
          <div className="feature-visual">
            <Image
              src="https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1300&q=85"
              alt="Lush tropical landscape in warm afternoon light"
              fill
              sizes="(max-width: 700px) 90vw, 50vw"
            />
            <span className="feature-note">
              <span>01</span> THE GOOD
              <br />
              KIND OF LOST
            </span>
            <div className="feature-tag">
              <Compass size={17} /> CURATED WITH CARE
            </div>
          </div>
        </div>
      </section>

      <section className="closing-cta">
        <div className="container closing-inner">
          <span className="eyebrow">THE WORLD IS WIDE OPEN</span>
          <h2>
            Somewhere is
            <br />
            <em>calling you.</em>
          </h2>
          <Link className="button button-light" href="/search">
            Let’s find it <ArrowUpRight size={17} />
          </Link>
          <span className="closing-doodle">✳</span>
        </div>
      </section>
    </>
  );
}
