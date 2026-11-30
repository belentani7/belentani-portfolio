/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  // Blog front matter is read from disk at build time; keep its Node parser external.
  serverExternalPackages: ["gray-matter"],
  images: { unoptimized: true },
};

module.exports = nextConfig;
