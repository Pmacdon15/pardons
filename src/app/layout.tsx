import type { Metadata } from 'next'
import { Geist } from 'next/font/google'
import './globals.css'
import { DeferredAnalytics } from '@/components/deferred-analytics'
import Footer from '@/components/footer'
import Header from '@/components/header'
import { JsonLd } from '@/components/json-ld'
import {
	organizationJsonLd,
	SITE_NAME,
	SITE_URL,
	websiteJsonLd,
} from '@/lib/seo'

const geistSans = Geist({
	display: 'swap',
	subsets: ['latin'],
	variable: '--font-geist-sans',
})

const DEFAULT_TITLE =
	'Pardons Are Us | Canadian Record Suspension & Pardon Assistance'
const DEFAULT_DESCRIPTION =
	'Apply for a Canadian pardon (record suspension) yourself for under $300 using the 2026 PBC Service Portal, or get flat-fee help ($100 or $300) from Pardons Are Us.'

export const metadata: Metadata = {
	metadataBase: new URL(SITE_URL),
	title: {
		default: DEFAULT_TITLE,
		template: '%s | Pardons Are Us',
	},
	description: DEFAULT_DESCRIPTION,
	applicationName: SITE_NAME,
	authors: [{ name: SITE_NAME, url: SITE_URL }],
	creator: SITE_NAME,
	publisher: SITE_NAME,
	category: 'legal services',
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			'max-image-preview': 'large',
			'max-snippet': -1,
			'max-video-preview': -1,
		},
	},
	openGraph: {
		type: 'website',
		locale: 'en_CA',
		url: SITE_URL,
		siteName: SITE_NAME,
		title: DEFAULT_TITLE,
		description: DEFAULT_DESCRIPTION,
	},
	twitter: {
		card: 'summary_large_image',
		title: DEFAULT_TITLE,
		description: DEFAULT_DESCRIPTION,
	},
}

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode
}>) {
	return (
		<html data-scroll-behavior="smooth" lang="en-CA">
			<body
				className={`${geistSans.variable} font-sans text-slate-800 antialiased`}
			>
				<a className="skip-link" href="#main-content">
					Skip to main content
				</a>
				<JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
				<div className="flex min-h-screen flex-col">
					<Header />
					{children}
					<Footer />
				</div>
				<DeferredAnalytics />
			</body>
		</html>
	)
}
