import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // 90 is used for the For people hero art (flat pastel background shows banding at the default 75).
  images: { qualities: [75, 90] },
};

export default nextConfig;
