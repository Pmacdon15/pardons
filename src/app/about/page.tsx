import type { Metadata } from 'next'
import Link from 'next/link'
import { JsonLd } from '@/components/json-ld'
import { GuideCta, GuideHeader, OfficialSources } from '@/components/page-shell'
import {
	buildMetadata,
	CONTACT_EMAIL,
	LAST_VERIFIED_LABEL,
	PBC_APPLYING_URL,
	PBC_CANNABIS_URL,
	PBC_ELIGIBILITY_URL,
	PBC_GUIDE_PDF_URL,
	PBC_PORTAL_URL,
	SITE_URL,
} from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
	title: 'About Us — Honest, Flat-Fee Record Suspension Help',
	description:
		'Founded in 2026 to give Canadians transparent DIY guidance and affordable flat-fee ($100 / $300) record suspension assistance without $1,000+ markups or misleading sales funnels.',
	path: '/about',
	type: 'website',
	keywords: [
		'About Pardons Are Us',
		'transparent Canadian pardon service',
		'affordable record suspension assistance Canada',
		'flat fee pardon help Canada',
		'honest Canadian record suspension guidance',
	],
})

const ABOUT_PAGE_JSON_LD = {
	'@context': 'https://schema.org',
	'@type': 'AboutPage',
	name: 'About Pardons Are Us — Honest, Flat-Fee Record Suspension Help',
	url: `${SITE_URL}/about`,
	inLanguage: 'en-CA',
	mainEntity: {
		'@id': `${SITE_URL}/#organization`,
	},
}

const GUIDE_LINKS = [
	{
		href: '/diy-guide',
		title: 'Step-by-Step DIY Guide',
		description:
			'How to gather fingerprints, court documents, and local police checks and apply on your own.',
	},
	{
		href: '/eligibility',
		title: 'Eligibility & Waiting Periods',
		description:
			'5- and 10-year rules, pre-2012 first-offence timelines, unpaid fines, and ineligible offences.',
	},
	{
		href: '/cost',
		title: '2026 Cost Breakdown',
		description:
			'The real $50 PBC fee, third-party document costs, and how DIY compares to private services.',
	},
	{
		href: '/pbc-service-portal',
		title: 'PBC Service Portal Guide',
		description:
			'How to use the Parole Board of Canada online portal launched October 1, 2026 via GCKey.',
	},
	{
		href: '/cannabis-record-suspension',
		title: 'Free Cannabis Record Suspension',
		description:
			'Who qualifies for the $0 Bill C-93 cannabis simple possession stream and how to apply.',
	},
	{
		href: '/faq',
		title: 'Comprehensive FAQ',
		description:
			'Answers on U.S. travel, Canadian background checks, DUI rules, refusals, and revocations.',
	},
]

export default function AboutPage() {
	return (
		<main className="grow" id="main-content">
			<JsonLd data={ABOUT_PAGE_JSON_LD} />

			<GuideHeader
				badge="About Pardons Are Us"
				breadcrumbs={[
					{ name: 'Home', path: '/' },
					{ name: 'About Us', path: '/about' },
				]}
				description="Founded in 2026 with a simple conviction: Canadians shouldn't have to pay $1,000+ or navigate misleading sales funnels to clear an eligible criminal record."
				title="Honest, Flat-Fee Record Suspension Help"
			/>

			<div className="container mx-auto max-w-4xl space-y-14 px-6 py-12 md:py-16">
				{/* Our Mission */}
				<section aria-labelledby="mission-heading">
					<h2
						className="mb-4 font-bold text-2xl text-slate-900 sm:text-3xl"
						id="mission-heading"
					>
						Our Mission
					</h2>
					<div className="space-y-4 text-slate-700 leading-relaxed">
						<p>
							Pardons Are Us was founded in <strong>2026</strong>{' '}
							to fix a frustrating problem in Canada&rsquo;s
							record suspension industry. Even though the Parole
							Board of Canada reduced its official application fee
							to <strong>$50 CAD</strong> and allows every
							eligible Canadian to apply directly, many people
							searching online still run into high-pressure sales
							calls, confusing &ldquo;file-opening&rdquo; fees,
							and bundled packages costing{' '}
							<strong>$1,000 to $2,000+</strong>.
						</p>
						<p>
							Clearing an eligible criminal record affects
							employment, housing, volunteering, and peace of
							mind. We believe you deserve plain-language facts
							first — including being told upfront when you do not
							need to hire anyone at all — and fair, transparent
							flat-fee pricing if you decide you want a
							knowledgeable second set of eyes on your paperwork.
						</p>
					</div>
				</section>

				{/* Why We Encourage DIY First */}
				<section aria-labelledby="diy-first-heading">
					<h2
						className="mb-4 font-bold text-2xl text-slate-900 sm:text-3xl"
						id="diy-first-heading"
					>
						Why We Encourage DIY First
					</h2>
					<p className="mb-6 text-slate-700 leading-relaxed">
						Most straightforward record suspension applications —
						especially convictions from a single courthouse with
						clear proof of fine payment — can be completed
						independently using the free official Parole Board of
						Canada Application Guide and the 2026 PBC Service
						Portal. Doing it yourself usually costs{' '}
						<strong>under $300 total</strong>, covering the $50 PBC
						fee plus third-party fingerprinting, local police
						checks, and court copies.
					</p>

					<div className="grid gap-6 md:grid-cols-3">
						<div className="flex flex-col rounded-2xl border border-slate-200 bg-slate-50 p-6">
							<p className="mb-1 font-bold text-primary text-xs uppercase tracking-wider">
								Start Here
							</p>
							<h3 className="mb-2 font-bold text-slate-900 text-xl">
								Do It Yourself
							</h3>
							<p className="mb-3 font-extrabold text-2xl text-slate-900">
								Under $300{' '}
								<span className="font-normal text-slate-600 text-sm">
									est. total
								</span>
							</p>
							<p className="grow text-slate-700 text-sm leading-relaxed">
								Best when you have a straightforward conviction
								history and feel comfortable gathering documents
								and submitting via the official PBC Service
								Portal.
							</p>
							<Link
								className="mt-5 inline-flex items-center font-semibold text-primary text-sm hover:text-primary-hover hover:underline"
								href="/diy-guide"
							>
								Read the free DIY Guide &rarr;
							</Link>
						</div>

						<div className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6">
							<p className="mb-1 font-bold text-slate-600 text-xs uppercase tracking-wider">
								Flat-Fee Review
							</p>
							<h3 className="mb-2 font-bold text-slate-900 text-xl">
								Professional Orientation
							</h3>
							<p className="mb-3 font-extrabold text-2xl text-slate-900">
								$100{' '}
								<span className="font-normal text-slate-600 text-sm">
									CAD flat
								</span>
							</p>
							<p className="grow text-slate-700 text-sm leading-relaxed">
								Makes sense when you plan to assemble your own
								file but want a 30-minute phone walkthrough of
								the process plus a thorough review of your
								completed documents before you submit (no
								ongoing email support).
							</p>
							<Link
								className="mt-5 inline-flex items-center font-semibold text-primary text-sm hover:text-primary-hover hover:underline"
								href="/contact?subject=100-consultation"
							>
								Book $100 Orientation &rarr;
							</Link>
						</div>

						<div className="flex flex-col rounded-2xl border-2 border-primary bg-white p-6 shadow-sm">
							<p className="mb-1 font-bold text-primary text-xs uppercase tracking-wider">
								Guided Support
							</p>
							<h3 className="mb-2 font-bold text-slate-900 text-xl">
								Full Assistance Package
							</h3>
							<p className="mb-3 font-extrabold text-2xl text-slate-900">
								$300{' '}
								<span className="font-normal text-slate-600 text-sm">
									CAD flat
								</span>
							</p>
							<p className="grow text-slate-700 text-sm leading-relaxed">
								Built for multi-province records, older pre-2012
								convictions, or anyone who wants hands-on
								organization: two 30-minute consultations,
								complete file review and organization, and 6
								months of email support (2&ndash;3 business day
								responses).
							</p>
							<Link
								className="mt-5 inline-flex items-center font-semibold text-primary text-sm hover:text-primary-hover hover:underline"
								href="/contact?subject=300-full-assistance"
							>
								Get $300 Full Assistance &rarr;
							</Link>
						</div>
					</div>

					<p className="mt-5 text-slate-600 text-sm leading-relaxed">
						<strong>Zero hidden markups:</strong> Our flat fees
						cover our time, orientation, and document review only.
						Government and third-party fees (such as the $50 PBC
						fee, accredited fingerprinting, local police checks, and
						courthouse copies) are always paid directly to those
						agencies at cost.
					</p>
				</section>

				{/* Our Accuracy & Verification Standards */}
				<section aria-labelledby="accuracy-heading">
					<h2
						className="mb-4 font-bold text-2xl text-slate-900 sm:text-3xl"
						id="accuracy-heading"
					>
						Our Accuracy &amp; Verification Standards
					</h2>
					<div className="space-y-4 text-slate-700 leading-relaxed">
						<p>
							Record suspension rules change over time — from the
							$50 PBC fee reduction and Bill C-93 cannabis stream
							to the 2020 Federal Court pre-2012 waiting period
							decisions and the launch of the PBC Service Portal
							on October 1, 2026. Outdated advice online routinely
							causes Canadians to overpay or submit incomplete
							files that get returned.
						</p>
						<ul className="list-disc space-y-2 pl-5">
							<li>
								<strong>
									Primary government sources only:
								</strong>{' '}
								Every fee, form number, waiting period, and
								procedural step on our site is verified directly
								against the Parole Board of Canada on{' '}
								<strong className="font-semibold text-slate-900">
									Canada.ca
								</strong>{' '}
								and the federal <em>Criminal Records Act</em>.
							</li>
							<li>
								<strong>Visible verification dates:</strong>{' '}
								Every guide displays when it was last verified
								(currently{' '}
								<strong className="font-semibold text-slate-900">
									{LAST_VERIFIED_LABEL}
								</strong>
								) alongside direct outbound links to the
								official Canada.ca pages so you can confirm
								every rule yourself.
							</li>
							<li>
								<strong>Plain Canadian English:</strong> We
								write in clear, accessible Canadian English and
								explain statutory exceptions — such as pre-2012
								first offences and 2013&ndash;2018 victim
								surcharges — without legal jargon or scare
								tactics.
							</li>
						</ul>
					</div>
				</section>

				{/* Clear Disclosure & Scope of Service */}
				<section
					aria-labelledby="disclosure-heading"
					className="rounded-2xl border border-slate-200 border-l-4 border-l-primary bg-slate-50 p-6 sm:p-8"
				>
					<h2
						className="mb-4 font-bold text-2xl text-slate-900"
						id="disclosure-heading"
					>
						Clear Disclosure &amp; Scope of Service
					</h2>
					<p className="mb-4 text-slate-700 leading-relaxed">
						Transparency matters most before you spend a dollar.
						Please note the following about Pardons Are Us:
					</p>
					<ul className="list-disc space-y-2.5 pl-5 text-slate-700 leading-relaxed">
						<li>
							<strong>
								Private assistance service — not a government
								agency:
							</strong>{' '}
							Pardons Are Us is an independent Canadian private
							assistance service. We are not affiliated with,
							endorsed by, or connected to the Parole Board of
							Canada (PBC), the Royal Canadian Mounted Police
							(RCMP), or any federal, provincial, or municipal
							government body.
						</li>
						<li>
							<strong>Not a law firm:</strong> We provide
							administrative guidance, orientation, and document
							organization — not legal advice, legal opinions, or
							legal representation. If you face contested
							eligibility, a proposed PBC refusal requiring formal
							legal submissions, or complex U.S. immigration
							inadmissibility, consult a licensed Canadian
							criminal lawyer or U.S. immigration attorney.
						</li>
						<li>
							<strong>
								No expedited processing or guaranteed outcomes:
							</strong>{' '}
							Only the Parole Board of Canada has the legal
							authority to grant or refuse a record suspension.
							Using Pardons Are Us — or any private company or
							lawyer — cannot speed up PBC review timelines or
							guarantee approval.
						</li>
					</ul>
				</section>

				{/* Contact Details */}
				<section aria-labelledby="contact-details-heading">
					<h2
						className="mb-4 font-bold text-2xl text-slate-900 sm:text-3xl"
						id="contact-details-heading"
					>
						Contact Pardons Are Us
					</h2>
					<p className="mb-6 text-slate-700 leading-relaxed">
						Have a question about our flat-fee packages or want to
						confirm whether orientation or full assistance fits your
						situation? Reach out directly — no high-pressure
						scripts.
					</p>
					<div className="grid gap-6 sm:grid-cols-2">
						<div className="rounded-xl border border-slate-200 bg-white p-6">
							<p className="mb-1 font-bold text-slate-900 text-sm uppercase tracking-wider">
								Email
							</p>
							<a
								className="break-all font-semibold text-base text-primary underline decoration-primary/40 underline-offset-2 hover:text-primary-hover"
								href={`mailto:${CONTACT_EMAIL}`}
							>
								{CONTACT_EMAIL}
							</a>
							<p className="mt-2 text-slate-600 text-sm">
								Or use our{' '}
								<Link
									className="font-medium text-primary underline underline-offset-2 hover:text-primary-hover"
									href="/contact"
								>
									online contact form
								</Link>{' '}
								to send your inquiry.
							</p>
						</div>
						<div className="rounded-xl border border-slate-200 bg-white p-6">
							<p className="mb-1 font-bold text-slate-900 text-sm uppercase tracking-wider">
								Business Hours
							</p>
							<p className="font-semibold text-base text-slate-900">
								Mon &ndash; Fri: 9:00 AM &ndash; 5:00 PM ET
							</p>
							<p className="mt-2 text-slate-600 text-sm">
								Serving eligible applicants across all Canadian
								provinces and territories.
							</p>
						</div>
					</div>
				</section>

				{/* Explore All Guides */}
				<section aria-labelledby="guides-heading">
					<h2
						className="mb-4 font-bold text-2xl text-slate-900 sm:text-3xl"
						id="guides-heading"
					>
						Explore Our Free 2026 Guides
					</h2>
					<div className="grid gap-4 sm:grid-cols-2">
						{GUIDE_LINKS.map((guide) => (
							<Link
								className="group rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-primary focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"
								href={guide.href}
								key={guide.href}
							>
								<p className="mb-1.5 font-bold text-base text-slate-900 transition-colors group-hover:text-primary">
									{guide.title}
								</p>
								<p className="text-slate-600 text-sm leading-relaxed">
									{guide.description}
								</p>
							</Link>
						))}
					</div>
				</section>

				<GuideCta />

				<OfficialSources
					links={[
						{
							label: 'Parole Board of Canada — Applying for a Record Suspension (Canada.ca)',
							href: PBC_APPLYING_URL,
						},
						{
							label: 'Parole Board of Canada — Determining Your Eligibility (Canada.ca)',
							href: PBC_ELIGIBILITY_URL,
						},
						{
							label: 'Parole Board of Canada — PBC Service Portal (Canada.ca)',
							href: PBC_PORTAL_URL,
						},
						{
							label: 'Parole Board of Canada — Official Record Suspension Application Guide (PDF)',
							href: PBC_GUIDE_PDF_URL,
						},
						{
							label: 'Parole Board of Canada — Cannabis Record Suspensions (Canada.ca)',
							href: PBC_CANNABIS_URL,
						},
					]}
				/>
			</div>
		</main>
	)
}
