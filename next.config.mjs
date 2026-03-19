/** @type {import('next').NextConfig} */
import withPlaiceholder from '@plaiceholder/next';
const nextConfig = {
  images: {
    domains: ["res.cloudinary.com","encrypted-tbn0.gstatic.com"],
  },
};

export default nextConfig;
