import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.join(__dirname),
  devIndicators: false,
  serverExternalPackages: ["msedge-tts", "mongodb", "nodemailer"],
  async redirects() {
    return [{ source: "/quiz", destination: "/quiz/welcome", permanent: false }];
  },
};

export default nextConfig;
