import Link from "next/link";
import type { Photo as PhotoData } from "@/content/site";
import { brand, footer, nav, photos } from "@/content/site";
import { Arrow } from "./Icons";
import { Mark } from "./Mark";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" className="logo" aria-label={`${brand.name}, home`}>
              <Mark />
              <span className="logo-word">{brand.name}</span>
            </Link>
            <p>{footer.blurb}</p>
          </div>
          <nav aria-label="Footer">
            <h3>Explore</h3>
            <ul>
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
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
            Photographs are from Wikimedia Commons, used under the Creative Commons licence shown beside each one. They
            have been cropped and resized, and stay under the same licence.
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
  );
}
