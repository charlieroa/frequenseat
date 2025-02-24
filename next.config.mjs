/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  images: {
    domains: ['cdn.sanity.io'], // Agrega el dominio de las imágenes externas
  },
};

export default nextConfig;