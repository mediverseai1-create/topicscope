/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  redirects: async () => [
    { source: "/:path*", has: [{ type: "host", value: "www.topicscope.space" }], destination: "https://topicscope.space/:path*", permanent: true },
    { source: "/contact", destination: "/support", permanent: false },
    { source: "/careers", destination: "/about", permanent: false },
  ],
};
export default nextConfig;
