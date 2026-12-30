import type { Metadata } from 'next'
import { DIYSection } from '@/components/home/diy-section'
import { EligibilitySection } from '@/components/home/eligibility-section'
import { GuidesSection } from '@/components/home/guides-section'
import { Hero } from '@/components/home/hero'
import { InfoSection } from '@/components/home/info-section'
import { ServicesSection } from '@/components/home/services-section'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = {
	...buildMetadata({
		title: 'Canadian Pardon & Record Suspension Assistance',
		description:
			'Apply for a Canadian pardon (record suspension) yourself for under $300 using the 2026 PBC Service Portal, or get honest flat-fee help ($100 or $300) from Pardons Are Us.',
		path: '/',
		keywords: [
			'Canadian pardon',
			'record suspension Canada',
			'DIY pardon Canada',
			'Parole Board of Canada record suspension',
			'PBC Service Portal',
			'pardon cost Canada',
		],
	}),
	title: {
		absolute:
			'Pardons Are Us | Canadian Record Suspension & Pardon Assistance',
	},
}

export default function Home() {
	return (
		<main className="grow" id="main-content">
			<Hero />
			<InfoSection />
			<DIYSection />
			<ServicesSection />
			<EligibilitySection />
			<GuidesSection />
		</main>
	)
}
