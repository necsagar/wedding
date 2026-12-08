import type { Metadata } from "next";
import { BookingTerms } from "@/components/BookingTerms";
import { EnquirySection } from "@/components/EnquirySection";
import { two } from "@/components/Icons";
import { PackageCard } from "@/components/PackageCard";
import { Photo } from "@/components/Photo";
import { categories, packages, packagesIn } from "@/content/packages";
import { brand, packagesNote, photos } from "@/content/site";

export const metadata: Metadata = {
  title: `Wedding packages in Nepal: ${brand.name}`,
  description:
    "Fixed-price wedding packages in five kinds of place: the high Himalaya, mountain and Tharu villages, places of pilgrimage, royal courtyards and hilltop resorts.",
};

const words = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen", "twenty"];
const inWords = (n: number) => words[n] ?? String(n);
const capital = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

export default function PackagesPage() {
  return (
    <main id="main">
      <section className="page-hero">
        <div className="page-hero-media media">
          <Photo photo={photos.whyEverest} priority sizes="100vw" />
        </div>
        <div className="page-hero-shade" aria-hidden="true" />
        <div className="container page-hero-inner">
          <p className="eyebrow eyebrow-light">Packages</p>
          <h1 className="page-title">
            {capital(inWords(packages.length))} weddings, <em>{inWords(categories.length)} kinds of place</em>
          </h1>
          <p className="hero-sub">
            Every package is a whole wedding at one price: the place, the ceremony, the team, the food, the rooms and
            every transfer. Open one to see it day by day.
          </p>
          <nav className="cat-nav" aria-label="Kinds of place">
            {categories.map((category, i) => (
              <a key={category.id} href={`#${category.id}`}>
                <span className="cat-nav-no">{two(i + 1)}</span>
                <span className="cat-nav-name">{category.label}</span>
                <span className="cat-nav-count">{packagesIn(category.id).length} packages</span>
              </a>
            ))}
          </nav>
        </div>
      </section>

      {categories.map((category, i) => {
        const list = packagesIn(category.id);
        return (
          <section key={category.id} className="cat" id={category.id} aria-labelledby={`${category.id}-title`}>
            <div className={`cat-banner${category.side === "right" ? " cat-banner-right" : ""}`}>
              <div className="cat-banner-media media">
                <Photo photo={photos[category.photo]} sizes="100vw" />
              </div>
              <div className="cat-banner-shade" aria-hidden="true" />
              <div className="container cat-banner-inner">
                <div className="cat-banner-text" data-reveal>
                  <p className="chapter-no">
                    {two(i + 1)}
                    <span> / {two(categories.length)}</span>
                  </p>
                  <p className="eyebrow eyebrow-light">{category.label}</p>
                  <h2 id={`${category.id}-title`}>{category.title}</h2>
                  <p className="cat-line">{category.line}</p>
                  <p className="cat-party">
                    {category.party} · {list.length} packages
                  </p>
                </div>
              </div>
            </div>
            <div className="container">
              <div className={`package-grid cat-grid cat-grid-${Math.min(list.length, 4)}`}>
                {list.map((pkg, n) => (
                  <PackageCard key={pkg.slug} pkg={pkg} index={n} showCategory={false} />
                ))}
              </div>
            </div>
          </section>
        );
      })}

      <div className="container">
        <p className="fine cat-note" data-reveal>
          {packagesNote} Packages marked “Permission first” are at living sacred or heritage sites, and we confirm the
          site’s consent before we take a booking.
        </p>
      </div>

      <BookingTerms />

      <EnquirySection
        photo={photos.closing}
        title={
          <>
            Not sure which one? Start with <em>one call</em>
          </>
        }
        body="Tell us who is coming and what you picture. We will suggest the place and the package, and send a fixed quote."
      />
    </main>
  );
}
