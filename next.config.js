/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  // L'optimiseur d'images de Next demande un serveur : on reste sur des fichiers statiques.
  images: { unoptimized: true },
}

module.exports = nextConfig
