import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { Toaster } from 'sonner'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
	title: 'Contact Us — Canadian Record Suspension Help',
	description:
		'Contact Pardons Are Us for a $100 record suspension orientation, $300 full assistance package, or general questions about applying for a Canadian pardon.',
	path: '/contact',
	keywords: [
		'contact Pardons Are Us',
		'Canadian pardon consultation',
		'record suspension help Canada',
	],
})

export default function ContactLayout({ children }: { children: ReactNode }) {
	return (
		<>
			{children}
			<Toaster position="bottom-right" richColors />
		</>
	)
}
