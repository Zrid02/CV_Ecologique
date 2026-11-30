/** @type {import('next').NextConfig} */
const basePath = process.env.GITHUB_PAGES === "true" ? "/CV_Ecologique" : ""

const nextConfig = {
  output: "export",
  basePath,
  // L'optimiseur d'images de Next demande un serveur : on reste sur des fichiers statiques.
  images: { unoptimized: true },
}

module.exports = nextConfig
