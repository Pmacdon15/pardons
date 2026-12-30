import Link from 'next/link'
import { EligibilityCalculator } from '@/components/eligibility-calculator'
import { JsonLd } from '@/components/json-ld'
import { GuideCta, GuideHeader, OfficialSources } from '@/components/page-shell'
import {
	articleJsonLd,
	buildMetadata,
	type FaqItem,
	faqJsonLd,
	PBC_APPLYING_URL,
	PBC_CANNABIS_URL,
	PBC_ELIGIBILITY_URL,
	PBC_PORTAL_URL,
} from '@/lib/seo'

const PAGE_TITLE =
	'Canadian Record Suspension Eligibility & Wait-Time Calculator (2026)'
const PAGE_DESCRIPTION =
	'Check if you qualify for a Canadian record suspension (pardon) in 2026. Use our free calculator to verify 3-, 5-, or 10-year waiting periods, pre-2012 rules, and discharges.'

export const metadata = buildMetadata({
	title: PAGE_TITLE,
	description: PAGE_DESCRIPTION,
	path: '/eligibility',
	type: 'article',
	keywords: [
		'record suspension eligibility Canada',
		'Canadian pardon waiting period calculator',
		'pre-2012 pardon waiting period',
		'when does record suspension waiting period start',
		'conditional discharge pardon Canada',
	],
})

const ELIGIBILITY_FAQS: FaqItem[] = [
	{
		question:
			'Can I submit my record suspension application before my waiting period is finished?',
		answer: 'No. The Parole Board of Canada (PBC) will return your application as ineligible if you submit it before your full waiting period has elapsed. You may begin gathering fingerprints and court records a few months beforehand so everything is ready, but do not submit until Day 1 after your waiting period ends.',
	},
	{
		question:
			'How do I know if a hybrid offence counts as summary or indictable?',
		answer: 'Many Canadian offences (such as impaired driving, assault, or theft under $5,000) are hybrid offences where the Crown prosecutor chooses whether to proceed summarily or by indictment. Check your court Information or Court Information Form for the Crown election. If the court record shows summary conviction, the summary waiting period applies; if the Crown proceeded by indictment or records do not confirm a summary election, the indictable waiting period generally applies.',
	},
	{
		question:
			'Do unpaid victim surcharges or driving prohibitions delay my waiting period?',
		answer: 'Driving prohibitions and weapons prohibitions do not delay the start of your waiting period, though receiving a record suspension will not lift an active prohibition order. In addition, following the Supreme Court of Canada ruling in R. v. Boudreault, unpaid mandatory victim surcharges imposed between October 24, 2013 and December 13, 2018 do not have to be paid and do not delay eligibility. Regular fines, restitution, and compensation orders must still be paid in full (except fines for simple possession of cannabis).',
	},
	{
		question:
			'Do I need a record suspension for an absolute or conditional discharge?',
		answer: 'No. If you received an absolute or conditional discharge on or after July 24, 1992, the RCMP automatically removes it from the national CPIC database 1 year after an absolute discharge or 3 years after a conditional discharge without a PBC application. If your discharge occurred before July 24, 1992, you can send a free Purge Request directly to the RCMP.',
	},
	{
		question:
			'Why do pre-2012 convictions have shorter 3- and 5-year waiting periods?',
		answer: 'On March 19, 2020, the Federal Court of Canada ruled that retroactively applying the longer 2010 and 2012 Criminal Records Act waiting periods violated the Canadian Charter of Rights and Freedoms. As a result, the Parole Board of Canada applies the waiting period rules that were in force on the date your first criminal offence was committed.',
	},
]

export default function EligibilityPage() {
	return (
		<main className="grow">
			<JsonLd
				data={articleJsonLd({
					headline: PAGE_TITLE,
					description: PAGE_DESCRIPTION,
					path: '/eligibility',
				})}
			/>
			<JsonLd data={faqJsonLd(ELIGIBILITY_FAQS)} />

			<GuideHeader
				badge="Eligibility & Calculator"
				breadcrumbs={[
					{ name: 'Home', path: '/' },
					{ name: 'Eligibility & Calculator', path: '/eligibility' },
				]}
				description="Find out if you are eligible for a Canadian record suspension (formerly called a pardon), calculate your exact waiting period across all three Criminal Records Act eras, and confirm when your clock officially starts."
				title={PAGE_TITLE}
			/>

			<article className="container mx-auto max-w-4xl px-6 py-12">
				{/* Interactive Eligibility Calculator */}
				<section aria-label="Interactive eligibility calculator">
					<EligibilityCalculator />
				</section>

				{/* Complete Waiting Period Matrix */}
				<section
					aria-labelledby="waiting-period-matrix-heading"
					className="mt-14 space-y-5"
				>
					<h2
						className="font-bold text-2xl text-slate-900 sm:text-3xl"
						id="waiting-period-matrix-heading"
					>
						Complete Waiting Period Matrix (All 3 CRA Eras)
					</h2>
					<p className="text-slate-700 leading-relaxed">
						Most Canadians hear that a record suspension requires
						waiting 5 years for a summary conviction or 10 years for
						an indictable conviction. That is true for offences
						committed on or after <strong>March 13, 2012</strong> —
						but thousands of applicants qualify much sooner because
						of the{' '}
						<strong>
							March 19, 2020 Federal Court of Canada ruling
						</strong>
						.
					</p>
					<p className="text-slate-700 leading-relaxed">
						In that decision, the Federal Court held that
						retroactively applying the tougher 2010 and 2012{' '}
						<em>Criminal Records Act</em> (CRA) waiting periods
						violated the{' '}
						<em>Canadian Charter of Rights and Freedoms</em>. Today,
						the Parole Board of Canada determines your waiting
						period based on the{' '}
						<strong>
							date your very first criminal offence was committed
						</strong>
						:
					</p>

					<div
						aria-labelledby="waiting-period-table-caption"
						className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-xs focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"
						role="region"
						// biome-ignore lint/a11y/noNoninteractiveTabindex: Scrollable table container requires keyboard focusability
						tabIndex={0}
					>
						<table className="w-full min-w-[640px] border-collapse text-left text-sm">
							<caption
								className="border-slate-200 border-b bg-slate-50 px-4 py-3 text-left font-semibold text-slate-900"
								id="waiting-period-table-caption"
							>
								Parole Board of Canada Waiting Periods by Date
								of First Offence
							</caption>
							<thead>
								<tr className="border-slate-200 border-b bg-slate-100/80 text-slate-900">
									<th
										className="px-4 py-3 font-bold"
										scope="col"
									>
										Offence Type
									</th>
									<th
										className="px-4 py-3 font-bold"
										scope="col"
									>
										Before June 29, 2010
									</th>
									<th
										className="px-4 py-3 font-bold"
										scope="col"
									>
										June 29, 2010 – March 12, 2012
									</th>
									<th
										className="px-4 py-3 font-bold"
										scope="col"
									>
										On or After March 13, 2012
									</th>
								</tr>
							</thead>
							<tbody className="divide-y divide-slate-200 text-slate-700">
								<tr>
									<th
										className="bg-white px-4 py-3.5 font-semibold text-slate-900"
										scope="row"
									>
										Summary conviction
									</th>
									<td className="px-4 py-3.5 font-medium">
										3 years
									</td>
									<td className="px-4 py-3.5 font-medium">
										3 years
									</td>
									<td className="px-4 py-3.5 font-medium">
										5 years
									</td>
								</tr>
								<tr>
									<th
										className="bg-white px-4 py-3.5 font-semibold text-slate-900"
										scope="row"
									>
										Indictable conviction (general)
									</th>
									<td className="px-4 py-3.5 font-medium">
										5 years
									</td>
									<td className="px-4 py-3.5 font-medium">
										5 years
									</td>
									<td className="px-4 py-3.5 font-medium">
										10 years
									</td>
								</tr>
								<tr>
									<th
										className="bg-white px-4 py-3.5 font-semibold text-slate-900"
										scope="row"
									>
										Serious personal injury (2+ yr prison)
										or indictable Schedule 1
									</th>
									<td className="px-4 py-3.5 font-medium">
										5 years
									</td>
									<td className="px-4 py-3.5 font-medium">
										10 years
									</td>
									<td className="px-4 py-3.5 font-medium">
										10 years (or ineligible if Schedule 1 /
										4+ indictable)
									</td>
								</tr>
								<tr className="bg-emerald-50/60">
									<th
										className="px-4 py-3.5 font-semibold text-emerald-950"
										scope="row"
									>
										Simple possession of cannabis only (Bill
										C-93)
									</th>
									<td className="px-4 py-3.5 font-semibold text-emerald-900">
										0 years ($0 fee)
									</td>
									<td className="px-4 py-3.5 font-semibold text-emerald-900">
										0 years ($0 fee)
									</td>
									<td className="px-4 py-3.5 font-semibold text-emerald-900">
										0 years ($0 fee)
									</td>
								</tr>
							</tbody>
						</table>
					</div>

					<div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
						<h3 className="mb-2 font-bold text-lg text-slate-900">
							How Hybrid Offences Are Handled
						</h3>
						<p className="text-slate-700 text-sm leading-relaxed">
							Many common charges in Canada — including impaired
							driving (DUI), assault, uttering threats, fraud
							under $5,000, and theft under $5,000 — are{' '}
							<strong>hybrid (dual-procedure) offences</strong>.
							The Crown prosecutor decides whether to prosecute
							the charge summarily or by indictment. Your court
							documents (the Court Information Form) show how the
							Crown proceeded. If the Crown elected{' '}
							<strong>summary conviction</strong>, the shorter
							summary wait applies. If the Crown elected{' '}
							<strong>indictment</strong> — or if court records no
							longer indicate the election — the PBC generally
							applies the indictable waiting period.
						</p>
					</div>
				</section>

				{/* When Does the Clock Start? */}
				<section
					aria-labelledby="clock-start-heading"
					className="mt-14 space-y-5"
				>
					<h2
						className="font-bold text-2xl text-slate-900 sm:text-3xl"
						id="clock-start-heading"
					>
						When Does the Waiting Period Clock Actually Start?
					</h2>
					<p className="text-slate-700 leading-relaxed">
						The waiting period does <strong>not</strong> start on
						the date you were arrested or convicted. Under the{' '}
						<em>Criminal Records Act</em>, Day 1 begins only after
						you have completed{' '}
						<strong>every single component</strong> of every
						sentence on your record:
					</p>

					<ul className="grid gap-3 sm:grid-cols-2">
						{[
							{
								title: 'Imprisonment & Parole',
								text: 'Full completion of any jail or penitentiary sentence, including day parole, full parole, and statutory release expiry.',
							},
							{
								title: 'Conditional Sentences',
								text: 'Completion of the entire conditional sentence order (house arrest) and all associated conditions.',
							},
							{
								title: 'Probation Orders',
								text: 'The final end date of every probation period ordered by the court.',
							},
							{
								title: 'Fines, Costs, Restitution & Compensation',
								text: 'Payment in full of all court-ordered fines, costs, restitution, and compensation orders — with proof of payment date.',
							},
						].map((item) => (
							<li
								className="rounded-xl border border-slate-200 bg-white p-4"
								key={item.title}
							>
								<p className="font-bold text-slate-900 text-sm">
									{item.title}
								</p>
								<p className="mt-1 text-slate-600 text-sm leading-relaxed">
									{item.text}
								</p>
							</li>
						))}
					</ul>

					<div className="space-y-4 rounded-xl border border-amber-200 bg-amber-50/70 p-6">
						<h3 className="font-bold text-amber-950 text-lg">
							Three Important Rules That Do NOT Delay Your Clock
						</h3>
						<ul className="list-disc space-y-2.5 pl-5 text-amber-950 text-sm leading-relaxed">
							<li>
								<strong>
									October 24, 2013 – December 13, 2018 Victim
									Surcharge Exclusion:
								</strong>{' '}
								Following the Supreme Court of Canada&apos;s
								ruling in <em>R. v. Boudreault</em>, you do{' '}
								<strong>not</strong> have to pay an unpaid
								mandatory victim surcharge imposed between{' '}
								<strong>
									October 24, 2013 and December 13, 2018
								</strong>
								. An unpaid surcharge from that window does not
								delay the start of your waiting period.
							</li>
							<li>
								<strong>
									Driving Prohibitions &amp; Weapons
									Prohibitions:
								</strong>{' '}
								An active driving prohibition or
								weapons/firearms prohibition does{' '}
								<strong>not</strong> delay your waiting period.
								You can apply once your prison, probation, and
								fines are completed and the required years have
								passed. However, a record suspension does{' '}
								<strong>not</strong> cancel or lift an active
								prohibition order — you must obey it until it
								expires.
							</li>
							<li>
								<strong>
									Simple Possession of Cannabis Fines:
								</strong>{' '}
								Unpaid fines or victim surcharges imposed solely
								for simple possession of cannabis never block or
								delay eligibility, even when applying for a
								regular record suspension on another conviction.
							</li>
						</ul>
					</div>
				</section>

				{/* Ineligible Offences */}
				<section
					aria-labelledby="ineligible-heading"
					className="mt-14 space-y-5"
				>
					<h2
						className="font-bold text-2xl text-slate-900 sm:text-3xl"
						id="ineligible-heading"
					>
						Ineligible Offences Under the Criminal Records Act (s.
						4(2))
					</h2>
					<p className="text-slate-700 leading-relaxed">
						Under section 4(2) of the <em>Criminal Records Act</em>{' '}
						(for offences subject to the post-March 13, 2012 rules),
						two categories of convictions make an applicant
						statutorily ineligible for a record suspension:
					</p>

					<div className="space-y-4">
						<div className="rounded-xl border border-slate-200 bg-white p-6">
							<h3 className="mb-2 font-bold text-lg text-slate-900">
								1. Schedule 1 Sexual Offences Involving a Minor
								(and the Narrow s. 4(3) Exception)
							</h3>
							<p className="text-slate-700 text-sm leading-relaxed">
								Convictions listed in Schedule 1 of the{' '}
								<em>Criminal Records Act</em> involving a child
								are generally ineligible. However, under{' '}
								<strong>section 4(3)</strong>, you may still
								apply using the official{' '}
								<strong>Schedule 1 Exception Form</strong> if
								you demonstrate to the Parole Board of Canada
								that <strong>all three</strong> conditions were
								met:
							</p>
							<ol className="mt-3 list-decimal space-y-1.5 pl-5 text-slate-700 text-sm leading-relaxed">
								<li>
									You were <strong>not</strong> in a position
									of trust or authority toward the victim, and
									the victim was not in a relationship of
									dependency with you;
								</li>
								<li>
									You did <strong>not</strong> use, threaten
									to use, or attempt to use violence,
									intimidation, or coercion in relation to the
									victim; and
								</li>
								<li>
									You were{' '}
									<strong>less than 5 years older</strong>{' '}
									than the victim.
								</li>
							</ol>
						</div>

						<div className="rounded-xl border border-slate-200 bg-white p-6">
							<h3 className="mb-2 font-bold text-lg text-slate-900">
								2. Four or More Indictable Convictions With 2+
								Year Prison Sentences
							</h3>
							<p className="text-slate-700 text-sm leading-relaxed">
								Under section 4(2)(b), you are ineligible if you
								have been convicted of{' '}
								<strong>
									more than 3 (4 or more) indictable offences
								</strong>
								, where <strong>each</strong> offence carried a
								prison sentence of{' '}
								<strong>2 years or more</strong>. (Simple
								possession of cannabis convictions do not count
								toward this cap.)
							</p>
						</div>

						<p className="text-slate-600 text-sm leading-relaxed">
							<strong>Good Conduct Requirement:</strong> Even
							after your waiting period ends, the PBC must be
							satisfied that you have been of{' '}
							<strong>good conduct</strong> during the waiting
							period — meaning no new convictions, and police
							records are reviewed for any behaviour that calls
							good conduct into question. For indictable offences,
							you must also show how a record suspension provides
							a <em>measurable benefit</em> and sustains your
							rehabilitation.
						</p>
					</div>
				</section>

				{/* When You Do NOT Need a Record Suspension */}
				<section
					aria-labelledby="no-pardon-needed-heading"
					className="mt-14 space-y-5"
				>
					<h2
						className="font-bold text-2xl text-slate-900 sm:text-3xl"
						id="no-pardon-needed-heading"
					>
						When You Do NOT Need a Record Suspension
					</h2>
					<p className="text-slate-700 leading-relaxed">
						Do not pay a private agency to file a record suspension
						if your record falls into one of these four categories —
						the Parole Board of Canada does not handle them:
					</p>

					<div className="grid gap-4 sm:grid-cols-2">
						<div className="rounded-xl border border-slate-200 bg-white p-5">
							<h3 className="mb-1.5 font-bold text-base text-slate-900">
								Absolute Discharges
							</h3>
							<p className="text-slate-700 text-sm leading-relaxed">
								Automatically purged from CPIC by the RCMP{' '}
								<strong>1 year</strong> after the court decision
								if received on or after{' '}
								<strong>July 24, 1992</strong>. For discharges
								before July 24, 1992, send a free Purge Request
								to the RCMP.
							</p>
						</div>

						<div className="rounded-xl border border-slate-200 bg-white p-5">
							<h3 className="mb-1.5 font-bold text-base text-slate-900">
								Conditional Discharges
							</h3>
							<p className="text-slate-700 text-sm leading-relaxed">
								Automatically purged from CPIC by the RCMP{' '}
								<strong>3 years</strong> after the court
								decision if received on or after{' '}
								<strong>July 24, 1992</strong>. For earlier
								discharges, submit a free RCMP Purge Request.
							</p>
						</div>

						<div className="rounded-xl border border-slate-200 bg-white p-5">
							<h3 className="mb-1.5 font-bold text-base text-slate-900">
								Youth Records (YCJA)
							</h3>
							<p className="text-slate-700 text-sm leading-relaxed">
								Offences dealt with in youth court under the{' '}
								<em>Youth Criminal Justice Act</em> are sealed
								automatically after their statutory access
								period expires and do not require a PBC record
								suspension (unless an adult sentence was
								imposed).
							</p>
						</div>

						<div className="rounded-xl border border-slate-200 bg-white p-5">
							<h3 className="mb-1.5 font-bold text-base text-slate-900">
								Withdrawn, Dismissed, Stayed &amp; Peace Bonds
							</h3>
							<p className="text-slate-700 text-sm leading-relaxed">
								Non-conviction records are not handled by the
								PBC. Contact the arresting police service to
								request{' '}
								<strong>
									fingerprint and photograph destruction
								</strong>{' '}
								(wait 1 year for stayed charges, or until a
								peace bond expires).
							</p>
						</div>
					</div>
				</section>

				{/* FAQs */}
				<section
					aria-labelledby="eligibility-faq-heading"
					className="mt-14 space-y-4"
				>
					<h2
						className="font-bold text-2xl text-slate-900 sm:text-3xl"
						id="eligibility-faq-heading"
					>
						Frequently Asked Questions
					</h2>
					<div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
						{ELIGIBILITY_FAQS.map((faq) => (
							<details className="group p-5" key={faq.question}>
								<summary className="flex cursor-pointer list-none items-start gap-3 font-semibold text-base text-slate-900 marker:content-none focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2">
									<span
										aria-hidden="true"
										className="mt-1 inline-block shrink-0 text-primary transition-transform group-open:rotate-90"
									>
										&#9656;
									</span>
									<span>{faq.question}</span>
								</summary>
								<p className="mt-3 pl-6 text-slate-700 text-sm leading-relaxed">
									{faq.answer}
								</p>
							</details>
						))}
					</div>
				</section>

				{/* Related Guides */}
				<section
					aria-labelledby="related-guides-heading"
					className="mt-14 space-y-4"
				>
					<h2
						className="font-bold text-slate-900 text-xl"
						id="related-guides-heading"
					>
						Next Steps &amp; Related Guides
					</h2>
					<div className="grid gap-4 sm:grid-cols-3">
						<Link
							className="rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-primary"
							href="/cannabis-record-suspension"
						>
							<p className="font-bold text-slate-900 text-sm">
								Free Cannabis Pardon Guide &rarr;
							</p>
							<p className="mt-1 text-slate-600 text-xs leading-relaxed">
								$0 PBC fee and 0-year wait under Bill C-93 for
								simple possession.
							</p>
						</Link>
						<Link
							className="rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-primary"
							href="/diy-guide"
						>
							<p className="font-bold text-slate-900 text-sm">
								DIY Record Suspension Guide &rarr;
							</p>
							<p className="mt-1 text-slate-600 text-xs leading-relaxed">
								Step-by-step instructions to complete your own
								application for under $300.
							</p>
						</Link>
						<Link
							className="rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-primary"
							href="/pbc-service-portal"
						>
							<p className="font-bold text-slate-900 text-sm">
								PBC Service Portal Guide &rarr;
							</p>
							<p className="mt-1 text-slate-600 text-xs leading-relaxed">
								How to submit your application online and track
								status directly with PBC.
							</p>
						</Link>
					</div>
				</section>

				<GuideCta
					description="Not sure whether your hybrid offence was summary or indictable, or want us to verify your dates and court paperwork before you submit? Book a flat-fee $100 Orientation & Document Review or our $300 Full Assistance Package."
					heading="Need help confirming your exact eligibility?"
				/>

				<OfficialSources
					links={[
						{
							label: 'Parole Board of Canada — Determining Your Eligibility for a Record Suspension (Canada.ca)',
							href: PBC_ELIGIBILITY_URL,
						},
						{
							label: 'Parole Board of Canada — Applying for a Record Suspension (Canada.ca)',
							href: PBC_APPLYING_URL,
						},
						{
							label: 'Parole Board of Canada — Cannabis Record Suspensions (Canada.ca)',
							href: PBC_CANNABIS_URL,
						},
						{
							label: 'Parole Board of Canada — PBC Service Portal (Canada.ca)',
							href: PBC_PORTAL_URL,
						},
					]}
				/>
			</article>
		</main>
	)
}
