import { Suspense } from 'react'
import { ContactForm } from '@/components/forms/contact-form'
import { JsonLd } from '@/components/json-ld'
import { breadcrumbJsonLd, CONTACT_EMAIL, SITE_NAME, SITE_URL } from '@/lib/seo'
import { type SubjectType, validSubjects } from '@/zod/schemas'

const contactPageJsonLd = {
	'@context': 'https://schema.org',
	'@type': 'ContactPage',
	name: `Contact ${SITE_NAME}`,
	url: `${SITE_URL}/contact`,
	description:
		'Contact Pardons Are Us for a $100 record suspension orientation, $300 full assistance package, or general questions about applying for a Canadian pardon.',
	mainEntity: {
		'@id': `${SITE_URL}/#organization`,
	},
}

const contactBreadcrumbsJsonLd = breadcrumbJsonLd([
	{ name: 'Home', path: '/' },
	{ name: 'Contact Us', path: '/contact' },
])

async function ContactFormWithSubject({
	searchParams,
}: {
	searchParams: PageProps<'/contact'>['searchParams']
}) {
	const params = await searchParams
	const rawSubject = Array.isArray(params.subject)
		? params.subject[0]
		: params.subject
	const initialSubject: SubjectType = validSubjects.includes(
		rawSubject as SubjectType,
	)
		? (rawSubject as SubjectType)
		: 'inquiry'

	return <ContactForm initialSubject={initialSubject} key={initialSubject} />
}

export default function ContactPage(props: PageProps<'/contact'>) {
	return (
		<main className="grow bg-slate-50 py-20" id="main-content">
			<JsonLd data={[contactPageJsonLd, contactBreadcrumbsJsonLd]} />
			<div className="container mx-auto grid max-w-5xl gap-16 px-6 md:grid-cols-2">
				<div className="flex flex-col justify-center">
					<h1 className="mb-6 font-bold text-4xl text-slate-900 sm:text-5xl">
						Contact Pardons Are Us
					</h1>
					<p className="mb-8 text-slate-600 text-xl leading-relaxed">
						Whether you're ready to start your Canadian record
						suspension application or just have questions about our
						$100 orientation or $300 full assistance package, we're
						here to help.
					</p>
					<div className="space-y-6">
						<div className="rounded-xl border border-slate-200 bg-white p-6">
							<h2 className="font-bold text-lg text-slate-900">
								Email Us
							</h2>
							<a
								className="mt-1 inline-block font-medium text-primary hover:underline"
								href={`mailto:${CONTACT_EMAIL}`}
							>
								{CONTACT_EMAIL}
							</a>
						</div>
						<div className="rounded-xl border border-slate-200 bg-white p-6">
							<h2 className="font-bold text-lg text-slate-900">
								Business Hours
							</h2>
							<p className="mt-1 text-slate-600">
								Mon – Fri: 9:00 AM – 5:00 PM ET
							</p>
						</div>
					</div>
				</div>

				<div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xl sm:p-10">
					<Suspense
						fallback={<ContactForm initialSubject="inquiry" />}
					>
						<ContactFormWithSubject
							searchParams={props.searchParams}
						/>
					</Suspense>
				</div>
			</div>
		</main>
	)
}
