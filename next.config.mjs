/** @type {import('next').NextConfig} */
const nextConfig = {
  // Partial Prerendering: serve a cached shell (list + skeleton) instantly,
  // then stream the post content.
  cacheComponents: true,
  async redirects() {
    return [
      {
        source: "/",
        destination: "/news",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
