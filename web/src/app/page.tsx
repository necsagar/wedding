import Link from "next/link";
import { EnquirySection } from "@/components/EnquirySection";
import { Arrow, Tick, two } from "@/components/Icons";
import { PackageCard } from "@/components/PackageCard";
import { Photo } from "@/components/Photo";
import { SearchBar } from "@/components/SearchBar";
import { categories, featuredPackages, packages } from "@/content/packages";
import { closing, compare, faqs, hero, manifesto, packagesNote, photos, placeBand, pledges, steps, whyNepal } from "@/content/site";

export default function Home() {
  return (
    <>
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
                <Link href={hero.primary.href} className="btn btn-primary">
                  {hero.primary.label}
                  <Arrow />
                </Link>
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

        {/* The five ways, one full screen each */}
        <section className="ways" id="places" aria-labelledby="ways-title">
          <div className="container ways-head">
            <p className="eyebrow" data-reveal>
              Places
            </p>
            <h2 id="ways-title" className="display" data-reveal>
              Five ways to marry <em>in Nepal</em>
            </h2>
            <p className="lead" data-reveal>
              Each kind of place gives a different wedding. Start with the one that sounds like you.
            </p>
          </div>

          <div className="chapters">
            {categories.map((category, i) => (
              <article key={category.id} id={`way-${category.id}`} className={`chapter${category.side === "right" ? " chapter-right" : ""}`}>
                <div className="chapter-media media">
                  <Photo photo={photos[category.photo]} sizes="100vw" />
                </div>
                <div className="chapter-shade" aria-hidden="true" />
                <div className="container chapter-inner">
                  <div className="chapter-text">
                    <p className="chapter-no">
                      {two(i + 1)}
                      <span> / {two(categories.length)}</span>
                    </p>
                    <p className="eyebrow eyebrow-light">{category.label}</p>
                    <h3>{category.title}</h3>
                    <p className="chapter-story">{category.story}</p>
                    <ul className="chapter-places" aria-label="Places">
                      {category.places.map((place) => (
                        <li key={place}>{place}</li>
                      ))}
                    </ul>
                    <div className="chapter-foot">
                      <span>{category.party}</span>
                      <Link href={`/packages#${category.id}`} className="link link-light">
                        See the packages
                        <Arrow />
                      </Link>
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
                transfer. Open one to see it day by day.
              </p>
            </div>

            <div className="package-grid">
              {featuredPackages.map((pkg, i) => (
                <PackageCard key={pkg.slug} pkg={pkg} index={i} />
              ))}
            </div>
            <div className="packages-foot" data-reveal>
              <p className="fine">{packagesNote}</p>
              <Link href="/packages" className="btn btn-dark">
                See all {packages.length} packages
                <Arrow />
              </Link>
            </div>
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

        <EnquirySection
          photo={photos.closing}
          title={
            <>
              Your wedding in the Himalaya starts with <em>one call</em>
            </>
          }
          body={closing.body}
        />
      </main>

    </>
  );
}
