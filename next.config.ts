import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // GitHub profile pictures shown in the header
    remotePatterns: [{ protocol: "https", hostname: "avatars.githubusercontent.com" }],
  },
};

export default nextConfig;
