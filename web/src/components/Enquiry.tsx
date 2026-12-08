"use client";

import { useState } from "react";
import { search } from "@/content/site";

export function Enquiry({ packageName }: { packageName?: string }) {
  const [sent, setSent] = useState(false);

  return (
    <form
      className="enquiry"
      aria-label="Enquiry"
      onSubmit={(event) => {
        event.preventDefault();
        setSent(true);
      }}
    >
      <h3>Start with a few details</h3>
      <div className="enquiry-grid">
        {packageName ? (
          <label className="span-2">
            <span>Package</span>
            <input name="package" type="text" defaultValue={packageName} readOnly />
          </label>
        ) : null}
        <label>
          <span>Your names</span>
          <input name="names" type="text" autoComplete="name" required />
        </label>
        <label>
          <span>Email</span>
          <input name="email" type="email" autoComplete="email" required />
        </label>
        <label>
          <span>Country</span>
          <input name="country" type="text" autoComplete="country-name" />
        </label>
        <label>
          <span>Guests</span>
          <select name="guests" defaultValue={search.guests[0]}>
            {search.guests.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
        <label className="span-2">
          <span>Month and year you have in mind</span>
          <input name="when" type="text" placeholder="For example, October 2027" />
        </label>
        <label className="span-2">
          <span>Anything we should know</span>
          <textarea name="message" rows={3} />
        </label>
      </div>
      <button type="submit" className="btn btn-primary btn-block">
        Book a free video call
      </button>
      <p className="enquiry-note" role="status" aria-live="polite">
        {sent
          ? "Thank you. This preview does not send enquiries yet, so nothing has left your device."
          : "No payment and no commitment. We reply within one working day."}
      </p>
    </form>
  );
}
