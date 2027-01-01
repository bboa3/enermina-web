import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Site 100% estático: `yarn build` gera a pasta `out/`, pronta para qualquer alojamento.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
