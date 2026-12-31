/** @type {import('next').NextConfig} */
const nextConfig = {
  redirects() {
    return [
      {
        // Legacy URL supplied during the website migration.
        source: "/contact.html",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/team.html",
        destination: "/our-team",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
