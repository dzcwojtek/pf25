import type { NextConfig } from "next";

const config: NextConfig = {
  async redirects() {
    // Webflow linked the logo to /home
    return [{ source: "/home", destination: "/", permanent: true }];
  },
};

export default config;
