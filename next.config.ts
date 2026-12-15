import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
	/* config options here */
	reactCompiler: true,
	cacheComponents: true,
	async redirects() {
		// Serve the site from one host only, so Google indexes www and not a duplicate
		return ['pardonsareus.ca', 'pardons.vercel.app'].map((host) => ({
			source: '/:path*',
			has: [{ type: 'host' as const, value: host }],
			destination: 'https://www.pardonsareus.ca/:path*',
			permanent: true,
		}))
	},
}

export default nextConfig
