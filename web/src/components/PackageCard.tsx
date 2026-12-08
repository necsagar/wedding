import Link from "next/link";
import type { Package } from "@/content/packages";
import { categoryById } from "@/content/packages";
import { photos } from "@/content/site";
import { Arrow } from "./Icons";
import { Photo } from "./Photo";

// One package as a picture with its name on it. The whole card opens the package's own page.
export function PackageCard({ pkg, index = 0, showCategory = true }: { pkg: Package; index?: number; showCategory?: boolean }) {
  return (
    <article className="package" data-reveal style={{ transitionDelay: `${(index % 3) * 90}ms` }}>
      <Link href={`/packages/${pkg.slug}`} className="package-card">
        <div className="package-media media">
          <Photo photo={photos[pkg.photo]} sizes="(min-width: 960px) 33vw, 82vw" showBrief={false} />
          <div className="package-shade" aria-hidden="true" />
          <div className="package-top">
            <span className="package-no">{showCategory ? categoryById(pkg.category).label : pkg.days}</span>
            {pkg.badge ? <span className="tag">{pkg.badge}</span> : null}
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
            {pkg.guests} · {pkg.days} · {pkg.months}
          </p>
          <p className="package-line">{pkg.tagline}</p>
          <span className="link">
            See the full package
            <Arrow />
          </span>
        </div>
      </Link>
    </article>
  );
}
