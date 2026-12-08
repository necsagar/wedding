import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookingTerms } from "@/components/BookingTerms";
import { EnquirySection } from "@/components/EnquirySection";
import { Arrow, Tick, two } from "@/components/Icons";
import { PackageCard } from "@/components/PackageCard";
import { Photo } from "@/components/Photo";
import { categoryById, notIncluded, packageBySlug, packages, packagesIn } from "@/content/packages";
import { brand, photos } from "@/content/site";

export function generateStaticParams() {
  return packages.map((pkg) => ({ slug: pkg.slug }));
}

export async function generateMetadata({ params }: PageProps<"/packages/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const pkg = packageBySlug(slug);
  if (!pkg) return {};
  return {
    title: `${pkg.name}, ${pkg.place}: ${brand.name}`,
    description: pkg.tagline,
  };
}

export default async function PackagePage({ params }: PageProps<"/packages/[slug]">) {
  const { slug } = await params;
  const pkg = packageBySlug(slug);
  if (!pkg) notFound();

  const category = categoryById(pkg.category);
  const facts = [
    { label: "Where", value: pkg.place },
    { label: "Guests", value: pkg.guests },
    { label: "Length", value: pkg.days },
    { label: "Season", value: pkg.months },
    { label: "Altitude", value: pkg.altitude },
  ];
  const gallery = pkg.gallery.map((key) => photos[key]);
  const sameKind = packagesIn(pkg.category).filter((other) => other.slug !== pkg.slug);
  const related = [...sameKind, ...packages.filter((other) => other.featured && other.category !== pkg.category)].slice(0, 3);
  const practical = [
    { title: "Getting there", body: pkg.gettingThere },
    { title: "Where you stay", body: pkg.stay },
    ...pkg.goodToKnow,
  ];

  return (
    <main id="main" className="pkg">
      <section className="pkg-hero">
        <div className="pkg-hero-media media">
          <Photo photo={photos[pkg.photo]} priority sizes="100vw" />
        </div>
        <div className="pkg-hero-shade" aria-hidden="true" />
        <div className="container pkg-hero-inner">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/packages">Packages</Link>
            <span aria-hidden="true">/</span>
            <Link href={`/packages#${category.id}`}>{category.label}</Link>
          </nav>
          <p className="eyebrow eyebrow-light">{pkg.region}</p>
          <h1 className="page-title">{pkg.name}</h1>
          <p className="hero-sub">{pkg.tagline}</p>
          <dl className="facts">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <nav className="pkg-nav" aria-label="On this page">
        <div className="container pkg-nav-row">
          <a href="#overview">Overview</a>
          <a href="#day-by-day">Day by day</a>
          <a href="#included">What is included</a>
          <a href="#good-to-know">Good to know</a>
          <a href="#package-questions">Questions</a>
        </div>
      </nav>

      <div className="container pkg-layout">
        <div className="pkg-main">
          <section id="overview" className="pkg-section" aria-label="Overview">
            <p className="eyebrow" data-reveal>
              {category.title}
            </p>
            <p className="pkg-story" data-reveal>
              {pkg.story}
            </p>
            <ol className="pkg-highlights">
              {pkg.highlights.map((item, i) => (
                <li key={item} data-reveal>
                  <span aria-hidden="true">{two(i + 1)}</span>
                  {item}
                </li>
              ))}
            </ol>
          </section>

          {gallery.length > 0 ? (
            <div className={`pkg-gallery pkg-gallery-${Math.min(gallery.length, 3)}`} aria-label="Photographs">
              {gallery.slice(0, 3).map((photo) => (
                <figure key={photo.brief} className="media" data-reveal>
                  <Photo photo={photo} sizes="(min-width: 1100px) 45vw, 100vw" />
                  <figcaption className="sr-only">{photo.brief}</figcaption>
                </figure>
              ))}
            </div>
          ) : null}

          <section id="day-by-day" className="pkg-section" aria-labelledby="days-title">
            <p className="eyebrow" data-reveal>
              Itinerary
            </p>
            <h2 id="days-title" className="display display-sm" data-reveal>
              Day <em>by day</em>
            </h2>
            <ol className="days">
              {pkg.itinerary.map((day) => (
                <li key={day.day} className="day" data-reveal>
                  <p className="day-no">{day.day}</p>
                  <div className="day-text">
                    <h3>{day.title}</h3>
                    <p>{day.body}</p>
                    {day.moments ? (
                      <ol className="moments" aria-label={`Timetable for ${day.day.toLowerCase()}`}>
                        {day.moments.map((moment) => (
                          <li key={moment.time + moment.text}>
                            <time>{moment.time}</time>
                            <span>{moment.text}</span>
                          </li>
                        ))}
                      </ol>
                    ) : null}
                  </div>
                </li>
              ))}
            </ol>
            <p className="fine" data-reveal>
              Times are a guide. Your coordinator sets the final timetable with you, around the light and the weather.
            </p>
          </section>

          <section id="included" className="pkg-section" aria-labelledby="included-title">
            <p className="eyebrow" data-reveal>
              The price covers
            </p>
            <h2 id="included-title" className="display display-sm" data-reveal>
              What is <em>included</em>
            </h2>
            <dl className="included">
              {pkg.included.map((group) => (
                <div key={group.group} data-reveal>
                  <dt>{group.group}</dt>
                  <dd>
                    <ul>
                      {group.items.map((item) => (
                        <li key={item}>
                          <Tick />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ))}
              <div className="included-not" data-reveal>
                <dt>Not included</dt>
                <dd>
                  <ul>
                    {notIncluded.map((item) => (
                      <li key={item}>
                        <span className="dash" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>

            <div className="choices">
              <div data-reveal>
                <h3>Ceremonies you can choose</h3>
                <ul>
                  {pkg.ceremonies.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div data-reveal>
                <h3>You can add</h3>
                <ul>
                  {pkg.extras.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </div>

        <aside className="pkg-aside" aria-label="Price and booking">
          <div className="pkg-box">
            {pkg.badge ? <p className="pkg-box-badge">{pkg.badge}</p> : null}
            <p className="pkg-box-price">
              <strong>{pkg.price}</strong>
              <span>{pkg.priceNote}</span>
            </p>
            <dl>
              {facts.slice(1).map((fact) => (
                <div key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
            <a href="#enquire" className="btn btn-primary btn-block">
              Ask about this package
              <Arrow />
            </a>
            <p className="pkg-box-note">
              Indicative price for the 2027 season. A free video call comes first, then a fixed quote that holds for 14
              days.
            </p>
          </div>
        </aside>
      </div>

      <section id="good-to-know" className="know" aria-labelledby="know-title">
        <div className="container">
          <p className="eyebrow eyebrow-light" data-reveal>
            Before you book
          </p>
          <h2 id="know-title" className="display display-sm" data-reveal>
            Good <em>to know</em>
          </h2>
          <ul className="know-grid">
            {practical.map((item) => (
              <li key={item.title} data-reveal>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <BookingTerms />

      <section className="questions" id="package-questions" aria-labelledby="package-questions-title">
        <div className="container questions-grid">
          <div className="questions-head">
            <p className="eyebrow" data-reveal>
              Questions
            </p>
            <h2 id="package-questions-title" className="display display-sm" data-reveal>
              Asked about <em>this package</em>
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
            {pkg.faqs.map((faq, i) => (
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

      <section className="packages related" aria-labelledby="related-title">
        <div className="container">
          <div className="split-head">
            <div>
              <p className="eyebrow" data-reveal>
                Keep looking
              </p>
              <h2 id="related-title" className="display display-sm" data-reveal>
                Other weddings <em>you may like</em>
              </h2>
            </div>
            <Link href="/packages" className="link" data-reveal>
              See all {packages.length} packages
              <Arrow />
            </Link>
          </div>
          <div className="package-grid">
            {related.map((other, i) => (
              <PackageCard key={other.slug} pkg={other} index={i} />
            ))}
          </div>
        </div>
      </section>

      <EnquirySection
        photo={photos[pkg.photo]}
        title={
          <>
            Ask about the <em>{pkg.name}</em>
          </>
        }
        body="Tell us your month and who is coming. We check the date, answer your questions on a free video call, and send a fixed quote."
        packageName={pkg.name}
      />

      <div className="pkg-bar">
        <p>
          <strong>{pkg.price}</strong>
          <span>{pkg.priceNote}</span>
        </p>
        <a href="#enquire" className="btn btn-primary btn-small">
          Ask about this package
        </a>
      </div>
    </main>
  );
}
