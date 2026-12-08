import type { ReactNode } from "react";
import type { Photo as PhotoData } from "@/content/site";
import { Enquiry } from "./Enquiry";
import { Photo } from "./Photo";

// The last section of every page: a photograph, a few words and the enquiry form.
export function EnquirySection({
  photo,
  title,
  body,
  packageName,
}: {
  photo: PhotoData;
  title: ReactNode;
  body: string;
  /** Named on the form when the visitor is on a package's own page. */
  packageName?: string;
}) {
  return (
    <section className="closing" id="enquire" aria-labelledby="closing-title">
      <div className="closing-media media">
        <Photo photo={photo} sizes="100vw" showBrief={false} />
      </div>
      <div className="closing-shade" aria-hidden="true" />
      <div className="container closing-grid">
        <div className="closing-text" data-reveal>
          <p className="eyebrow eyebrow-light">Start here</p>
          <h2 id="closing-title" className="display">
            {title}
          </h2>
          <p className="lead">{body}</p>
        </div>
        <div data-reveal>
          <Enquiry packageName={packageName} />
        </div>
      </div>
    </section>
  );
}
