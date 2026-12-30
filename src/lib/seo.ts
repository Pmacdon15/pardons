import type { Metadata } from 'next'

export const SITE_URL = 'https://www.pardonsareus.ca'
export const SITE_NAME = 'Pardons Are Us'
export const CONTACT_EMAIL = 'help@notifications.pardonsareus.ca'
export const LAST_VERIFIED_DATE = '2026-12-30'
export const LAST_VERIFIED_LABEL = 'December 2026'

export const PBC_GUIDE_PDF_URL =
	'https://www.canada.ca/content/dam/pbc-clcc/Forms/record-suspension/46-013-PBC-RS.pdf'
export const PBC_PORTAL_URL =
	'https://www.canada.ca/en/parole-board/services/pbc-service-portal.html'
export const PBC_APPLYING_URL =
	'https://www.canada.ca/en/parole-board/services/record-suspensions/applying-for-a-record-suspension.html'
export const PBC_ELIGIBILITY_URL =
	'https://www.canada.ca/en/parole-board/services/record-suspensions/determining-your-eligibility-for-record-suspension.html'
export const PBC_CANNABIS_URL =
	'https://www.canada.ca/en/parole-board/services/cannabis-record-suspensions.html'

interface PageMetadataOptions {
	title: string
	description: string
	path: string
	keywords?: string[]
	type?: 'website' | 'article'
}

export function buildMetadata({
	title,
	description,
	path,
	keywords,
	type = 'website',
}: PageMetadataOptions): Metadata {
	const canonical = path === '/' ? '/' : path
	const absoluteUrl = path === '/' ? SITE_URL : `${SITE_URL}${path}`

	return {
		title,
		description,
		keywords,
		alternates: {
			canonical,
		},
		openGraph: {
			title: `${title} | ${SITE_NAME}`,
			description,
			url: absoluteUrl,
			siteName: SITE_NAME,
			locale: 'en_CA',
			type,
			images: [
				{
					url: '/opengraph-image',
					width: 1200,
					height: 630,
					alt: `${title} | ${SITE_NAME}`,
				},
			],
		},
		twitter: {
			card: 'summary_large_image',
			title: `${title} | ${SITE_NAME}`,
			description,
			images: ['/twitter-image'],
		},
	}
}

export function organizationJsonLd() {
	return {
		'@context': 'https://schema.org',
		'@type': 'ProfessionalService',
		'@id': `${SITE_URL}/#organization`,
		name: SITE_NAME,
		url: SITE_URL,
		email: CONTACT_EMAIL,
		description:
			'Private Canadian record suspension (pardon) assistance service offering honest DIY guidance and flat-fee document review and support across Canada.',
		foundingDate: '2026',
		areaServed: {
			'@type': 'Country',
			name: 'Canada',
		},
		priceRange: '$100 - $300 CAD',
		openingHoursSpecification: [
			{
				'@type': 'OpeningHoursSpecification',
				dayOfWeek: [
					'Monday',
					'Tuesday',
					'Wednesday',
					'Thursday',
					'Friday',
				],
				opens: '09:00',
				closes: '17:00',
			},
		],
		contactPoint: {
			'@type': 'ContactPoint',
			contactType: 'customer support',
			email: CONTACT_EMAIL,
			areaServed: 'CA',
			availableLanguage: ['English'],
		},
		hasOfferCatalog: {
			'@type': 'OfferCatalog',
			name: 'Canadian Record Suspension Assistance Services',
			itemListElement: [
				{
					'@type': 'Offer',
					name: 'Professional Orientation',
					description:
						'30-minute phone orientation to the Canadian record suspension process plus application document review for accuracy and completeness.',
					price: '100',
					priceCurrency: 'CAD',
					url: `${SITE_URL}/contact?subject=100-consultation`,
				},
				{
					'@type': 'Offer',
					name: 'Full Assistance Package',
					description:
						'Two 30-minute phone consultations, complete document review and organization, and 6-month dedicated email support.',
					price: '300',
					priceCurrency: 'CAD',
					url: `${SITE_URL}/contact?subject=300-full-assistance`,
				},
			],
		},
	}
}

export function websiteJsonLd() {
	return {
		'@context': 'https://schema.org',
		'@type': 'WebSite',
		'@id': `${SITE_URL}/#website`,
		name: SITE_NAME,
		url: SITE_URL,
		inLanguage: 'en-CA',
		publisher: {
			'@id': `${SITE_URL}/#organization`,
		},
	}
}

export interface BreadcrumbItem {
	name: string
	path: string
}

export function breadcrumbJsonLd(items: BreadcrumbItem[]) {
	return {
		'@context': 'https://schema.org',
		'@type': 'BreadcrumbList',
		itemListElement: items.map((item, index) => ({
			'@type': 'ListItem',
			position: index + 1,
			name: item.name,
			item: item.path === '/' ? SITE_URL : `${SITE_URL}${item.path}`,
		})),
	}
}

export interface FaqItem {
	question: string
	answer: string
}

export function faqJsonLd(items: FaqItem[]) {
	return {
		'@context': 'https://schema.org',
		'@type': 'FAQPage',
		mainEntity: items.map((item) => ({
			'@type': 'Question',
			name: item.question,
			acceptedAnswer: {
				'@type': 'Answer',
				text: item.answer,
			},
		})),
	}
}

export interface HowToStepItem {
	name: string
	text: string
	url?: string
}

export function howToJsonLd({
	name,
	description,
	estimatedCost,
	steps,
}: {
	name: string
	description: string
	estimatedCost?: { currency: string; value: string }
	steps: HowToStepItem[]
}) {
	return {
		'@context': 'https://schema.org',
		'@type': 'HowTo',
		name,
		description,
		...(estimatedCost
			? {
					estimatedCost: {
						'@type': 'MonetaryAmount',
						currency: estimatedCost.currency,
						value: estimatedCost.value,
					},
				}
			: {}),
		step: steps.map((step, index) => ({
			'@type': 'HowToStep',
			position: index + 1,
			name: step.name,
			text: step.text,
			...(step.url ? { url: step.url } : {}),
		})),
	}
}

export function articleJsonLd({
	headline,
	description,
	path,
	datePublished = '2026-12-30',
	dateModified = LAST_VERIFIED_DATE,
}: {
	headline: string
	description: string
	path: string
	datePublished?: string
	dateModified?: string
}) {
	return {
		'@context': 'https://schema.org',
		'@type': 'Article',
		headline,
		description,
		inLanguage: 'en-CA',
		mainEntityOfPage: `${SITE_URL}${path}`,
		datePublished,
		dateModified,
		author: {
			'@id': `${SITE_URL}/#organization`,
		},
		publisher: {
			'@id': `${SITE_URL}/#organization`,
		},
	}
}
