import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.join(__dirname),
  serverExternalPackages: ["msedge-tts", "mongodb"],
  async redirects() {
    return [{ source: "/quiz", destination: "/quiz/welcome", permanent: false }];
  },
};

export default nextConfig;
