/** @type {import('next').NextConfig} */
module.exports = {
  reactStrictMode: true,
  async redirects() {
    const production = 'the-flex-pms|the-flex-extension|homely|limestays|westholidays'
    return [
      { source: `/works/:slug(${production})`, destination: '/#experience', permanent: false },
      { source: '/works/:path*', destination: '/#systems', permanent: false },
      { source: '/wallpapers/:path*', destination: '/', permanent: false }
    ]
  }
}
