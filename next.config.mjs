/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true,
  async redirects() {
    return [{ source: '/', destination: '/lp/video-editing-course-ahmedabad/', permanent: false }];
  },
};

export default nextConfig;
