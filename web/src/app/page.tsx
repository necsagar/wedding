import { Enquiry } from "@/components/Enquiry";
import { Header } from "@/components/Header";
import { Mark } from "@/components/Mark";
import { Photo } from "@/components/Photo";
import { RevealInit } from "@/components/RevealInit";
import { SearchBar } from "@/components/SearchBar";
import type { Photo as PhotoData } from "@/content/site";
import {
  brand,
  closing,
  compare,
  faqs,
  footer,
  hero,
  manifesto,
  nav,
  packages,
  packagesNote,
  photos,
  placeBand,
  pledges,
  steps,
  stories,
  whyNepal,
} from "@/content/site";

function Arrow() {
  return (
    <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true" className="arrow">
      <path d="M4 10h11M11 5.500 15.500 10 11 14.500" fill="none" stroke="currentColor" strokeWidth="1.600" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Tick() {
  return (
    <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" className="tick">
      <circle cx="10" cy="10" r="10" fill="currentColor" />
      <path d="M6 10.400l2.600 2.600L14 7.600" fill="none" stroke="var(--ink)" strokeWidth="1.800" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const two = (n: number) => String(n).padStart(2, "0");

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header />
      <RevealInit />

      <main id="main">
        {/* First screen */}
        <section className="hero" id="top">
          <div className="hero-media media">
            <Photo photo={photos.hero} priority showBrief={false} />
          </div>
          <div className="hero-shade" aria-hidden="true" />
          <div className="container hero-inner">
            <p className="eyebrow eyebrow-light hero-eyebrow">{hero.eyebrow}</p>
            <h1 className="hero-title">
              <span>{hero.titleLead}</span> <em>{hero.titleAccent}</em>
            </h1>
            <div className="hero-foot">
              <p className="hero-sub">{hero.sub}</p>
              <div className="hero-actions">
                <a href={hero.primary.href} className="btn btn-primary">
                  {hero.primary.label}
                  <Arrow />
                </a>
                <a href={hero.secondary.href} className="btn btn-ghost">
                  {hero.secondary.label}
                </a>
              </div>
            </div>
            <SearchBar />
          </div>
        </section>

        {/* Moving band of place names */}
        <div className="band" aria-hidden="true">
          <div className="band-track">
            {[0, 1].map((copy) => (
              <ul key={copy}>
                {placeBand.map((place) => (
                  <li key={place}>{place}</li>
                ))}
              </ul>
            ))}
          </div>
        </div>

        {/* What we promise */}
        <section className="manifesto">
          <div className="container">
            <p className="eyebrow" data-reveal>
              {manifesto.eyebrow}
            </p>
            <p className="statement" data-reveal>
              {manifesto.lead} <span>{manifesto.rest}</span>
            </p>
            <ul className="pledges">
              {pledges.map((pledge, i) => (
                <li key={pledge.title} data-reveal style={{ transitionDelay: `${i * 70}ms` }}>
                  <span className="pledge-no">{two(i + 1)}</span>
                  <h3>{pledge.title}</h3>
                  <p>{pledge.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* The four ways, one full screen each */}
        <section className="ways" id="places" aria-labelledby="ways-title">
          <div className="container ways-head">
            <p className="eyebrow" data-reveal>
              Places
            </p>
            <h2 id="ways-title" className="display" data-reveal>
              Four ways to marry <em>in Nepal</em>
            </h2>
            <p className="lead" data-reveal>
              Each kind of place gives a different wedding. Start with the one that sounds like you.
            </p>
          </div>

          <div className="chapters">
            {stories.map((story, i) => (
              <article key={story.id} id={story.id} className={`chapter${story.side === "right" ? " chapter-right" : ""}`}>
                <div className="chapter-media media">
                  <Photo photo={photos[story.photo]} sizes="100vw" />
                </div>
                <div className="chapter-shade" aria-hidden="true" />
                <div className="container chapter-inner">
                  <div className="chapter-text">
                    <p className="chapter-no">
                      {two(i + 1)}
                      <span> / {two(stories.length)}</span>
                    </p>
                    <p className="eyebrow eyebrow-light">{story.kicker}</p>
                    <h3>{story.title}</h3>
                    <p className="chapter-story">{story.story}</p>
                    <ul className="chapter-places" aria-label="Places">
                      {story.places.map((place) => (
                        <li key={place}>{place}</li>
                      ))}
                    </ul>
                    <div className="chapter-foot">
                      <span>{story.party}</span>
                      <a href="#packages" className="link link-light">
                        See packages
                        <Arrow />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Packages */}
        <section className="packages" id="packages" aria-labelledby="packages-title">
          <div className="container">
            <div className="split-head">
              <div>
                <p className="eyebrow" data-reveal>
                  Packages
                </p>
                <h2 id="packages-title" className="display" data-reveal>
                  One price, with <em>everything</em> in it
                </h2>
              </div>
              <p className="lead" data-reveal>
                Each package is a whole wedding: the place, the ceremony, the team, the food, your guests’ rooms and every
                transfer.
              </p>
            </div>

            <div className="package-grid">
              {packages.map((pkg, i) => (
                <article key={pkg.no} className="package" data-reveal style={{ transitionDelay: `${i * 90}ms` }}>
                  <div className="package-media media">
                    <Photo photo={photos[pkg.photo]} sizes="(min-width: 960px) 33vw, 100vw" showBrief={false} />
                    <div className="package-shade" aria-hidden="true" />
                    <div className="package-top">
                      <span className="package-no">{pkg.no}</span>
                      {pkg.popular ? <span className="tag">Most asked for</span> : null}
                    </div>
                    <div className="package-title">
                      <p>{pkg.place}</p>
                      <h3>{pkg.name}</h3>
                    </div>
                  </div>
                  <div className="package-body">
                    <div className="package-price">
                      <strong>{pkg.price}</strong>
                      <span>{pkg.priceNote}</span>
                    </div>
                    <p className="package-meta">
                      {pkg.guests} · {pkg.months}
                    </p>
                    <ul className="package-list">
                      {pkg.includes.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    <a href="#enquire" className="link">
                      Ask about this package
                      <Arrow />
                    </a>
                  </div>
                </article>
              ))}
            </div>
            <p className="fine" data-reveal>
              {packagesNote}
            </p>
          </div>
        </section>

        {/* How it works */}
        <section className="how" id="how" aria-labelledby="how-title">
          <div className="container">
            <div className="split-head">
              <div>
                <p className="eyebrow eyebrow-light" data-reveal>
                  How it works
                </p>
                <h2 id="how-title" className="display" data-reveal>
                  Four steps, and <em>one person</em> beside you
                </h2>
              </div>
            </div>
            <ol className="steps">
              {steps.map((step, i) => (
                <li key={step.title} data-reveal style={{ transitionDelay: `${i * 80}ms` }}>
                  <span className="step-no" aria-hidden="true">
                    {i + 1}
                  </span>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Why Nepal */}
        <section className="why" id="why-nepal" aria-labelledby="why-title">
          <div className="container">
            <div className="split-head">
              <div>
                <p className="eyebrow" data-reveal>
                  Why Nepal
                </p>
                <h2 id="why-title" className="display" data-reveal>
                  Two weddings that showed what Nepal <em>can be</em>
                </h2>
              </div>
              <p className="lead" data-reveal>
                {whyNepal.intro}
              </p>
            </div>

            <div className="features">
              {whyNepal.items.map((item, i) => (
                <article key={item.title} className={`feature${i % 2 ? " feature-flip" : ""}`}>
                  <div className="feature-media media" data-reveal>
                    <Photo photo={photos[item.photo]} sizes="(min-width: 960px) 58vw, 100vw" />
                  </div>
                  <div className="feature-text" data-reveal>
                    <p className="feature-date">{item.date}</p>
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                    <a href={item.source.href} className="link" target="_blank" rel="noopener noreferrer">
                      Source: {item.source.label}
                      <Arrow />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Comparison */}
        <section className="compare" id="compare" aria-labelledby="compare-title">
          <div className="container">
            <div className="compare-head">
              <p className="eyebrow" data-reveal>
                The difference
              </p>
              <h2 id="compare-title" className="display" data-reveal>
                Planning it yourself, or planning <em>with us</em>
              </h2>
            </div>
            <div className="compare-table" data-reveal>
              <div className="compare-labels" aria-hidden="true">
                <span />
                <span>{compare.theirs}</span>
                <span className="compare-labels-ours">{compare.ours}</span>
              </div>
              <ul>
                {compare.rows.map((row) => (
                  <li key={row.topic} className="compare-row">
                    <h3>{row.topic}</h3>
                    <p className="compare-theirs">
                      <span className="compare-label">{compare.theirs}: </span>
                      {row.theirs}
                    </p>
                    <p className="compare-ours">
                      <Tick />
                      <span>
                        <span className="compare-label">{compare.ours}: </span>
                        {row.ours}
                      </span>
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Questions */}
        <section className="questions" id="questions" aria-labelledby="questions-title">
          <div className="container questions-grid">
            <div className="questions-head">
              <p className="eyebrow" data-reveal>
                Questions
              </p>
              <h2 id="questions-title" className="display" data-reveal>
                Asked <em>before</em> the first call
              </h2>
              <p className="lead" data-reveal>
                If yours is not here, ask it on the call. There is no charge and nothing to sign.
              </p>
              <a href="#enquire" className="btn btn-dark" data-reveal>
                Book a free video call
                <Arrow />
              </a>
            </div>
            <div className="faq" data-reveal>
              {faqs.map((faq, i) => (
                <details key={faq.q} open={i === 0}>
                  <summary>
                    <span>{faq.q}</span>
                    <span className="faq-icon" aria-hidden="true" />
                  </summary>
                  <p>{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Enquiry */}
        <section className="closing" id="enquire" aria-labelledby="closing-title">
          <div className="closing-media media">
            <Photo photo={photos.closing} sizes="100vw" showBrief={false} />
          </div>
          <div className="closing-shade" aria-hidden="true" />
          <div className="container closing-grid">
            <div className="closing-text" data-reveal>
              <p className="eyebrow eyebrow-light">Start here</p>
              <h2 id="closing-title" className="display">
                Your wedding in the Himalaya starts with <em>one call</em>
              </h2>
              <p className="lead">{closing.body}</p>
            </div>
            <div data-reveal>
              <Enquiry />
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <a href="#top" className="logo" aria-label={`${brand.name}, back to top`}>
                <Mark />
                <span className="logo-word">{brand.name}</span>
              </a>
              <p>{footer.blurb}</p>
            </div>
            <nav aria-label="Footer">
              <h3>Explore</h3>
              <ul>
                {nav.map((item) => (
                  <li key={item.href}>
                    <a href={item.href}>{item.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
            <div>
              <h3>Where we are</h3>
              <p>{footer.offices}</p>
              <a href="#enquire" className="link link-light">
                Book a free video call
                <Arrow />
              </a>
            </div>
          </div>
        </div>
        <div className="container">
          <details className="credits">
            <summary>Photo credits</summary>
            <p>
              Photographs are from Wikimedia Commons, used under the Creative Commons licence shown beside each one.
              They have been cropped and resized, and stay under the same licence.
            </p>
            <ul>
              {Object.values(photos).map((photo: PhotoData) =>
                photo.credit ? (
                  <li key={photo.credit.source}>
                    <a href={photo.credit.source} target="_blank" rel="noopener noreferrer">
                      {photo.brief}
                    </a>{" "}
                    by {photo.credit.author},{" "}
                    <a href={photo.credit.licenseUrl} target="_blank" rel="noopener noreferrer">
                      {photo.credit.license}
                    </a>
                  </li>
                ) : null,
              )}
            </ul>
          </details>
        </div>
        <p className="footer-word" aria-hidden="true">
          {brand.name}
        </p>
        <div className="container footer-base">
          <p>
            © 2026 {brand.name}. {brand.descriptor}.
          </p>
          <p>Prices shown are indicative until your quote is issued.</p>
        </div>
      </footer>
    </>
  );
}
