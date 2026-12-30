import {
	AlertTriangle,
	ArrowRight,
	CheckCircle2,
	ChevronDown,
	Clock,
	ExternalLink,
	FileText,
} from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { JsonLd } from '@/components/json-ld'
import { GuideCta, GuideHeader, OfficialSources } from '@/components/page-shell'
import {
	articleJsonLd,
	buildMetadata,
	type FaqItem,
	faqJsonLd,
	type HowToStepItem,
	howToJsonLd,
	PBC_APPLYING_URL,
	PBC_ELIGIBILITY_URL,
	PBC_GUIDE_PDF_URL,
	PBC_PORTAL_URL,
	SITE_URL,
} from '@/lib/seo'

const PAGE_PATH = '/diy-guide'
const PAGE_TITLE =
	'DIY Canadian Record Suspension Guide: 10-Step Checklist (2026)'
const PAGE_DESCRIPTION =
	'Apply for a Canadian pardon (record suspension) yourself for under $300. Follow our verified 10-step 2026 DIY checklist covering RCMP fingerprints, court records, police checks, Measurable Benefit form, and PBC submission.'

export const metadata: Metadata = buildMetadata({
	title: PAGE_TITLE,
	description: PAGE_DESCRIPTION,
	path: PAGE_PATH,
	type: 'article',
	keywords: [
		'DIY Canadian pardon application',
		'how to apply for a record suspension yourself Canada',
		'record suspension application checklist Canada',
		'measurable benefit form record suspension',
		'apply for Canadian pardon without a lawyer',
	],
})

const DIY_STEPS: Array<HowToStepItem & { note?: string }> = [
	{
		name: 'Confirm your eligibility and waiting period',
		text: 'Before spending a dollar, confirm that every part of your sentence is completely finished — including jail time, parole, probation, fines, victim fine surcharges, and restitution — and that the required waiting period has elapsed (5 years for summary convictions, 10 years for indictable convictions, or 0 years for eligible Bill C-93 cannabis simple possession offences). Also verify that none of your offences are excluded under Schedule 1 or the three-or-more indictable conviction rule.',
		url: `${SITE_URL}/eligibility`,
		note: 'Your waiting period clock starts only on the date your final fine, surcharge, or probation term was fully satisfied.',
	},
	{
		name: 'Get RCMP-accredited electronic fingerprints',
		text: 'Book an appointment with an RCMP-accredited digital fingerprinting agency or a local police service that offers electronic fingerprinting. Explicitly specify the reason as "for Record Suspension." You will pay the $25 RCMP federal processing fee plus the agency fee (typically $50–$75). The RCMP will mail your official Certified Criminal Record (or Certification of No Criminal Record) directly to your home address.',
		url: `${SITE_URL}/cost`,
		note: 'Always request fingerprints specifically "for Record Suspension" — an employment or volunteer check will be rejected by the PBC.',
	},
	{
		name: 'Request Court Information Forms / Proof of Conviction',
		text: 'Once you receive your RCMP Certified Criminal Record, contact every courthouse where a conviction occurred and request a completed Court Information Form (or official court proof of conviction). Each document must show the exact conviction date, court location, Criminal Code or federal statute offence, complete sentence, arresting police force, and proof that all fines, victim fine surcharges, and restitution orders were paid in full.',
		url: PBC_GUIDE_PDF_URL,
		note: 'Courthouse archive retrieval can take 2 to 8 weeks, especially for older convictions — start this step immediately after your RCMP record arrives.',
	},
	{
		name: 'Request your Military Conduct Sheet (if applicable)',
		text: 'If you ever served in the Canadian Armed Forces (Regular Force or Reserve), you must include a certified copy of your Military Conduct Sheet. Current members request it through their Commanding Officer; former members request it through the Directorate of Access to Information and Privacy (DAIP) or Library and Archives Canada depending on their release date. Skip this step if you never served.',
		url: PBC_APPLYING_URL,
	},
	{
		name: 'Obtain Local Police Records Checks (past 5 years)',
		text: 'Obtain an official Local Police Records Check from the police service covering your current address AND from every city, town, or jurisdiction where you lived for 3 months or more during the past 5 years. Bring your RCMP Certified Criminal Record and two pieces of ID when requesting each check. Critical rule: Local Police Records Checks are valid for only 12 months from their date of issue.',
		url: `${SITE_URL}${PAGE_PATH}#common-mistakes`,
		note: 'Do not order Local Police Records Checks until your RCMP record and court records are underway so the 12-month clock does not expire while you wait.',
	},
	{
		name: 'Photocopy or scan valid government-issued photo ID',
		text: 'Make a clear, legible copy (or scan for online submission) of one piece of valid government-issued photo identification displaying your full legal name, date of birth, photo, and signature — such as a Canadian driver’s licence, provincial or territorial photo ID card, passport, permanent resident card, or Certificate of Indian Status.',
		url: PBC_GUIDE_PDF_URL,
	},
	{
		name: 'Complete the Schedule 1 Exception Form (only if applicable)',
		text: 'Under section 4(3) of the Criminal Records Act, most Schedule 1 offences (sexual offences involving a child) are permanently ineligible. However, a narrow statutory exception exists if you were within 5 years of the victim’s age, were not in a position of trust or authority, and no violence or coercion was involved. Only complete the Schedule 1 Exception Form if this narrow exception applies to your conviction.',
		url: `${SITE_URL}/eligibility`,
	},
	{
		name: 'Write the Measurable Benefit / Sustained Rehabilitation Form',
		text: 'Required if your first offence was committed on or after June 29, 2010. This written statement is your opportunity to show the Parole Board how a record suspension will provide a measurable benefit to your life and how you have demonstrated sustained rehabilitation since your conviction. Write clearly, honestly, and with specific examples.',
		url: `${SITE_URL}${PAGE_PATH}#measurable-benefit`,
		note: 'Take your time on this form — specific, factual details carry far more weight than generic one-sentence answers.',
	},
	{
		name: 'Complete the Record Suspension Application Form & Consent/Privacy Form',
		text: 'Fill out the official Record Suspension Application Form (online in the PBC Service Portal or using the official PDF) along with the Consent/Privacy Form. Double-check that every legal name, former name, alias, date of birth, and 5-year address matches your RCMP record and police checks. Remember that the signed Consent/Privacy Form is also valid for only 12 months.',
		url: PBC_GUIDE_PDF_URL,
	},
	{
		name: 'Submit online via the PBC Service Portal or by mail with the $50 fee',
		text: 'Submit your completed package electronically through the PBC Service Portal (launched October 1, 2026) and pay the $50 PBC processing fee online by credit or debit card, or mail your paper application to the Parole Board of Canada in Ottawa with a $50 certified cheque, money order, bank draft, or credit card payment form. Eligible cannabis simple possession applications have a $0 PBC fee.',
		url: `${SITE_URL}/pbc-service-portal`,
		note: 'Keep full copies — and all original stamped paper records if filing online — until the PBC sends your final written decision.',
	},
]

const TIMELINE_ROWS = [
	{
		stage: 'Document Gathering & Fingerprinting',
		timeframe: '~2 to 4 months',
		details:
			'RCMP electronic fingerprint turnaround (typically 1–4 weeks if convictions exist), courthouse record requests, and municipal Local Police Records Checks.',
	},
	{
		stage: 'PBC Review — Summary Convictions',
		timeframe: 'Within ~6 months',
		details:
			'Official PBC service standard once a complete application is accepted for processing. Applies when all convictions were summary offences.',
	},
	{
		stage: 'PBC Review — Indictable Convictions',
		timeframe: 'Within ~12 months',
		details:
			'Official PBC service standard once a complete application is accepted. Applies if you have one or more indictable convictions.',
	},
	{
		stage: 'Proposed Refusal / Additional Inquiries',
		timeframe: 'Up to 24 months',
		details:
			'Applies when the PBC conducts further inquiries or proposes to refuse a record suspension and invites you to submit written or oral representations.',
	},
]

const COMMON_MISTAKES = [
	{
		title: 'Expired Local Police Records Checks or Consent Forms (>12 Months)',
		detail: 'Both Local Police Records Checks and the signed Consent/Privacy Form expire 12 months after they are issued or signed. Submitting even one check that is 12 months and 1 day old will cause your file to be returned.',
	},
	{
		title: 'Unpaid Fines, Victim Fine Surcharges, or Restitution',
		detail: 'Even a small forgotten victim fine surcharge means your sentence is legally incomplete. Worse, the 5-year or 10-year waiting period only starts once the final dollar is paid, so verify $0 balances with every courthouse first.',
	},
	{
		title: 'Missing a 5-Year Address Police Check',
		detail: 'Applicants frequently remember their current city but forget a town where they lived for 4 months three years ago. You need a Local Police Records Check for every municipality where you resided for 3 or more months within the last 5 years.',
	},
	{
		title: 'Wrong Fingerprint Purpose',
		detail: 'Ordering a standard criminal record check for employment or volunteering instead of RCMP electronic fingerprints specifically "for Record Suspension" wastes time and agency fees because the PBC cannot accept employment checks.',
	},
	{
		title: 'Thin or Vague Measurable Benefit Statement',
		detail: 'Writing two generic lines such as "I want a better job" without explaining concrete steps you have taken to stay law-abiding — or specific career, licensing, volunteer, or family barriers the record creates — invites follow-up inquiries or proposed refusal.',
	},
]

const DIY_FAQS: FaqItem[] = [
	{
		question:
			'Do I need a lawyer or pardon company to apply for a record suspension in Canada?',
		answer: 'No. The Parole Board of Canada explicitly states that you do not need a lawyer, paralegal, or third-party pardon company to apply. Using a private company does not speed up PBC review times, does not give you special access, and cannot guarantee approval. Most straightforward applications can be completed independently for under $300 CAD.',
	},
	{
		question:
			'How long are Local Police Records Checks and Consent Forms valid?',
		answer: 'Local Police Records Checks and the signed Consent/Privacy Form are valid for 12 months from their date of issue or signature. Always gather your RCMP Certified Criminal Record and slower courthouse records first, then order your municipal police checks last so they are fresh when you submit.',
	},
	{
		question:
			'What if a courthouse tells me my old conviction records were destroyed or archived?',
		answer: 'If a courthouse cannot locate older physical records due to retention schedules, ask the court clerk for an official signed letter on court letterhead confirming the record was destroyed or is no longer available, along with any remaining electronic docket summary or proof that no fines remain outstanding. Include that official letter with your application.',
	},
	{
		question:
			'Who has to complete the Measurable Benefit / Sustained Rehabilitation Form?',
		answer: 'You must complete the Measurable Benefit / Sustained Rehabilitation Form if your first offence was committed on or after June 29, 2010 (or if you are applying under the current post-2010 eligibility rules). Applicants whose first offence occurred before June 29, 2010 generally fall under historical good-conduct criteria, though you should always confirm against the official PBC Guide.',
	},
	{
		question:
			'How much does it cost to complete a Canadian record suspension myself?',
		answer: 'Most DIY applicants spend between $175 and $300 CAD in total: $50 for the PBC processing fee ($0 for eligible cannabis simple possession), $25 for the RCMP federal fee, roughly $50–$75 for accredited electronic fingerprinting, $35–$100 per Local Police Records Check, and $0–$50+ per courthouse for proof of conviction.',
	},
]

export default function DiyGuidePage() {
	return (
		<main className="grow" id="main-content">
			<JsonLd
				data={[
					articleJsonLd({
						headline: PAGE_TITLE,
						description: PAGE_DESCRIPTION,
						path: PAGE_PATH,
					}),
					howToJsonLd({
						name: 'How to Apply for a Canadian Record Suspension Yourself (DIY)',
						description:
							'Step-by-step 10-point checklist to gather documents, complete forms, and submit a Canadian record suspension application directly to the Parole Board of Canada.',
						estimatedCost: { currency: 'CAD', value: '250' },
						steps: DIY_STEPS.map(({ name, text, url }) => ({
							name,
							text,
							url,
						})),
					}),
					faqJsonLd(DIY_FAQS),
				]}
			/>

			<GuideHeader
				badge="Free 2026 DIY Guide"
				breadcrumbs={[
					{ name: 'Home', path: '/' },
					{ name: 'DIY Record Suspension Guide', path: PAGE_PATH },
				]}
				description="The Parole Board of Canada explicitly confirms you do not need a lawyer or a $1,000+ pardon company to clear your Canadian criminal record. Follow this verified 10-step checklist to complete your application yourself for under $300."
				title={PAGE_TITLE}
			/>

			<article className="mx-auto max-w-4xl px-6 py-12 md:py-16">
				{/* Reassuring intro + direct official links */}
				<section
					aria-labelledby="diy-intro-heading"
					className="mb-12 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8"
				>
					<h2
						className="mb-3 font-bold text-slate-900 text-xl sm:text-2xl"
						id="diy-intro-heading"
					>
						Yes — You Can Apply on Your Own for Under $300
					</h2>
					<p className="mb-5 text-slate-700 leading-relaxed">
						Every Canadian has direct access to the exact same
						forms, instructions, and Parole Board of Canada review
						queue used by private agencies. With the PBC fee set at{' '}
						<strong className="font-semibold text-slate-900">
							$50
						</strong>{' '}
						(and{' '}
						<strong className="font-semibold text-slate-900">
							$0
						</strong>{' '}
						for cannabis simple possession only) and the launch of
						the{' '}
						<Link
							className="font-medium text-primary underline decoration-primary/40 underline-offset-2 hover:text-primary-hover"
							href="/pbc-service-portal"
						>
							PBC Service Portal
						</Link>{' '}
						on October 1, 2026, doing it yourself is more
						straightforward than ever.
					</p>
					<div className="flex flex-wrap gap-3">
						<a
							className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 font-semibold text-sm text-white transition-colors hover:bg-primary-hover"
							href={PBC_GUIDE_PDF_URL}
							rel="noopener noreferrer"
							target="_blank"
						>
							<FileText aria-hidden="true" className="size-4" />
							Download Official PBC Guide (PDF)
							<ExternalLink
								aria-hidden="true"
								className="size-4"
							/>
						</a>
						<a
							className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 font-semibold text-slate-800 text-sm transition-colors hover:bg-slate-100"
							href={PBC_PORTAL_URL}
							rel="noopener noreferrer"
							target="_blank"
						>
							Open Official PBC Service Portal
							<ExternalLink
								aria-hidden="true"
								className="size-4"
							/>
						</a>
					</div>
				</section>

				{/* Complete 10-Step Checklist */}
				<section aria-labelledby="ten-step-checklist" className="mb-14">
					<h2
						className="mb-3 font-extrabold text-2xl text-slate-900 tracking-tight sm:text-3xl"
						id="ten-step-checklist"
					>
						The 10-Step DIY Record Suspension Checklist
					</h2>
					<p className="mb-8 text-slate-700 leading-relaxed">
						Work through these steps in sequence. Gathering
						fingerprints and court records first protects you from
						letting time-sensitive police checks expire before you
						are ready to submit.
					</p>

					<ol className="space-y-6">
						{DIY_STEPS.map((step, index) => (
							<li
								className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs"
								key={step.name}
							>
								<div className="flex items-start gap-4">
									<span
										aria-hidden="true"
										className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary font-bold text-sm text-white"
									>
										{index + 1}
									</span>
									<div className="min-w-0 flex-1 space-y-2.5">
										<h3 className="font-bold text-lg text-slate-900">
											{step.name}
										</h3>
										<p className="text-slate-700 leading-relaxed">
											{step.text}
										</p>
										{step.note && (
											<p className="rounded-lg bg-slate-50 px-3.5 py-2 text-slate-700 text-sm">
												<strong className="font-semibold text-slate-900">
													Key reminder:
												</strong>{' '}
												{step.note}
											</p>
										)}
									</div>
								</div>
							</li>
						))}
					</ol>
				</section>

				{/* Deep-dive callout: Measurable Benefit / Sustained Rehabilitation Form */}
				<section
					aria-labelledby="measurable-benefit"
					className="mb-14 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8"
				>
					<h2
						className="mb-3 font-extrabold text-2xl text-slate-900 tracking-tight"
						id="measurable-benefit"
					>
						How to Write a Strong Measurable Benefit &amp; Sustained
						Rehabilitation Form
					</h2>
					<p className="mb-5 text-slate-700 leading-relaxed">
						If your first offence occurred on or after{' '}
						<strong className="font-semibold text-slate-900">
							June 29, 2010
						</strong>
						, the Parole Board of Canada must be satisfied that
						granting a record suspension will provide a{' '}
						<strong className="font-semibold text-slate-900">
							measurable benefit
						</strong>{' '}
						and help sustain your rehabilitation in society. Clear,
						honest, specific answers make a major difference.
					</p>
					<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
						<div className="rounded-xl border border-slate-200 bg-white p-5">
							<h3 className="mb-2 flex items-center gap-2 font-bold text-base text-slate-900">
								<CheckCircle2
									aria-hidden="true"
									className="size-4 text-primary"
								/>
								What to Include
							</h3>
							<ul className="list-disc space-y-1.5 pl-5 text-slate-700 text-sm leading-relaxed">
								<li>
									<strong className="font-semibold text-slate-900">
										Employment &amp; licensing:
									</strong>{' '}
									Specific roles, promotions, bonding, or
									professional licences blocked by background
									checks.
								</li>
								<li>
									<strong className="font-semibold text-slate-900">
										Education &amp; training:
									</strong>{' '}
									Diplomas, trades certifications, or courses
									completed since your conviction.
								</li>
								<li>
									<strong className="font-semibold text-slate-900">
										Rehabilitation steps:
									</strong>{' '}
									Counselling, anger management, substance
									recovery programs, or positive lifestyle
									changes.
								</li>
								<li>
									<strong className="font-semibold text-slate-900">
										Community &amp; family impact:
									</strong>{' '}
									Volunteering, coaching, caregiving, or
									financial stability for your dependants.
								</li>
							</ul>
						</div>
						<div className="rounded-xl border border-slate-200 bg-white p-5">
							<h3 className="mb-2 flex items-center gap-2 font-bold text-base text-slate-900">
								<AlertTriangle
									aria-hidden="true"
									className="size-4 text-primary"
								/>
								What to Avoid
							</h3>
							<ul className="list-disc space-y-1.5 pl-5 text-slate-700 text-sm leading-relaxed">
								<li>
									Minimizing the offence or blaming police,
									courts, or others — the Board expects
									straightforward accountability.
								</li>
								<li>
									Leaving sections blank or answering with a
									single vague phrase like &ldquo;to move on
									with my life.&rdquo;
								</li>
								<li>
									Exaggerating claims that cannot be backed up
									by dates, employers, certificates, or
									reference details.
								</li>
								<li>
									Skipping explanations for any non-conviction
									police contacts shown on your Local Police
									Records Check.
								</li>
							</ul>
						</div>
					</div>
				</section>

				{/* Realistic Timeline Table */}
				<section aria-labelledby="diy-timeline" className="mb-14">
					<div className="mb-3 flex items-center gap-2.5">
						<Clock
							aria-hidden="true"
							className="size-6 text-primary"
						/>
						<h2
							className="font-extrabold text-2xl text-slate-900 tracking-tight sm:text-3xl"
							id="diy-timeline"
						>
							Realistic DIY Record Suspension Timeline (2026)
						</h2>
					</div>
					<p className="mb-6 text-slate-700 leading-relaxed">
						Your total timeline consists of two separate phases:
						gathering your documents and waiting for the Parole
						Board of Canada&apos;s formal review.
					</p>

					<div className="overflow-x-auto rounded-xl border border-slate-200">
						<table className="w-full min-w-[580px] border-collapse text-left text-sm">
							<caption className="border-slate-200 border-b bg-slate-50 px-5 py-3 text-left font-semibold text-slate-900">
								Estimated Document Preparation Time and Official
								PBC Review Service Standards
							</caption>
							<thead className="bg-slate-100 text-slate-900">
								<tr>
									<th
										className="border-slate-200 border-b px-5 py-3.5 font-bold"
										scope="col"
									>
										Stage
									</th>
									<th
										className="border-slate-200 border-b px-5 py-3.5 font-bold"
										scope="col"
									>
										Typical Timeframe
									</th>
									<th
										className="border-slate-200 border-b px-5 py-3.5 font-bold"
										scope="col"
									>
										What Happens
									</th>
								</tr>
							</thead>
							<tbody className="divide-y divide-slate-200 bg-white">
								{TIMELINE_ROWS.map((row) => (
									<tr key={row.stage}>
										<th
											className="px-5 py-4 align-top font-semibold text-slate-900"
											scope="row"
										>
											{row.stage}
										</th>
										<td className="whitespace-nowrap px-5 py-4 align-top font-semibold text-primary">
											{row.timeframe}
										</td>
										<td className="px-5 py-4 align-top text-slate-700">
											{row.details}
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>

					<p className="mt-4 text-slate-600 text-sm leading-relaxed">
						<strong className="font-semibold text-slate-800">
							Note on PBC operational delays:
						</strong>{' '}
						While the Parole Board publishes 6-, 12-, and 24-month
						service standards, actual processing times can stretch
						longer during periods of high application volume. Filing
						an error-free digital package through the{' '}
						<Link
							className="font-medium text-primary underline decoration-primary/40 underline-offset-2 hover:text-primary-hover"
							href="/pbc-service-portal"
						>
							PBC Service Portal
						</Link>{' '}
						is the best way to avoid preventable administrative
						returns.
					</p>
				</section>

				{/* Common Mistakes */}
				<section aria-labelledby="common-mistakes" className="mb-14">
					<h2
						className="mb-3 font-extrabold text-2xl text-slate-900 tracking-tight sm:text-3xl"
						id="common-mistakes"
					>
						5 Common Mistakes That Cause Applications to Be Returned
					</h2>
					<p className="mb-6 text-slate-700 leading-relaxed">
						When the Parole Board finds a missing or expired
						document, your application is returned unprocessed —
						which can force you to re-order police checks that age
						past 12 months. Avoid these five frequent pitfalls:
					</p>
					<ul className="space-y-4">
						{COMMON_MISTAKES.map((item) => (
							<li
								className="rounded-xl border border-slate-200 bg-white p-5"
								key={item.title}
							>
								<h3 className="mb-1.5 flex items-center gap-2 font-bold text-base text-slate-900">
									<AlertTriangle
										aria-hidden="true"
										className="size-4 shrink-0 text-primary"
									/>
									{item.title}
								</h3>
								<p className="text-slate-700 text-sm leading-relaxed">
									{item.detail}
								</p>
							</li>
						))}
					</ul>
				</section>

				{/* FAQ */}
				<section aria-labelledby="diy-faq-heading" className="mb-14">
					<h2
						className="mb-6 font-extrabold text-2xl text-slate-900 tracking-tight sm:text-3xl"
						id="diy-faq-heading"
					>
						DIY Record Suspension Frequently Asked Questions
					</h2>
					<div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
						{DIY_FAQS.map((faq) => (
							<details
								className="group p-5 sm:p-6"
								key={faq.question}
							>
								<summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-base text-slate-900 marker:content-none">
									<span>{faq.question}</span>
									<ChevronDown
										aria-hidden="true"
										className="size-5 shrink-0 text-slate-600 transition-transform duration-200 group-open:rotate-180"
									/>
								</summary>
								<p className="mt-3 pr-8 text-slate-700 leading-relaxed">
									{faq.answer}
								</p>
							</details>
						))}
					</div>
				</section>

				{/* Internal Navigation Links */}
				<section aria-labelledby="diy-related-guides" className="mb-4">
					<h2
						className="mb-4 font-bold text-slate-900 text-xl"
						id="diy-related-guides"
					>
						Helpful Next Steps
					</h2>
					<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
						<Link
							className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-primary"
							href="/pbc-service-portal"
						>
							<div>
								<p className="font-bold text-slate-900">
									PBC Service Portal Guide
								</p>
								<p className="mt-1 text-slate-600 text-sm">
									Step-by-step online submission walkthrough.
								</p>
							</div>
							<span className="mt-3 inline-flex items-center gap-1 font-semibold text-primary text-xs">
								Read guide
								<ArrowRight
									aria-hidden="true"
									className="size-3.5"
								/>
							</span>
						</Link>
						<Link
							className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-primary"
							href="/cost"
						>
							<div>
								<p className="font-bold text-slate-900">
									2026 Fee Breakdown
								</p>
								<p className="mt-1 text-slate-600 text-sm">
									See exact DIY costs vs. pardon companies.
								</p>
							</div>
							<span className="mt-3 inline-flex items-center gap-1 font-semibold text-primary text-xs">
								View costs
								<ArrowRight
									aria-hidden="true"
									className="size-3.5"
								/>
							</span>
						</Link>
						<Link
							className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-primary"
							href="/eligibility"
						>
							<div>
								<p className="font-bold text-slate-900">
									Eligibility Rules
								</p>
								<p className="mt-1 text-slate-600 text-sm">
									Confirm waiting periods and exceptions.
								</p>
							</div>
							<span className="mt-3 inline-flex items-center gap-1 font-semibold text-primary text-xs">
								Check eligibility
								<ArrowRight
									aria-hidden="true"
									className="size-3.5"
								/>
							</span>
						</Link>
						<Link
							className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-primary"
							href="/cannabis-record-suspension"
						>
							<div>
								<p className="font-bold text-slate-900">
									Cannabis Record Suspension
								</p>
								<p className="mt-1 text-slate-600 text-sm">
									$0 PBC fee under Bill C-93.
								</p>
							</div>
							<span className="mt-3 inline-flex items-center gap-1 font-semibold text-primary text-xs">
								Learn more
								<ArrowRight
									aria-hidden="true"
									className="size-3.5"
								/>
							</span>
						</Link>
						<Link
							className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-primary"
							href="/faq"
						>
							<div>
								<p className="font-bold text-slate-900">
									Full FAQ Library
								</p>
								<p className="mt-1 text-slate-600 text-sm">
									Common questions on pardons and US travel.
								</p>
							</div>
							<span className="mt-3 inline-flex items-center gap-1 font-semibold text-primary text-xs">
								Browse FAQs
								<ArrowRight
									aria-hidden="true"
									className="size-3.5"
								/>
							</span>
						</Link>
						<Link
							className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-primary"
							href="/contact"
						>
							<div>
								<p className="font-bold text-slate-900">
									Contact Pardons Are Us
								</p>
								<p className="mt-1 text-slate-600 text-sm">
									Optional $100 review or $300 full support.
								</p>
							</div>
							<span className="mt-3 inline-flex items-center gap-1 font-semibold text-primary text-xs">
								Get in touch
								<ArrowRight
									aria-hidden="true"
									className="size-3.5"
								/>
							</span>
						</Link>
					</div>
				</section>

				<GuideCta
					description="Doing it yourself saves hundreds of dollars — and if you ever get stuck on court records, police checks, or your Measurable Benefit statement, you can book our $100 Orientation & Document Review or $300 Full Assistance Package with zero hidden fees."
					heading="Doing it yourself, but want an expert check before submitting?"
				/>

				<OfficialSources
					links={[
						{
							label: 'Parole Board of Canada — Official Record Suspension Application Guide (PDF)',
							href: PBC_GUIDE_PDF_URL,
						},
						{
							label: 'Parole Board of Canada — PBC Service Portal (Canada.ca)',
							href: PBC_PORTAL_URL,
						},
						{
							label: 'Parole Board of Canada — Applying for a Record Suspension (Canada.ca)',
							href: PBC_APPLYING_URL,
						},
						{
							label: 'Parole Board of Canada — Determining Your Eligibility (Canada.ca)',
							href: PBC_ELIGIBILITY_URL,
						},
					]}
				/>
			</article>
		</main>
	)
}
