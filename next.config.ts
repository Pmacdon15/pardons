import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
	reactCompiler: true,
	cacheComponents: true,
	partialPrefetching: true,
	poweredByHeader: false,
	images: {
		formats: ['image/avif', 'image/webp'],
		minimumCacheTTL: 2678400,
	},
	experimental: {
		inlineCss: true,
		optimizePackageImports: [
			'@radix-ui/react-label',
			'@radix-ui/react-slot',
		],
	},
	async headers() {
		return [
			{
				source: '/(.*)',
				headers: [
					{
						key: 'X-Content-Type-Options',
						value: 'nosniff',
					},
					{
						key: 'Referrer-Policy',
						value: 'strict-origin-when-cross-origin',
					},
					{
						key: 'X-Frame-Options',
						value: 'DENY',
					},
					{
						key: 'Permissions-Policy',
						value: 'camera=(), microphone=(), geolocation=()',
					},
				],
			},
			{
				source: '/:path*.(png|webp|avif|svg|ico)',
				headers: [
					{
						key: 'Cache-Control',
						value: 'public, max-age=86400, stale-while-revalidate=604800',
					},
				],
			},
		]
	},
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
