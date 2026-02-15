import type { NextConfig } from "next";
import fs from "fs";
import path from "path";

const nextConfig: NextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  webpack: (config, { isServer }) => {
    const definesPath = path.resolve(process.cwd(), "defines.json");
    const defines = JSON.parse(fs.readFileSync(definesPath, "utf-8"));

    config.module.rules.push({
      test: /\.(tsx|ts|js|jsx)$/,
      include: path.resolve(__dirname, "src"),
      use: [
        {
          loader: path.resolve(__dirname, "insane-loader.js"),
          options: { defines },
        },
      ],
    });

    return config;
  },
};

export default nextConfig;
