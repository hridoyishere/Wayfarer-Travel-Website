import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin, Star } from "lucide-react";
import type { Destination } from "@/types/travel";

export function DestinationCard({
  destination,
  index = 0,
}: {
  destination: Destination;
  index?: number;
}) {
  return (
    <article className={`destination-card destination-card-${index % 3}`}>
      <Link
        href={`/destinations/${destination.slug}`}
        className="destination-image-link"
        aria-label={`View ${destination.name}`}
      >
        <div className="destination-image">
          <Image
            src={destination.image}
            alt={`${destination.name} landscape`}
            fill
            sizes="(max-width: 700px) 90vw, (max-width: 1100px) 45vw, 30vw"
          />
          <span className="image-category">{destination.category}</span>
          <span className="image-arrow">
            <ArrowUpRight size={19} />
          </span>
        </div>
      </Link>
      <div className="destination-info">
        <div className="destination-title-row">
          <div>
            <h3>
              <Link href={`/destinations/${destination.slug}`}>
                {destination.name}
              </Link>
            </h3>
            <p className="destination-location">
              <MapPin size={13} /> {destination.region}
            </p>
          </div>
          <span className="rating">
            <Star size={14} fill="currentColor" /> {destination.rating}
          </span>
        </div>
        <p className="destination-description">{destination.description}</p>
        <div className="destination-card-bottom">
          <p>
            <strong>${destination.price}</strong> <span>/ person</span>
          </p>
          <Link
            className="text-link"
            href={`/destinations/${destination.slug}`}
          >
            See details <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
    </article>
  );
}
