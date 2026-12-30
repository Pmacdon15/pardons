import type { MetadataRoute } from 'next'
import { SITE_NAME } from '@/lib/seo'

export default function manifest(): MetadataRoute.Manifest {
	return {
		name: SITE_NAME,
		short_name: SITE_NAME,
		description:
			'Apply for a Canadian pardon (record suspension) yourself for under $300 using the 2026 PBC Service Portal, or get flat-fee help ($100 or $300) from Pardons Are Us.',
		start_url: '/',
		display: 'standalone',
		background_color: '#ffffff',
		theme_color: '#c53030',
		icons: [
			{
				src: '/favicon.ico',
				sizes: 'any',
				type: 'image/x-icon',
			},
		],
	}
}
