import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* The R&D page moved from /innovation (Dec amend): keep old links working. */
  async redirects() {
    return [
      { source: "/:locale(en|ar)/innovation", destination: "/:locale/research-and-development", permanent: true },
      { source: "/innovation", destination: "/research-and-development", permanent: true },
    ];
  },
};

export default nextConfig;
