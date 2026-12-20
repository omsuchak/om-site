/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ["three"],
  async redirects() {
    return [
      { source: "/essays", destination: "/notebook", permanent: false },
      { source: "/essays/:slug", destination: "/notebook/:slug", permanent: false },
    ];
  },
};

export default nextConfig;
