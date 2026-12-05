// The site is a static export served by Vercel from the domain root,
// so no basePath is needed and paths like /icons/samu.svg work as written.
const nextConfig = {
  reactStrictMode: true,
  output: "export",
};

module.exports = nextConfig;
