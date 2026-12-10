import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, CalendarDays, CheckCircle2, MapPin } from "lucide-react";
import { BookingForm } from "@/components/booking-form";
import { getTourBySlug } from "@/lib/tours";

type Props = { params: Promise<{ slug: string }> };

export default async function BookingPage({ params }: Props) {
  const { slug } = await params;
  const destination = await getTourBySlug(slug);
  if (!destination) notFound();

  return (
    <div className="booking-page">
      <div className="container booking-page-container">
        <Link href={`/destinations/${destination.slug}`} className="back-link">
          <ArrowLeft size={16} /> Back to trip
        </Link>
        <div className="booking-page-heading">
          <span className="eyebrow">A GOOD THING TO LOOK FORWARD TO</span>
          <h1>
            Let’s make it <em>happen.</em>
          </h1>
          <p>Tell us a little about your trip. This demo won’t take payment.</p>
        </div>
        <div className="booking-layout">
          <div className="booking-form-wrap">
            <div className="form-section-heading">
              <span className="step-number">01</span>
              <div>
                <h2>Your details</h2>
                <p>Who should we get back to?</p>
              </div>
            </div>
            <BookingForm destinationName={destination.name} />
          </div>
          <aside className="booking-summary">
            <span className="eyebrow">YOUR JOURNEY</span>
            <div className="summary-place">
              <div className="summary-icon">
                <MapPin size={18} />
              </div>
              <div>
                <h2>{destination.name}</h2>
                <p>{destination.region}</p>
              </div>
            </div>
            <p className="summary-detail">
              <CalendarDays size={16} /> {destination.duration}
            </p>
            <div className="summary-total">
              <span>From / person</span>
              <strong>${destination.price}</strong>
            </div>
            <p className="summary-demo">
              <CheckCircle2 size={15} /> Demo request · No payment required
            </p>
          </aside>
        </div>
      </div>
    </div>
  );
}
