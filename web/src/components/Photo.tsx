import Image from "next/image";
import type { Photo as PhotoData } from "@/content/site";
import { Scene } from "./Scene";

// Shows the licensed photograph when one is in place, and our own artwork until then.
export function Photo({
  photo,
  sizes = "100vw",
  priority = false,
  showBrief = true,
}: {
  photo: PhotoData;
  sizes?: string;
  priority?: boolean;
  showBrief?: boolean;
}) {
  if (photo.src) {
    return (
      <>
        <Image src={photo.src} alt={photo.alt} fill sizes={sizes} priority={priority} className="photo-img" />
        {photo.credit ? <span className="photo-credit">{photo.credit}</span> : null}
      </>
    );
  }
  return (
    <>
      <Scene kind={photo.scene} label={photo.alt} tone={photo.tone} flip={photo.flip} crop={photo.crop} />
      {showBrief ? <span className="photo-brief">Illustration. Photograph to come: {photo.brief}</span> : null}
    </>
  );
}
