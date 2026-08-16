import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: '/index.php',
        destination: '/',
        permanent: true,
      },
      {
        source: '/about-us.php',
        destination: '/about-us',
        permanent: true,
      },
      {
        source: '/contact-us.php',
        destination: '/contact-us',
        permanent: true,
      },
      {
        source: '/gallery.php',
        destination: '/gallery',
        permanent: true,
      },
      {
        source: '/blogs.php',
        destination: '/blogs',
        permanent: true,
      },
      {
        source: '/reviews.php',
        destination: '/reviews',
        permanent: true,
      },
      {
        source: '/book-now.php',
        destination: '/book-now',
        permanent: true,
      },
      {
        source: '/blogs/:slug.php',
        destination: '/blogs/:slug',
        permanent: true,
      },
      {
        source: '/services/:slug.php',
        destination: '/services/:slug',
        permanent: true,
      },
      {
        source: '/admin/view-messages.php',
        destination: '/admin/view-messages',
        permanent: true,
      }
    ];
  },
};

export default nextConfig;
