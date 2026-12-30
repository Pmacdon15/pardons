import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/seo'

const LAST_MODIFIED = new Date('2026-12-30')

export default function sitemap(): MetadataRoute.Sitemap {
	return [
		{
			url: SITE_URL,
			lastModified: LAST_MODIFIED,
			changeFrequency: 'weekly',
			priority: 1.0,
		},
		{
			url: `${SITE_URL}/pbc-service-portal`,
			lastModified: LAST_MODIFIED,
			changeFrequency: 'monthly',
			priority: 0.9,
		},
		{
			url: `${SITE_URL}/diy-guide`,
			lastModified: LAST_MODIFIED,
			changeFrequency: 'monthly',
			priority: 0.9,
		},
		{
			url: `${SITE_URL}/cost`,
			lastModified: LAST_MODIFIED,
			changeFrequency: 'monthly',
			priority: 0.9,
		},
		{
			url: `${SITE_URL}/eligibility`,
			lastModified: LAST_MODIFIED,
			changeFrequency: 'monthly',
			priority: 0.9,
		},
		{
			url: `${SITE_URL}/cannabis-record-suspension`,
			lastModified: LAST_MODIFIED,
			changeFrequency: 'monthly',
			priority: 0.85,
		},
		{
			url: `${SITE_URL}/faq`,
			lastModified: LAST_MODIFIED,
			changeFrequency: 'monthly',
			priority: 0.85,
		},
		{
			url: `${SITE_URL}/about`,
			lastModified: LAST_MODIFIED,
			changeFrequency: 'monthly',
			priority: 0.7,
		},
		{
			url: `${SITE_URL}/contact`,
			lastModified: LAST_MODIFIED,
			changeFrequency: 'monthly',
			priority: 0.8,
		},
	]
}
