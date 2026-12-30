import {
	AlertTriangle,
	ArrowRight,
	CheckCircle2,
	ChevronDown,
	DollarSign,
	ShieldCheck,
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
	PBC_APPLYING_URL,
	PBC_CANNABIS_URL,
	PBC_ELIGIBILITY_URL,
	PBC_GUIDE_PDF_URL,
	PBC_PORTAL_URL,
} from '@/lib/seo'

const PAGE_PATH = '/cost'
const PAGE_TITLE =
	'How Much Does a Pardon (Record Suspension) Cost in Canada? (2026)'
const PAGE_DESCRIPTION =
	'Full 2026 Canadian pardon (record suspension) cost breakdown: $50 PBC fee ($0 cannabis), RCMP fingerprints, local police checks, court fees, and DIY (<$300) vs. pardon company pricing.'

export const metadata: Metadata = buildMetadata({
	title: PAGE_TITLE,
	description: PAGE_DESCRIPTION,
	path: PAGE_PATH,
	type: 'article',
	keywords: [
		'how much does a pardon cost in Canada',
		'record suspension cost Canada 2026',
		'PBC $50 application fee',
		'pardon company cost vs DIY Canada',
		'Canadian record suspension fees breakdown',
	],
})

const FEE_BREAKDOWN_ROWS = [
	{
		item: 'Parole Board of Canada (PBC) Processing Fee',
		cost: '$50.00',
		whoPaid: 'Parole Board of Canada',
		notes: 'Fixed nationwide since January 1, 2022 (reduced from $631+). Cannot be waived except for Bill C-93 cannabis simple possession applications ($0).',
	},
	{
		item: 'RCMP Federal Criminal Record Processing Fee',
		cost: '$25.00',
		whoPaid: 'RCMP (via fingerprinting agency)',
		notes: 'Federal fee collected when submitting electronic fingerprints specifically "for Record Suspension."',
	},
	{
		item: 'Accredited Electronic Fingerprinting Service',
		cost: '~$50–$75',
		whoPaid: 'Accredited agency or local police',
		notes: 'Service charge varies by city and provider. Shop around — prices can differ by $25+ in the same metro area.',
	},
	{
		item: 'Local Police Records Check(s)',
		cost: '~$35–$100 each',
		whoPaid: 'Municipal police / RCMP detachment',
		notes: 'Needed for your current address plus every city or town where you lived for 3+ months in the past 5 years. Valid for 12 months.',
	},
	{
		item: 'Court Information / Proof of Conviction Fees',
		cost: '$0–$50+ per court',
		whoPaid: 'Provincial or territorial courthouse',
		notes: 'Free in some provinces (such as BC); modest search or copy fee in others (such as Ontario or Alberta).',
	},
]

const COMPARISON_OPTIONS = [
	{
		option: 'DIY Yourself',
		serviceFee: '$0',
		estimatedTotal: '~$175–$300',
		whatsIncluded:
			'Official PBC Guide PDF, direct online filing via the PBC Service Portal, and full control over your own documents and timeline.',
		bestFor:
			'Applicants comfortable requesting fingerprints, court records, and police checks using our free 10-step checklist.',
	},
	{
		option: 'Pardons Are Us — Professional Orientation',
		serviceFee: '$100 flat',
		estimatedTotal: '~$275–$400',
		whatsIncluded:
			'30-minute phone orientation to the Canadian record suspension process plus a thorough review of your completed application documents for accuracy and completeness.',
		bestFor:
			'DIY applicants who want an affordable expert sanity check before uploading to the PBC Portal or mailing their file.',
	},
	{
		option: 'Pardons Are Us — Full Assistance Package',
		serviceFee: '$300 flat',
		estimatedTotal: '~$475–$600',
		whatsIncluded:
			'Two 30-minute phone consultations, complete document review and organization, and 6-month dedicated email support as you gather records and submit.',
		bestFor:
			'Busy applicants or multi-conviction cases who want steady, honest guidance without paying $1,000+ markups.',
	},
	{
		option: 'Traditional Pardon Firms',
		serviceFee: '$600–$1,500+',
		estimatedTotal: '$800–$1,800+',
		whatsIncluded:
			'Administrative form filling and third-party record requests — using the exact same PBC forms and entering the exact same PBC review queue.',
		bestFor:
			'Often overpriced for routine applications; frequently add extra "file opening" or disbursement charges on top of government fees.',
	},
]

const COST_FAQS: FaqItem[] = [
	{
		question:
			'Can the $50 Parole Board of Canada application fee be waived?',
		answer: 'No, there is no financial hardship waiver for the $50 PBC processing fee on regular record suspension applications. The only exception is a Bill C-93 cannabis record suspension for simple possession of cannabis only, where the PBC processing fee is $0.',
	},
	{
		question:
			'Are government, RCMP, and police fees included in Pardons Are Us’s $100 or $300 packages?',
		answer: 'No. Government and third-party document fees — including the $50 PBC processing fee, $25 RCMP federal fee, fingerprinting agency fee, Local Police Records Checks, and any courthouse fees — are always paid separately directly to those agencies. Our $100 and $300 flat fees cover our consultation, document review, organization, and support only.',
	},
	{
		question:
			'Why do some pardon companies in Canada charge $1,000 to $1,500 or more?',
		answer: 'Private pardon agencies set their own administrative service fees, and many spend heavily on advertising, sales commissions, and call centres. Because the PBC application process is open to every Canadian, high agency fees pay for convenience and marketing — never for faster processing or guaranteed approval from the Parole Board of Canada.',
	},
	{
		question:
			'What happens to my $50 PBC fee if my application is incomplete or refused?',
		answer: 'If your application is returned at intake because it is incomplete or you are not yet eligible, the PBC does not keep the processing fee for an unprocessed return (or will refund/return payment according to its intake policy). Once your application is accepted for processing and formally reviewed, the $50 processing fee is non-refundable even if the Board refuses the record suspension.',
	},
	{
		question:
			'Do I have to pay off old court fines or restitution before applying?',
		answer: 'Yes. All fines, victim fine surcharges, restitution orders, and compensation orders must be paid in full before your 5-year or 10-year waiting period even begins. Those court-ordered amounts are separate from your record suspension application costs.',
	},
]

export default function CostPage() {
	return (
		<main className="grow" id="main-content">
			<JsonLd
				data={[
					articleJsonLd({
						headline: PAGE_TITLE,
						description: PAGE_DESCRIPTION,
						path: PAGE_PATH,
					}),
					faqJsonLd(COST_FAQS),
				]}
			/>

			<GuideHeader
				badge="2026 Transparent Fee Guide"
				breadcrumbs={[
					{ name: 'Home', path: '/' },
					{ name: 'Cost Breakdown', path: PAGE_PATH },
				]}
				description="Getting a Canadian record suspension (pardon) does not need to cost $1,000+. Here is every real government, police, and court fee in 2026 — plus an honest side-by-side comparison of DIY vs. paid assistance."
				title={PAGE_TITLE}
			/>

			<article className="mx-auto max-w-4xl px-6 py-12 md:py-16">
				{/* Quick Answer Summary Card */}
				<section
					aria-labelledby="quick-answer-cost"
					className="mb-12 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8"
				>
					<div className="mb-3 flex items-center gap-2.5">
						<DollarSign
							aria-hidden="true"
							className="size-5 text-primary"
						/>
						<h2
							className="font-bold text-slate-900 text-xl sm:text-2xl"
							id="quick-answer-cost"
						>
							Quick Answer: Typical DIY Total Is $175–$300 CAD
						</h2>
					</div>
					<p className="mb-6 text-slate-700 leading-relaxed">
						When you apply directly to the Parole Board of Canada,
						most Canadians spend{' '}
						<strong className="font-semibold text-slate-900">
							between $175 and $300 CAD total
						</strong>
						. That includes the fixed{' '}
						<strong className="font-semibold text-slate-900">
							$50 PBC application fee
						</strong>{' '}
						(permanently lowered from $631+ in 2022), RCMP
						electronic fingerprints, one municipal police check, and
						courthouse records. If your only conviction is simple
						possession of cannabis, the PBC processing fee is{' '}
						<strong className="font-semibold text-slate-900">
							$0
						</strong>{' '}
						under{' '}
						<Link
							className="font-medium text-primary underline decoration-primary/40 underline-offset-2 hover:text-primary-hover"
							href="/cannabis-record-suspension"
						>
							Bill C-93
						</Link>
						.
					</p>

					<dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
						<div className="rounded-xl border border-slate-200 bg-white p-4">
							<dt className="font-medium text-slate-600 text-xs uppercase tracking-wide">
								PBC Processing Fee
							</dt>
							<dd className="mt-1 font-extrabold text-2xl text-primary">
								$50 CAD
							</dd>
							<dd className="mt-1 text-slate-600 text-xs">
								Fixed nationwide (was $631+ pre-2022)
							</dd>
						</div>
						<div className="rounded-xl border border-slate-200 bg-white p-4">
							<dt className="font-medium text-slate-600 text-xs uppercase tracking-wide">
								Typical DIY Total
							</dt>
							<dd className="mt-1 font-extrabold text-2xl text-slate-900">
								$175–$300
							</dd>
							<dd className="mt-1 text-slate-600 text-xs">
								All govt, police &amp; court fees included
							</dd>
						</div>
						<div className="rounded-xl border border-slate-200 bg-white p-4">
							<dt className="font-medium text-slate-600 text-xs uppercase tracking-wide">
								Cannabis Simple Possession
							</dt>
							<dd className="mt-1 font-extrabold text-2xl text-slate-900">
								$0 PBC Fee
							</dd>
							<dd className="mt-1 text-slate-600 text-xs">
								Streamlined Bill C-93 application
							</dd>
						</div>
					</dl>
				</section>

				{/* Detailed 2026 Fee Breakdown Table */}
				<section
					aria-labelledby="fee-breakdown-table"
					className="mb-14"
				>
					<h2
						className="mb-3 font-extrabold text-2xl text-slate-900 tracking-tight sm:text-3xl"
						id="fee-breakdown-table"
					>
						2026 Canadian Record Suspension Fee Breakdown
					</h2>
					<p className="mb-6 text-slate-700 leading-relaxed">
						Every applicant — whether applying DIY or through a
						private service — pays these government and third-party
						document fees. Exact totals vary slightly depending on
						your province, the number of courthouses involved, and
						how many municipalities you lived in over the past five
						years.
					</p>

					<div className="overflow-x-auto rounded-xl border border-slate-200">
						<table className="w-full min-w-[620px] border-collapse text-left text-sm">
							<caption className="border-slate-200 border-b bg-slate-50 px-5 py-3 text-left font-semibold text-slate-900">
								Itemized Government and Third-Party Record
								Suspension Fees in Canada (2026)
							</caption>
							<thead className="bg-slate-100 text-slate-900">
								<tr>
									<th
										className="border-slate-200 border-b px-5 py-3.5 font-bold"
										scope="col"
									>
										Fee Item
									</th>
									<th
										className="border-slate-200 border-b px-5 py-3.5 font-bold"
										scope="col"
									>
										2026 Cost (CAD)
									</th>
									<th
										className="border-slate-200 border-b px-5 py-3.5 font-bold"
										scope="col"
									>
										Paid To
									</th>
									<th
										className="border-slate-200 border-b px-5 py-3.5 font-bold"
										scope="col"
									>
										Details
									</th>
								</tr>
							</thead>
							<tbody className="divide-y divide-slate-200 bg-white">
								{FEE_BREAKDOWN_ROWS.map((row) => (
									<tr key={row.item}>
										<th
											className="px-5 py-4 align-top font-semibold text-slate-900"
											scope="row"
										>
											{row.item}
										</th>
										<td className="whitespace-nowrap px-5 py-4 align-top font-bold text-slate-900">
											{row.cost}
										</td>
										<td className="px-5 py-4 align-top text-slate-700">
											{row.whoPaid}
										</td>
										<td className="px-5 py-4 align-top text-slate-700">
											{row.notes}
										</td>
									</tr>
								))}
								<tr className="bg-slate-50">
									<th
										className="px-5 py-4 align-top font-extrabold text-slate-900"
										scope="row"
									>
										Typical DIY Total (1 conviction, 1 city)
									</th>
									<td className="whitespace-nowrap px-5 py-4 align-top font-extrabold text-primary">
										~$175–$300 CAD
									</td>
									<td className="px-5 py-4 align-top font-medium text-slate-800">
										Paid directly per step
									</td>
									<td className="px-5 py-4 align-top text-slate-700">
										Higher if you have convictions across
										multiple courthouses/provinces or moved
										between several municipalities in the
										last 5 years.
									</td>
								</tr>
							</tbody>
						</table>
					</div>

					<p className="mt-4 text-slate-600 text-sm leading-relaxed">
						<strong className="font-semibold text-slate-800">
							Tip to avoid extra mail costs:
						</strong>{' '}
						Submitting online through the{' '}
						<Link
							className="font-medium text-primary underline decoration-primary/40 underline-offset-2 hover:text-primary-hover"
							href="/pbc-service-portal"
						>
							PBC Service Portal
						</Link>{' '}
						eliminates bank certified cheque fees, money order fees,
						and registered courier postage to Ottawa.
					</p>
				</section>

				{/* Side-by-side comparison: DIY vs Pardons Are Us vs Traditional Firms */}
				<section aria-labelledby="cost-comparison" className="mb-14">
					<h2
						className="mb-3 font-extrabold text-2xl text-slate-900 tracking-tight sm:text-3xl"
						id="cost-comparison"
					>
						DIY vs. Pardons Are Us vs. Traditional Pardon Firms
					</h2>
					<p className="mb-6 text-slate-700 leading-relaxed">
						Many Canadians pay $1,000 or more because they assume
						only a pardon firm can submit paperwork to the Parole
						Board. Here is an honest side-by-side look at what each
						option actually costs and includes:
					</p>

					<div className="overflow-x-auto rounded-xl border border-slate-200">
						<table className="w-full min-w-[660px] border-collapse text-left text-sm">
							<caption className="border-slate-200 border-b bg-slate-50 px-5 py-3 text-left font-semibold text-slate-900">
								Side-by-Side Comparison of Record Suspension
								Service Costs in Canada (2026)
							</caption>
							<thead className="bg-slate-100 text-slate-900">
								<tr>
									<th
										className="border-slate-200 border-b px-5 py-3.5 font-bold"
										scope="col"
									>
										Option
									</th>
									<th
										className="border-slate-200 border-b px-5 py-3.5 font-bold"
										scope="col"
									>
										Service Fee
									</th>
									<th
										className="border-slate-200 border-b px-5 py-3.5 font-bold"
										scope="col"
									>
										Est. All-In Total*
									</th>
									<th
										className="border-slate-200 border-b px-5 py-3.5 font-bold"
										scope="col"
									>
										What&apos;s Included
									</th>
								</tr>
							</thead>
							<tbody className="divide-y divide-slate-200 bg-white">
								{COMPARISON_OPTIONS.map((row) => (
									<tr key={row.option}>
										<th
											className="px-5 py-4 align-top font-semibold text-slate-900"
											scope="row"
										>
											{row.option}
										</th>
										<td className="whitespace-nowrap px-5 py-4 align-top font-bold text-slate-900">
											{row.serviceFee}
										</td>
										<td className="whitespace-nowrap px-5 py-4 align-top font-bold text-primary">
											{row.estimatedTotal}
										</td>
										<td className="px-5 py-4 align-top text-slate-700">
											<p>{row.whatsIncluded}</p>
											<p className="mt-1.5 text-slate-600 text-xs">
												<strong className="font-semibold text-slate-800">
													Best for:
												</strong>{' '}
												{row.bestFor}
											</p>
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>

					<p className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-slate-700 text-sm leading-relaxed">
						<strong className="font-semibold text-slate-900">
							*Transparent pricing disclosure:
						</strong>{' '}
						Government and third-party document fees (the $50 PBC
						application fee, $25 RCMP fee, fingerprinting agency
						charges, Local Police Records Checks, and courthouse
						fees) are always separate from any private service fee.
						Estimated all-in totals above assume a typical single
						conviction in one municipality (~$175–$300 in
						third-party fees).
					</p>
				</section>

				{/* Consumer Protection Section */}
				<section
					aria-labelledby="consumer-protection"
					className="mb-14 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8"
				>
					<div className="mb-4 flex items-center gap-2.5">
						<ShieldCheck
							aria-hidden="true"
							className="size-6 text-primary"
						/>
						<h2
							className="font-extrabold text-2xl text-slate-900 tracking-tight"
							id="consumer-protection"
						>
							Consumer Protection: How to Avoid Overpaying or
							Misleading Claims
						</h2>
					</div>
					<p className="mb-5 text-slate-700 leading-relaxed">
						The Parole Board of Canada publishes explicit consumer
						warnings to help applicants avoid high-pressure sales
						tactics and deceptive pardon marketing. Keep these four
						facts in mind before paying any company:
					</p>
					<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
						<div className="rounded-xl bg-slate-50 p-5">
							<h3 className="mb-1.5 flex items-center gap-2 font-bold text-base text-slate-900">
								<AlertTriangle
									aria-hidden="true"
									className="size-4 shrink-0 text-primary"
								/>
								No Company Can Guarantee Approval
							</h3>
							<p className="text-slate-700 text-sm leading-relaxed">
								Only the Parole Board of Canada has the legal
								authority to grant, refuse, or revoke a record
								suspension. Walk away from any agency claiming
								&ldquo;100% guaranteed pardons.&rdquo;
							</p>
						</div>
						<div className="rounded-xl bg-slate-50 p-5">
							<h3 className="mb-1.5 flex items-center gap-2 font-bold text-base text-slate-900">
								<AlertTriangle
									aria-hidden="true"
									className="size-4 shrink-0 text-primary"
								/>
								No Company Can Speed Up PBC Review
							</h3>
							<p className="text-slate-700 text-sm leading-relaxed">
								Applications filed by $1,500 agencies sit in the
								exact same Parole Board queue as DIY
								applications. There is no paid &ldquo;fast
								track&rdquo; or VIP processing tier.
							</p>
						</div>
						<div className="rounded-xl bg-slate-50 p-5">
							<h3 className="mb-1.5 flex items-center gap-2 font-bold text-base text-slate-900">
								<CheckCircle2
									aria-hidden="true"
									className="size-4 shrink-0 text-primary"
								/>
								Check for Official Canada.ca URLs
							</h3>
							<p className="text-slate-700 text-sm leading-relaxed">
								Some private websites use official-sounding
								names and maple leaf logos that resemble
								government agencies. Official Parole Board of
								Canada pages always live on{' '}
								<code className="rounded bg-slate-200 px-1.5 py-0.5 text-slate-900 text-xs">
									canada.ca
								</code>
								.
							</p>
						</div>
						<div className="rounded-xl bg-slate-50 p-5">
							<h3 className="mb-1.5 flex items-center gap-2 font-bold text-base text-slate-900">
								<CheckCircle2
									aria-hidden="true"
									className="size-4 shrink-0 text-primary"
								/>
								Confirm Eligibility Before Paying Anyone
							</h3>
							<p className="text-slate-700 text-sm leading-relaxed">
								Never pay a non-refundable &ldquo;eligibility
								assessment&rdquo; or sign a payment plan before
								checking your waiting period yourself. Review
								our free{' '}
								<Link
									className="font-medium text-primary underline decoration-primary/40 underline-offset-2 hover:text-primary-hover"
									href="/eligibility"
								>
									2026 Eligibility Guide
								</Link>{' '}
								first.
							</p>
						</div>
					</div>
				</section>

				{/* FAQ */}
				<section aria-labelledby="cost-faq-heading" className="mb-14">
					<h2
						className="mb-6 font-extrabold text-2xl text-slate-900 tracking-tight sm:text-3xl"
						id="cost-faq-heading"
					>
						Record Suspension Cost Frequently Asked Questions
					</h2>
					<div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
						{COST_FAQS.map((faq) => (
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
				<section aria-labelledby="cost-related-guides" className="mb-4">
					<h2
						className="mb-4 font-bold text-slate-900 text-xl"
						id="cost-related-guides"
					>
						Explore More Record Suspension Guides
					</h2>
					<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
						<Link
							className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-primary"
							href="/diy-guide"
						>
							<div>
								<p className="font-bold text-slate-900">
									10-Step DIY Checklist
								</p>
								<p className="mt-1 text-slate-600 text-sm">
									Complete your application for under $300.
								</p>
							</div>
							<span className="mt-3 inline-flex items-center gap-1 font-semibold text-primary text-xs">
								Follow checklist
								<ArrowRight
									aria-hidden="true"
									className="size-3.5"
								/>
							</span>
						</Link>
						<Link
							className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-primary"
							href="/pbc-service-portal"
						>
							<div>
								<p className="font-bold text-slate-900">
									PBC Service Portal Guide
								</p>
								<p className="mt-1 text-slate-600 text-sm">
									Pay the $50 fee and submit online.
								</p>
							</div>
							<span className="mt-3 inline-flex items-center gap-1 font-semibold text-primary text-xs">
								Read walkthrough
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
									Eligibility &amp; Waiting Periods
								</p>
								<p className="mt-1 text-slate-600 text-sm">
									Verify your timeline before paying fees.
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
									$0 Cannabis Record Suspension
								</p>
								<p className="mt-1 text-slate-600 text-sm">
									No PBC fee for cannabis simple possession.
								</p>
							</div>
							<span className="mt-3 inline-flex items-center gap-1 font-semibold text-primary text-xs">
								See Bill C-93 rules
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
									Record Suspension FAQ
								</p>
								<p className="mt-1 text-slate-600 text-sm">
									Answers on US travel, jobs, and timelines.
								</p>
							</div>
							<span className="mt-3 inline-flex items-center gap-1 font-semibold text-primary text-xs">
								Read FAQs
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
									Book Affordable Help
								</p>
								<p className="mt-1 text-slate-600 text-sm">
									Flat $100 orientation or $300 full support.
								</p>
							</div>
							<span className="mt-3 inline-flex items-center gap-1 font-semibold text-primary text-xs">
								Contact us
								<ArrowRight
									aria-hidden="true"
									className="size-3.5"
								/>
							</span>
						</Link>
					</div>
				</section>

				<GuideCta
					description="Start with our free 10-step DIY guide if you want to keep your total under $300. If you prefer calm, transparent guidance without $1,000+ agency markups, choose our $100 Orientation & Document Review or $300 Full Assistance Package."
					heading="Transparent flat-fee help — only if you want it"
				/>

				<OfficialSources
					links={[
						{
							label: 'Parole Board of Canada — Applying for a Record Suspension & $50 Fee (Canada.ca)',
							href: PBC_APPLYING_URL,
						},
						{
							label: 'Parole Board of Canada — PBC Service Portal (Canada.ca)',
							href: PBC_PORTAL_URL,
						},
						{
							label: 'Parole Board of Canada — Official Application Guide (PDF)',
							href: PBC_GUIDE_PDF_URL,
						},
						{
							label: 'Parole Board of Canada — Cannabis Record Suspensions ($0 Fee) (Canada.ca)',
							href: PBC_CANNABIS_URL,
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
