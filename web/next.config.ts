import type { NextConfig } from "next";

// `npm run build:preview` writes a plain static copy of the site to /out for sharing a preview.
// Static export does not support cache components or partial prefetching, so they are off for that build only.
const isPreview = process.env.PREVIEW_EXPORT === "1";

const nextConfig: NextConfig = isPreview
  ? { output: "export", images: { unoptimized: true } }
  : { cacheComponents: true, partialPrefetching: true };

export default nextConfig;
