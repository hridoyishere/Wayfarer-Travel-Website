import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  Check,
  Clock3,
  MapPin,
  Star,
  Users,
} from "lucide-react";
import { getTourBySlug } from "@/lib/tours";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const destination = await getTourBySlug(slug);
  return {
    title: destination
      ? `${destination.name} — Wayfarer`
      : "Trip not found — Wayfarer",
  };
}

export default async function DestinationPage({ params }: Props) {
  const { slug } = await params;
  const destination = await getTourBySlug(slug);
  if (!destination) notFound();

  return (
    <div className="detail-page">
      <div className="container detail-container">
        <Link href="/search" className="back-link">
          <ArrowLeft size={16} /> All journeys
        </Link>
        <div className="detail-heading">
          <div>
            <span className="eyebrow">
              {destination.category.toUpperCase()}
            </span>
            <h1>
              {destination.name}
              <span className="detail-period">.</span>
            </h1>
            <p className="detail-location">
              <MapPin size={16} /> {destination.region}
            </p>
          </div>
          <div className="detail-rating">
            <Star size={16} fill="currentColor" /> {destination.rating}{" "}
            <span>guest rating</span>
          </div>
        </div>
        <div className="gallery-grid">
          {destination.gallery.map((image, index) => (
            <div className={`gallery-image gallery-image-${index}`} key={image}>
              <Image
                src={image}
                alt={`${destination.name} view ${index + 1}`}
                fill
                sizes={
                  index === 0
                    ? "(max-width: 700px) 100vw, 60vw"
                    : "(max-width: 700px) 100vw, 30vw"
                }
                priority={index === 0}
              />
            </div>
          ))}
          <span className="gallery-count">
            01 / 0{destination.gallery.length}
          </span>
        </div>
        <div className="detail-content">
          <div className="detail-main">
            <span className="eyebrow">THE JOURNEY</span>
            <h2>
              A place to <em>feel more.</em>
            </h2>
            <p className="detail-description">{destination.longDescription}</p>
            <div className="trip-facts">
              <div>
                <Clock3 size={18} />
                <span>
                  <strong>{destination.duration}</strong>
                  <small>Duration</small>
                </span>
              </div>
              <div>
                <Users size={18} />
                <span>
                  <strong>Small group</strong>
                  <small>Up to 10 travelers</small>
                </span>
              </div>
              <div>
                <CalendarDays size={18} />
                <span>
                  <strong>Flexible dates</strong>
                  <small>Pick what suits you</small>
                </span>
              </div>
            </div>
            <div className="highlights">
              <h3>The little big moments</h3>
              {destination.highlights.map((highlight) => (
                <p key={highlight}>
                  <Check size={16} /> {highlight}
                </p>
              ))}
            </div>
          </div>
          <aside className="booking-card">
            <span className="eyebrow">YOUR WAY OUT</span>
            <p className="booking-price">
              <strong>${destination.price}</strong> <span>/ person</span>
            </p>
            <p className="booking-note">
              A thoughtful trip, with the details taken care of.
            </p>
            <Link
              className="button button-dark booking-button"
              href={`/booking/${destination.slug}`}
            >
              Book this journey <ArrowUpRight size={17} />
            </Link>
            <p className="booking-fineprint">
              Demo booking · No payment required
            </p>
          </aside>
        </div>
      </div>
    </div>
  );
}
