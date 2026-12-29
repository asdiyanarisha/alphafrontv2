import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    // The image optimizer needs a server, which a static export does not have.
    unoptimized: true,
  },
};

export default nextConfig;
