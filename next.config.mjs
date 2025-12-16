/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  // Optional: Change the output directory from 'out' to 'dist'
  // distDir: 'dist',
};

export default nextConfig;
