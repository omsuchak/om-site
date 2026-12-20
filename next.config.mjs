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
  async rewrites() {
    return [{ source: "/resume", destination: "/resume.pdf" }];
  },
  async headers() {
    const resumeHeaders = [
      { key: "Content-Type", value: "application/pdf" },
      {
        key: "Content-Disposition",
        value: 'inline; filename="Om Suchak - Resume.pdf"',
      },
      { key: "X-Robots-Tag", value: "noindex, nofollow" },
      { key: "Cache-Control", value: "public, max-age=0, must-revalidate" },
    ];
    return [
      { source: "/resume.pdf", headers: resumeHeaders },
      { source: "/resume", headers: resumeHeaders },
    ];
  },
};

export default nextConfig;
