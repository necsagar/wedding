import { Enquiry } from "@/components/Enquiry";
import { Header } from "@/components/Header";
import { Mark } from "@/components/Mark";
import { Photo } from "@/components/Photo";
import { RevealInit } from "@/components/RevealInit";
import { SearchBar } from "@/components/SearchBar";
import {
  audience,
  brand,
  closing,
  compare,
  faqs,
  footer,
  hero,
  nav,
  packages,
  packagesNote,
  photos,
  pledges,
  steps,
  stories,
  whyNepal,
} from "@/content/site";

const pledgeIcons = [
  <path key="a" d="M5 12.5l4.2 4.2L19 7" />,
  <g key="b">
    <circle cx="12" cy="8" r="3.6" />
    <path d="M4.5 20c1.2-4 4-5.6 7.5-5.6s6.3 1.600 7.500 5.600" />
  </g>,
  <g key="c">
    <path d="M3 17.500 21 12 3 6.500l3.500 5.500L3 17.500z" />
  </g>,
  <g key="d">
    <path d="M4 20V10l8-6 8 6v10" />
    <path d="M9.500 20v-6h5v6" />
  </g>,
];

function Check() {
  return (
    <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" className="check">
      <circle cx="10" cy="10" r="9" fill="currentColor" opacity="0.14" />
      <path d="M6 10.400l2.600 2.600L14 7.600" fill="none" stroke="currentColor" strokeWidth="1.800" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Arrow() {
  return (
    <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true" className="arrow">
      <path d="M4 10h11M11 5.500 15.500 10 11 14.500" fill="none" stroke="currentColor" strokeWidth="1.700" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header />
      <RevealInit />

      <main id="main">
        {/* Hero */}
        <section id="top" className="hero">
          <div className="hero-media">
            <Photo photo={photos.hero} priority showBrief={false} />
          </div>
          <div className="hero-shade" aria-hidden="true" />
          <div className="container hero-inner">
            <p className="eyebrow eyebrow-light">{hero.eyebrow}</p>
            <h1>{hero.title}</h1>
            <p className="hero-sub">{hero.sub}</p>
            <div className="hero-actions">
              <a href={hero.primary.href} className="btn btn-primary">
                {hero.primary.label}
              </a>
              <a href={hero.secondary.href} className="btn btn-ghost">
                {hero.secondary.label}
              </a>
            </div>
            <SearchBar />
          </div>
        </section>

        {/* Pledges */}
        <section className="pledges" aria-label="What we promise">
          <div className="container pledge-grid">
            {pledges.map((pledge, index) => (
              <div key={pledge.title} className="pledge">
                <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.600" strokeLinecap="round" strokeLinejoin="round">
                  {pledgeIcons[index]}
                </svg>
                <div>
                  <h3>{pledge.title}</h3>
                  <p>{pledge.body}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Four stories */}
        <section id="places" className="section">
          <div className="container">
            <header className="section-head" data-reveal>
              <p className="eyebrow">Places</p>
              <h2>Four ways to marry in Nepal</h2>
              <p className="lead">
                Choose a place for the vows and a place for the celebration. Some couples want both in one village. Others say their vows at
                sunrise among the peaks and come down to the feast.
              </p>
            </header>

            <div className="stories">
              {stories.map((story, index) => (
                <article key={story.id} id={story.id} className={`story${index % 2 ? " story-flip" : ""}`} data-reveal>
                  <div className="story-media">
                    <div className="frame">
                      <Photo photo={photos[story.photo]} sizes="(min-width: 960px) 50vw, 100vw" />
                    </div>
                    <span className="story-badge">{story.party}</span>
                  </div>
                  <div className="story-text">
                    <p className="kicker">
                      <span className="kicker-no">0{index + 1}</span>
                      {story.kicker}
                    </p>
                    <h3>{story.title}</h3>
                    <p className="story-line">{story.line}</p>
                    <blockquote>{story.story}</blockquote>
                    <ul className="chips" aria-label="Places">
                      {story.places.map((place) => (
                        <li key={place}>{place}</li>
                      ))}
                    </ul>
                    <a href="#packages" className="text-link">
                      See packages for this <Arrow />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Packages */}
        <section id="packages" className="section section-night">
          <div className="container">
            <header className="section-head section-head-row" data-reveal>
              <div>
                <p className="eyebrow eyebrow-light">Packages</p>
                <h2>One price, with everything in it</h2>
              </div>
              <p className="lead">
                Each package is a whole wedding: the place, the ceremony, the team, the food, your guests&rsquo; rooms and the people who run
                the days.
              </p>
            </header>

            <div className="package-grid">
              {packages.map((pkg) => (
                <article key={pkg.no} className={`package${pkg.popular ? " is-popular" : ""}`} data-reveal>
                  <div className="package-media">
                    <Photo photo={photos[pkg.photo]} sizes="(min-width: 960px) 33vw, 100vw" showBrief={false} />
                    <span className="package-no">{pkg.no}</span>
                    {pkg.popular ? <span className="tag">Popular</span> : null}
                  </div>
                  <div className="package-body">
                    <h3>{pkg.name}</h3>
                    <p className="package-place">{pkg.place}</p>
                    <dl className="package-meta">
                      <div>
                        <dt>Guests</dt>
                        <dd>{pkg.guests}</dd>
                      </div>
                      <div>
                        <dt>Best months</dt>
                        <dd>{pkg.months}</dd>
                      </div>
                    </dl>
                    <ul className="includes">
                      {pkg.includes.map((item) => (
                        <li key={item}>
                          <Check />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <div className="package-foot">
                      <p className="price">
                        <span className="price-note">{pkg.priceNote}</span>
                        <span className="price-value">{pkg.price}</span>
                      </p>
                      <a href="#enquire" className="btn btn-dark btn-small">
                        Ask about this
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <p className="fine-print fine-print-light">{packagesNote}</p>
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="section">
          <div className="container">
            <header className="section-head section-head-center" data-reveal>
              <p className="eyebrow">How it works</p>
              <h2>Four steps from here to the mountains</h2>
            </header>
            <ol className="steps">
              {steps.map((step, index) => (
                <li key={step.title} className="step" data-reveal>
                  <span className="step-no" aria-hidden="true">
                    {index + 1}
                  </span>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Who it is for */}
        <section className="audience">
          <div className="container audience-row" data-reveal>
            <h2>{audience.title}</h2>
            <div>
              <p>{audience.body}</p>
              <a href="#packages" className="btn btn-dark">
                Browse packages
              </a>
            </div>
          </div>
        </section>

        {/* Why Nepal */}
        <section id="why-nepal" className="section">
          <div className="container">
            <header className="section-head" data-reveal>
              <p className="eyebrow">Why Nepal</p>
              <h2>{whyNepal.title}</h2>
              <p className="lead">{whyNepal.intro}</p>
            </header>
            <div className="why-grid">
              {whyNepal.items.map((item) => (
                <article key={item.title} className="why-card" data-reveal>
                  <div className="why-media">
                    <Photo photo={photos[item.photo]} sizes="(min-width: 960px) 50vw, 100vw" />
                  </div>
                  <div className="why-body">
                    <p className="why-date">{item.date}</p>
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                    <a href={item.source.href} className="text-link" target="_blank" rel="noopener noreferrer">
                      Read more at {item.source.label} <Arrow />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Comparison */}
        <section id="compare" className="section section-sand">
          <div className="container">
            <header className="section-head section-head-center" data-reveal>
              <p className="eyebrow">The difference</p>
              <h2>{compare.title}</h2>
            </header>
            <div className="compare" role="table" aria-label={compare.title} data-reveal>
              <div className="compare-row compare-head" role="row">
                <span role="columnheader" className="sr-only">
                  What has to be done
                </span>
                <span role="columnheader" className="compare-col-theirs">
                  {compare.theirs}
                </span>
                <span role="columnheader" className="compare-col-ours">
                  <Mark size={22} /> {compare.ours}
                </span>
              </div>
              {compare.rows.map((row) => (
                <div key={row.topic} className="compare-row" role="row">
                  <span role="rowheader" className="compare-topic">
                    {row.topic}
                  </span>
                  <span role="cell" className="compare-theirs" data-label={compare.theirs}>
                    {row.theirs}
                  </span>
                  <span role="cell" className="compare-ours" data-label={compare.ours}>
                    <Check />
                    {row.ours}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Questions */}
        <section id="questions" className="section">
          <div className="container faq-row">
            <header className="section-head" data-reveal>
              <p className="eyebrow">Questions</p>
              <h2>What couples ask first</h2>
              <p className="lead">If yours is not here, ask it on a call. There is no charge and no commitment.</p>
              <a href="#enquire" className="btn btn-dark">
                Book a free video call
              </a>
            </header>
            <div className="faq" data-reveal>
              {faqs.map((item) => (
                <details key={item.q}>
                  <summary>
                    <span>{item.q}</span>
                    <span className="faq-icon" aria-hidden="true" />
                  </summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Closing */}
        <section id="enquire" className="closing">
          <div className="closing-media">
            <Photo photo={photos.closing} showBrief={false} />
          </div>
          <div className="closing-shade" aria-hidden="true" />
          <div className="container closing-row">
            <div className="closing-text" data-reveal>
              <p className="eyebrow eyebrow-light">Begin</p>
              <h2>{closing.title}</h2>
              <p>{closing.body}</p>
              <ul className="closing-points">
                <li>
                  <Check /> A reply within one working day
                </li>
                <li>
                  <Check /> Calls in your own time zone
                </li>
                <li>
                  <Check /> An itemised quote with a fixed total
                </li>
              </ul>
            </div>
            <div data-reveal>
              <Enquiry />
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-grid">
          <div className="footer-brand">
            <a href="#top" className="logo">
              <Mark />
              <span className="logo-word">{brand.name}</span>
            </a>
            <p>{footer.blurb}</p>
          </div>
          <nav aria-label="Footer">
            <h3>Explore</h3>
            {nav.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
          <div>
            <h3>The four ways</h3>
            {stories.map((story) => (
              <a key={story.id} href={`#${story.id}`}>
                {story.kicker}
              </a>
            ))}
          </div>
          <div>
            <h3>Where we are</h3>
            <p>{footer.offices}</p>
            <a href="#enquire">Book a call</a>
          </div>
        </div>
        <div className="container">
          <div className="footer-base">
            <p>
              &copy; 2026 {brand.name}. {brand.descriptor}.
            </p>
            <p>Artwork on this page is our own. Photographs are added as each place is filmed.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
