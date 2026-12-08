import { bookingTerms } from "@/content/packages";
import { two } from "./Icons";

// How a booking works, the same for every package.
export function BookingTerms() {
  return (
    <section className="terms" aria-labelledby="terms-title">
      <div className="container">
        <p className="eyebrow" data-reveal>
          Booking
        </p>
        <h2 id="terms-title" className="display display-sm" data-reveal>
          One quote, <em>three payments</em>
        </h2>
        <ul className="pledges">
          {bookingTerms.map((term, i) => (
            <li key={term.title} data-reveal style={{ transitionDelay: `${i * 70}ms` }}>
              <span className="pledge-no">{two(i + 1)}</span>
              <h3>{term.title}</h3>
              <p>{term.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
