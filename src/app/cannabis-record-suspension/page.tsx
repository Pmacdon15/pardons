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
	PBC_CANNABIS_URL,
	PBC_ELIGIBILITY_URL,
	PBC_PORTAL_URL,
} from '@/lib/seo'

const PAGE_TITLE = 'Free Cannabis Record Suspension in Canada (Bill C-93 Guide)'
const PAGE_DESCRIPTION =
	'Apply for a free Canadian cannabis record suspension under Bill C-93: $0 PBC fee, 0-year waiting period, simplified document rules, and online PBC Service Portal filing.'

export const metadata = buildMetadata({
	title: PAGE_TITLE,
	description: PAGE_DESCRIPTION,
	path: '/cannabis-record-suspension',
	type: 'article',
	keywords: [
		'cannabis record suspension Canada',
		'Bill C-93 cannabis pardon free',
		'simple possession cannabis pardon online',
		'apply for cannabis record suspension PBC portal',
	],
})

const CANNABIS_HOW_TO_STEPS: HowToStepItem[] = [
	{
		name: 'Get your RCMP Certified Criminal Record',
		text: 'Visit an RCMP-accredited fingerprinting agency or participating local police service to have digital fingerprints taken and receive your Certified Criminal Record.',
	},
	{
		name: 'Request Local Police Records Checks',
		text: 'Obtain a Local Police Records Check from the police service for every Canadian municipality where you have lived for 3 months or more during the past 5 years.',
	},
	{
		name: 'Check if court documents are required',
		text: 'Under the simplified Bill C-93 rule, court documents are NOT required if your only sentence was a fine and your RCMP or local police record clearly shows simple possession of cannabis. Obtain court information only if you received a non-fine sentence (such as probation or jail) or if your record does not specify cannabis.',
	},
	{
		name: 'Prepare valid proof of identity',
		text: 'Make a clear copy of a valid government-issued photo ID showing your name and date of birth (plus legal name-change documents if your current name differs from your conviction record).',
	},
	{
		name: 'Submit online via the PBC Service Portal (or by mail)',
		text: 'Create an account on the official Parole Board of Canada Service Portal, complete the Cannabis Record Suspension application, upload your documents, and submit with $0 PBC fee.',
		url: PBC_PORTAL_URL,
	},
]

const CANNABIS_FAQS: FaqItem[] = [
	{
		question: 'Is a Canadian cannabis record suspension completely free?',
		answer: 'The Parole Board of Canada charges a $0 application fee for a Bill C-93 Cannabis Record Suspension (compared to $50 for a regular record suspension). However, third-party agencies and local police services may still charge modest fees for digital fingerprinting and local police records checks.',
	},
	{
		question:
			'Do I have to pay an old unpaid cannabis possession fine before applying?',
		answer: 'No. Under Bill C-93, unpaid fines and victim surcharges imposed for simple possession of cannabis do not have to be paid to qualify for a cannabis record suspension — and they do not block a regular record suspension either if you also have a non-cannabis conviction. Only non-fine parts of the sentence (like probation or imprisonment) must be completed.',
	},
	{
		question:
			'Do I need court documents for a simple possession of cannabis record suspension?',
		answer: 'Often no. If the only sentence you received for simple possession of cannabis was a fine (or victim surcharge) AND your RCMP Certified Criminal Record or Local Police Records Check clearly identifies the offence as simple possession of cannabis, you do not need to obtain court documents. You only need court documents if your sentence included probation or jail, or if your police record does not specify that the substance was cannabis.',
	},
	{
		question:
			'Can I apply for a cannabis record suspension online through the PBC Service Portal?',
		answer: 'Yes. The Parole Board of Canada now accepts Cannabis Record Suspension applications online through the official PBC Service Portal, where you can complete the guided form, upload digital copies of your supporting documents, and track your application status. Paper applications by mail also remain available.',
	},
	{
		question:
			'Will a cannabis record suspension guarantee entry to the United States?',
		answer: 'No. A Canadian record suspension removes your conviction from the Canadian CPIC database, which helps with Canadian employment, housing, and volunteering. However, U.S. Customs and Border Protection (CBP) is not bound by Canadian record suspensions; if U.S. border authorities already recorded your conviction or previously denied you entry, you may still need a U.S. entry waiver.',
	},
]

export default function CannabisRecordSuspensionPage() {
	return (
		<main className="grow">
			<JsonLd
				data={articleJsonLd({
					headline: PAGE_TITLE,
					description: PAGE_DESCRIPTION,
					path: '/cannabis-record-suspension',
				})}
			/>
			<JsonLd
				data={howToJsonLd({
					name: 'How to Apply for a Free Cannabis Record Suspension in Canada',
					description:
						'Step-by-step instructions to apply for a $0 PBC fee, no-wait Cannabis Record Suspension under Bill C-93 using the PBC Service Portal or mail.',
					estimatedCost: {
						currency: 'CAD',
						value: '0',
					},
					steps: CANNABIS_HOW_TO_STEPS,
				})}
			/>
			<JsonLd data={faqJsonLd(CANNABIS_FAQS)} />

			<GuideHeader
				badge="Bill C-93 Free Stream"
				breadcrumbs={[
					{ name: 'Home', path: '/' },
					{
						name: 'Cannabis Record Suspension',
						path: '/cannabis-record-suspension',
					},
				]}
				description="If your only Canadian criminal conviction is for simple possession of cannabis, Bill C-93 lets you seal your record with a $0 Parole Board of Canada fee, zero waiting period, and simplified online filing."
				title={PAGE_TITLE}
			/>

			<article className="container mx-auto max-w-4xl px-6 py-12">
				{/* Hero Highlight Summary */}
				<section
					aria-label="Key Bill C-93 highlights"
					className="grid gap-4 sm:grid-cols-3"
				>
					<div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
						<p className="font-extrabold text-3xl text-emerald-900">
							$0 PBC Fee
						</p>
						<p className="mt-1.5 text-emerald-950 text-sm leading-relaxed">
							The official Parole Board of Canada filing fee is
							100% waived under Bill C-93.
						</p>
					</div>
					<div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
						<p className="font-extrabold text-3xl text-emerald-900">
							0-Year Wait
						</p>
						<p className="mt-1.5 text-emerald-950 text-sm leading-relaxed">
							No 5- or 10-year waiting period once any non-fine
							sentence is finished.
						</p>
					</div>
					<div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
						<p className="font-extrabold text-3xl text-slate-900">
							Online Filing
						</p>
						<p className="mt-1.5 text-slate-700 text-sm leading-relaxed">
							Submit directly through the official{' '}
							<Link
								className="font-semibold text-primary underline underline-offset-2 hover:text-primary-hover"
								href="/pbc-service-portal"
							>
								PBC Service Portal
							</Link>{' '}
							or by mail.
						</p>
					</div>
				</section>

				{/* Who Qualifies */}
				<section
					aria-labelledby="who-qualifies-heading"
					className="mt-14 space-y-5"
				>
					<h2
						className="font-bold text-2xl text-slate-900 sm:text-3xl"
						id="who-qualifies-heading"
					>
						Who Qualifies Under Bill C-93?
					</h2>
					<p className="text-slate-700 leading-relaxed">
						Under Bill C-93 (in force since August 1, 2019), you
						qualify for the expedited, no-cost Cannabis Record
						Suspension stream if you meet <strong>both</strong> of
						these conditions:
					</p>

					<ul className="list-disc space-y-2.5 pl-6 text-slate-700 leading-relaxed">
						<li>
							<strong>
								Simple possession of cannabis convictions only:
							</strong>{' '}
							Your adult Canadian criminal record consists{' '}
							<em>only</em> of conviction(s) for simple possession
							of cannabis (for example, under section 4(1) of the{' '}
							<em>Controlled Drugs and Substances Act</em> or
							section 3(1) of the former{' '}
							<em>Narcotic Control Act</em>).
						</li>
						<li>
							<strong>
								Non-fine sentence components completed:
							</strong>{' '}
							You have finished any non-fine part of your
							sentence, such as probation, a conditional sentence,
							or imprisonment.
						</li>
					</ul>

					<div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-6">
						<h3 className="mb-2 font-bold text-emerald-950 text-lg">
							Unpaid Cannabis Fines &amp; Victim Surcharges Do NOT
							Block You
						</h3>
						<p className="text-emerald-950 text-sm leading-relaxed">
							Unlike regular record suspensions, you do{' '}
							<strong>not</strong> have to pay off an old fine or
							victim surcharge imposed for simple possession of
							cannabis before applying. An unpaid cannabis
							possession fine does not make you ineligible and
							does not delay your application.
						</p>
					</div>

					<p className="text-slate-600 text-sm leading-relaxed">
						<strong>Honest note on third-party costs:</strong> Even
						though the Parole Board of Canada charges{' '}
						<strong>$0</strong>, accredited fingerprinting agencies
						and some municipal police services still charge standard
						fees for taking digital fingerprints and issuing Local
						Police Records Checks. Never pay a private pardon
						company $600–$1,500+ for an application the federal
						government provides for free.
					</p>
				</section>

				{/* What Does NOT Qualify */}
				<section
					aria-labelledby="not-eligible-heading"
					className="mt-14 space-y-5"
				>
					<h2
						className="font-bold text-2xl text-slate-900 sm:text-3xl"
						id="not-eligible-heading"
					>
						What Does NOT Qualify for the Free Cannabis Stream
					</h2>
					<p className="text-slate-700 leading-relaxed">
						Bill C-93 applies strictly to{' '}
						<strong>simple possession</strong> of cannabis. You
						cannot use the free stream if your conviction was for:
					</p>

					<ul className="grid gap-3 sm:grid-cols-2">
						{[
							'Trafficking in cannabis',
							'Possession for the purpose of trafficking (PPT)',
							'Production, cultivation, or illegal growing',
							'Importing or exporting cannabis across borders',
							'Distributing or selling cannabis illegally',
							'Any non-cannabis Criminal Code or CDSA conviction',
						].map((item) => (
							<li
								className="rounded-xl border border-slate-200 bg-white px-4 py-3 font-medium text-slate-800 text-sm"
								key={item}
							>
								{item}
							</li>
						))}
					</ul>

					<div
						aria-labelledby="stream-comparison-caption"
						className="mt-6 overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-xs focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"
						role="region"
						// biome-ignore lint/a11y/noNoninteractiveTabindex: Scrollable table container requires keyboard focusability
						tabIndex={0}
					>
						<table className="w-full min-w-[560px] border-collapse text-left text-sm">
							<caption
								className="border-slate-200 border-b bg-slate-50 px-4 py-3 text-left font-semibold text-slate-900"
								id="stream-comparison-caption"
							>
								Free Cannabis Stream (Bill C-93) vs. Regular
								Record Suspension
							</caption>
							<thead>
								<tr className="border-slate-200 border-b bg-slate-100/80 text-slate-900">
									<th
										className="px-4 py-3 font-bold"
										scope="col"
									>
										Feature
									</th>
									<th
										className="px-4 py-3 font-bold"
										scope="col"
									>
										Cannabis Stream (Bill C-93)
									</th>
									<th
										className="px-4 py-3 font-bold"
										scope="col"
									>
										Regular Record Suspension
									</th>
								</tr>
							</thead>
							<tbody className="divide-y divide-slate-200 text-slate-700">
								<tr>
									<th
										className="bg-white px-4 py-3 font-semibold text-slate-900"
										scope="row"
									>
										Official PBC fee
									</th>
									<td className="px-4 py-3 font-semibold text-emerald-900">
										$0 CAD
									</td>
									<td className="px-4 py-3">$50 CAD</td>
								</tr>
								<tr>
									<th
										className="bg-white px-4 py-3 font-semibold text-slate-900"
										scope="row"
									>
										Waiting period
									</th>
									<td className="px-4 py-3 font-semibold text-emerald-900">
										0 years
									</td>
									<td className="px-4 py-3">
										5 or 10 years (3 or 5 yrs pre-2012)
									</td>
								</tr>
								<tr>
									<th
										className="bg-white px-4 py-3 font-semibold text-slate-900"
										scope="row"
									>
										Unpaid fines
									</th>
									<td className="px-4 py-3">
										Cannabis possession fines do not need to
										be paid
									</td>
									<td className="px-4 py-3">
										Non-cannabis fines &amp; restitution
										must be paid
									</td>
								</tr>
								<tr>
									<th
										className="bg-white px-4 py-3 font-semibold text-slate-900"
										scope="row"
									>
										Court documents
									</th>
									<td className="px-4 py-3">
										Not required if fine-only &amp; RCMP
										record shows cannabis
									</td>
									<td className="px-4 py-3">
										Required for every conviction
									</td>
								</tr>
								<tr>
									<th
										className="bg-white px-4 py-3 font-semibold text-slate-900"
										scope="row"
									>
										Online PBC Portal
									</th>
									<td className="px-4 py-3">
										Supported (and mail)
									</td>
									<td className="px-4 py-3">
										Supported (and mail)
									</td>
								</tr>
							</tbody>
						</table>
					</div>
				</section>

				{/* Mixed Records Section */}
				<section
					aria-labelledby="mixed-record-heading"
					className="mt-14 space-y-5"
				>
					<h2
						className="font-bold text-2xl text-slate-900 sm:text-3xl"
						id="mixed-record-heading"
					>
						What If You Have BOTH a Simple Cannabis Conviction AND
						Another Conviction?
					</h2>
					<p className="text-slate-700 leading-relaxed">
						If your record includes both a simple possession of
						cannabis conviction and another criminal conviction (for
						example, theft, assault, or impaired driving), you
						cannot use the free Bill C-93 application by itself.
						Instead, you submit a{' '}
						<strong>regular Record Suspension application</strong>{' '}
						($50 PBC fee) — and special Bill C-93 protections still
						work in your favour:
					</p>

					<ul className="list-disc space-y-2.5 pl-6 text-slate-700 leading-relaxed">
						<li>
							<strong>
								No penalty on your waiting period or good
								conduct:
							</strong>{' '}
							Your simple possession of cannabis conviction does{' '}
							<strong>not</strong> extend your waiting period and
							does not count against your good conduct assessment.
						</li>
						<li>
							<strong>
								Unpaid cannabis fines still do not have to be
								paid:
							</strong>{' '}
							You must pay all fines and restitution for your{' '}
							<em>non-cannabis</em> convictions, but any unpaid
							fine or victim surcharge strictly for simple
							possession of cannabis will not block your
							application.
						</li>
						<li>
							<strong>Standard rules for the other crime:</strong>{' '}
							Your waiting period (5/10 years, or 3/5 years for
							pre-2012 offences) and the $50 PBC fee are
							calculated based on your non-cannabis conviction(s).
						</li>
					</ul>

					<p className="text-slate-700 text-sm leading-relaxed">
						Not sure when your non-cannabis waiting period ends? Use
						our{' '}
						<Link
							className="font-semibold text-primary underline underline-offset-2 hover:text-primary-hover"
							href="/eligibility"
						>
							Record Suspension Eligibility &amp; Wait-Time
							Calculator
						</Link>{' '}
						to check your exact timeline.
					</p>
				</section>

				{/* Step-by-Step Process */}
				<section
					aria-labelledby="steps-heading"
					className="mt-14 space-y-5"
				>
					<h2
						className="font-bold text-2xl text-slate-900 sm:text-3xl"
						id="steps-heading"
					>
						Step-by-Step Cannabis Record Suspension Process
					</h2>
					<p className="text-slate-700 leading-relaxed">
						Follow these five steps to apply directly to the Parole
						Board of Canada without paying unnecessary agency fees:
					</p>

					<ol className="space-y-4">
						{CANNABIS_HOW_TO_STEPS.map((step, index) => (
							<li
								className="rounded-xl border border-slate-200 bg-white p-5"
								key={step.name}
							>
								<div className="flex items-start gap-4">
									<span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary font-bold text-sm text-white">
										{index + 1}
									</span>
									<div>
										<h3 className="font-bold text-base text-slate-900">
											{step.name}
										</h3>
										<p className="mt-1.5 text-slate-700 text-sm leading-relaxed">
											{step.text}
										</p>
									</div>
								</div>
							</li>
						))}
					</ol>

					<div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
						<h3 className="mb-2 font-bold text-lg text-slate-900">
							When You Can Skip Court Documents Completely
						</h3>
						<p className="text-slate-700 text-sm leading-relaxed">
							One of the biggest time-savers in the Bill C-93
							stream is the simplified court document rule: if
							your <strong>only sentence was a fine</strong> (or
							victim surcharge) and your RCMP Certified Criminal
							Record or Local Police Records Check clearly states
							that the conviction was for{' '}
							<strong>simple possession of cannabis</strong>, you
							do <strong>not</strong> need to track down old
							courthouse files. You only need court documents if
							you received probation/jail or if your RCMP record
							lists a generic controlled substance without naming
							cannabis.
						</p>
					</div>
				</section>

				{/* FAQs */}
				<section
					aria-labelledby="cannabis-faq-heading"
					className="mt-14 space-y-4"
				>
					<h2
						className="font-bold text-2xl text-slate-900 sm:text-3xl"
						id="cannabis-faq-heading"
					>
						Frequently Asked Questions
					</h2>
					<div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
						{CANNABIS_FAQS.map((faq) => (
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
					aria-labelledby="cannabis-related-heading"
					className="mt-14 space-y-4"
				>
					<h2
						className="font-bold text-slate-900 text-xl"
						id="cannabis-related-heading"
					>
						Related Guides &amp; Resources
					</h2>
					<div className="grid gap-4 sm:grid-cols-3">
						<Link
							className="rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-primary"
							href="/eligibility"
						>
							<p className="font-bold text-slate-900 text-sm">
								Eligibility &amp; Wait Calculator &rarr;
							</p>
							<p className="mt-1 text-slate-600 text-xs leading-relaxed">
								Check waiting periods if you also have a
								non-cannabis conviction.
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
								Step-by-step walkthrough of filing online with
								the Parole Board of Canada.
							</p>
						</Link>
						<Link
							className="rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-primary"
							href="/diy-guide"
						>
							<p className="font-bold text-slate-900 text-sm">
								Full DIY Record Suspension Guide &rarr;
							</p>
							<p className="mt-1 text-slate-600 text-xs leading-relaxed">
								Everything you need to gather fingerprints,
								police checks, and court records.
							</p>
						</Link>
					</div>
				</section>

				<GuideCta
					description="Most people with a simple cannabis possession conviction can complete their free application themselves in a few hours. If your RCMP record doesn't specify cannabis, or you have a mixed record and want a second pair of eyes, we offer a $100 Orientation & Document Review."
					heading="Have a mixed record or missing court details?"
				/>

				<OfficialSources
					links={[
						{
							label: 'Parole Board of Canada — Cannabis Record Suspensions (Canada.ca)',
							href: PBC_CANNABIS_URL,
						},
						{
							label: 'Parole Board of Canada — PBC Service Portal (Canada.ca)',
							href: PBC_PORTAL_URL,
						},
						{
							label: 'Parole Board of Canada — Determining Your Eligibility (Canada.ca)',
							href: PBC_ELIGIBILITY_URL,
						},
						{
							label: 'Parole Board of Canada — Applying for a Record Suspension (Canada.ca)',
							href: PBC_APPLYING_URL,
						},
					]}
				/>
			</article>
		</main>
	)
}
