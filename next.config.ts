import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    env: {
    APP_APIURL: process.env.APP_APIURL,
  },

  /* config options here */
};

export default nextConfig;
