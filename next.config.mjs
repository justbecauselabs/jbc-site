/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "tote.fyi" },
      { protocol: "https", hostname: "dreamwithremi.com" },
      { protocol: "https", hostname: "greensgolf.app" },
    ],
  },
  async redirects() {
    return [
      { source: "/remi/privacy", destination: "https://dreamwithremi.com/privacy", permanent: false },
      { source: "/remi/terms", destination: "https://dreamwithremi.com/terms", permanent: false },
    ];
  },
};

export default nextConfig;
