
/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/lp/video-editing-course-ahmedabad",
        destination: "/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
