"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";

export function BookingForm({ destinationName }: { destinationName: string }) {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="booking-success" role="status">
        <CheckCircle2 size={34} />
        <h3>Your adventure is on our radar.</h3>
        <p>
          This is a demo booking request for {destinationName}. Thanks for
          sharing your details!
        </p>
      </div>
    );
  }

  return (
    <form className="booking-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label>
          First name
          <input
            name="firstName"
            autoComplete="given-name"
            placeholder="Alex"
            required
          />
        </label>
        <label>
          Last name
          <input
            name="lastName"
            autoComplete="family-name"
            placeholder="Morgan"
            required
          />
        </label>
      </div>
      <label>
        Email address
        <input
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          required
        />
      </label>
      <div className="form-row">
        <label>
          Preferred date
          <input name="date" type="date" required />
        </label>
        <label>
          Travelers
          <select name="travelers" defaultValue="2">
            <option value="1">1 traveler</option>
            <option value="2">2 travelers</option>
            <option value="3">3 travelers</option>
            <option value="4">4 travelers</option>
            <option value="5">5+ travelers</option>
          </select>
        </label>
      </div>
      <button className="button button-dark booking-button" type="submit">
        Request this trip <CheckCircle2 size={17} />
      </button>
      <p className="form-privacy">
        Your details stay with us. This demo does not submit or store your
        information.
      </p>
    </form>
  );
}
