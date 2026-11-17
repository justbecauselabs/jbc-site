/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: "/remi/privacy", destination: "https://dreamwithremi.com/privacy", permanent: false },
      { source: "/remi/terms", destination: "https://dreamwithremi.com/terms", permanent: false },
    ];
  },
};

export default nextConfig;
