import {
	AlertTriangle,
	ArrowRight,
	CheckCircle2,
	ChevronDown,
	ExternalLink,
	Laptop,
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
	type HowToStepItem,
	howToJsonLd,
	PBC_APPLYING_URL,
	PBC_CANNABIS_URL,
	PBC_ELIGIBILITY_URL,
	PBC_GUIDE_PDF_URL,
	PBC_PORTAL_URL,
	SITE_URL,
} from '@/lib/seo'

const PAGE_PATH = '/pbc-service-portal'
const PAGE_TITLE =
	'PBC Service Portal: How to Apply for a Record Suspension Online (2026)'
const PAGE_DESCRIPTION =
	'Complete 2026 guide to the Parole Board of Canada (PBC) Service Portal. Learn how to sign in with GCKey, upload documents, pay the $50 fee online, and compare online vs. mail-in filing.'

export const metadata: Metadata = buildMetadata({
	title: PAGE_TITLE,
	description: PAGE_DESCRIPTION,
	path: PAGE_PATH,
	type: 'article',
	keywords: [
		'PBC service portal record suspension',
		'apply for record suspension online Canada',
		'PBC service portal GCKey',
		'PBC online vs mail application 2026',
		'Parole Board of Canada online application',
		'e-PARSS record suspension',
	],
})

const PORTAL_STEPS: Array<HowToStepItem & { tip: string }> = [
	{
		name: 'Confirm your eligibility and waiting period',
		text: 'Verify that every part of your sentence — including imprisonment, probation, fines, victim fine surcharges, and restitution — is fully paid and completed, and that your 5-year (summary) or 10-year (indictable) waiting period has passed. If your only conviction is simple possession of cannabis, you may qualify immediately under Bill C-93.',
		url: `${SITE_URL}/eligibility`,
		tip: 'Check waiting periods and ineligible offences before spending money on fingerprints or police checks.',
	},
	{
		name: 'Gather all required supporting documents',
		text: 'Obtain your Certified Criminal Record via RCMP-accredited electronic fingerprints, Court Information Forms from every courthouse where you were convicted, Local Police Records Checks for every municipality where you lived for 3 or more months in the past 5 years, valid government photo ID, a Military Conduct Sheet if you served in the Canadian Armed Forces, and your Measurable Benefit / Sustained Rehabilitation statement if required.',
		url: `${SITE_URL}/diy-guide`,
		tip: 'Collect court records and fingerprints first, since Local Police Records Checks expire after 12 months.',
	},
	{
		name: 'Sign in on Canada.ca with GCKey or a Sign-In Partner',
		text: 'Visit the official Parole Board of Canada Service Portal page on Canada.ca and sign in using either a GCKey username and password or a participating Canadian banking Sign-In Partner. Complete the mandatory two-factor authentication setup so you can securely access your account and receive status alerts.',
		url: PBC_PORTAL_URL,
		tip: 'Bookmark the official Canada.ca URL and never share your GCKey or banking login credentials with any private company.',
	},
	{
		name: 'Complete the digital forms and upload clear scans or PDFs',
		text: 'Select either a regular Record Suspension or a Cannabis Record Suspension inside the portal. Enter your personal details, address history, and Measurable Benefit answers directly into the guided online form, then upload crisp, legible PDF or image scans of every supporting document. You can save your draft and return anytime before final submission.',
		url: `${SITE_URL}${PAGE_PATH}#upload-tips`,
		tip: 'Review every name, alias, and conviction date against your RCMP Certified Criminal Record before finalizing.',
	},
	{
		name: 'Pay the $50 PBC processing fee online',
		text: 'Pay the fixed $50.00 Parole Board of Canada application processing fee securely online using a credit card or Visa/Mastercard debit card. Eligible Bill C-93 cannabis simple possession applications carry a $0 PBC fee and bypass payment.',
		url: `${SITE_URL}/cost`,
		tip: 'Save or print your electronic payment receipt immediately after checkout for your personal records.',
	},
	{
		name: 'Track your application status and respond promptly',
		text: 'Log back into the PBC Service Portal periodically to check whether your application has been accepted for processing or if an officer has requested clarification, updated documents, or original paper copies for verification. Responding promptly prevents your file from stalling or being returned.',
		url: `${SITE_URL}${PAGE_PATH}#online-vs-mail`,
		tip: 'Keep all physical originals in a dedicated folder until the PBC issues its final written decision.',
	},
]

const PORTAL_FAQS: FaqItem[] = [
	{
		question:
			'Can I still apply for a Canadian record suspension by mail in 2026?',
		answer: 'Yes. While the PBC Service Portal launched on October 1, 2026 as the recommended digital option, the Parole Board of Canada continues to accept paper applications sent by mail or courier to its Ottawa office. Mail-in applicants can pay the $50 fee using a certified cheque, money order, bank draft, or credit card payment form.',
	},
	{
		question:
			'Does applying through the PBC Service Portal guarantee faster approval?',
		answer: 'Online filing eliminates postal transit delays and uses built-in form checks that reduce common omissions, so your file reaches the PBC intake queue sooner. However, once accepted for processing, official PBC service standards remain the same as mail-in applications: within 6 months for summary offences, within 12 months for indictable offences, and up to 24 months if the Board proposes to refuse.',
	},
	{
		question:
			'Do I have to mail my original RCMP fingerprints or police checks if I apply online?',
		answer: 'No, not at initial submission. The PBC Service Portal lets you upload clear electronic scans or PDFs of your Certified Criminal Record, court forms, and Local Police Records Checks. However, you must keep all original stamped paper documents safe because the Parole Board may request originals at any time during review to verify authenticity.',
	},
	{
		question:
			'What do I need to sign in to the PBC Service Portal (GCKey vs. Sign-In Partner)?',
		answer: 'You need either a Government of Canada GCKey account (which you can register for free in a few minutes) or an online banking login with a participating Canadian Sign-In Partner bank. Both options require two-factor authentication, such as an authenticator app or email/SMS code, to protect your personal criminal record information.',
	},
	{
		question:
			'Can I submit a free Bill C-93 cannabis record suspension through the PBC Service Portal?',
		answer: 'Yes. The PBC Service Portal supports both regular record suspensions ($50 fee) and streamlined cannabis record suspensions for simple possession under Bill C-93 ($0 PBC processing fee). You still need to gather your RCMP record and proof of conviction if the offence details are not fully shown on your RCMP sheet.',
	},
]

const COMPARISON_ROWS = [
	{
		feature: 'Submission & Delivery Speed',
		online: 'Instant electronic delivery to PBC intake; zero postal transit time.',
		mail: 'Depends on Canada Post or courier delivery to Ottawa plus manual mailroom intake.',
	},
	{
		feature: 'Document Submission',
		online: 'Upload PDFs or legible scans directly; save progress and edit before submitting.',
		mail: 'Mail physical copies/originals in a single paper package; no built-in pre-check.',
	},
	{
		feature: 'PBC Processing Fee ($50)',
		online: 'Pay $50 online by credit card or Visa/Mastercard debit ($0 for cannabis simple possession).',
		mail: 'Certified cheque, money order, bank draft, or credit card form ($0 for cannabis simple possession).',
	},
	{
		feature: 'Error & Completeness Checks',
		online: 'Guided digital fields flag missing required sections before you submit.',
		mail: 'Manual self-check only; missing signatures or fields can cause the entire package to be returned.',
	},
	{
		feature: 'Status Tracking & Messages',
		online: 'Check live portal status updates and respond to PBC document requests online.',
		mail: 'Updates arrive by letter mail or by calling the PBC information line.',
	},
	{
		feature: 'Official PBC Review Standards',
		online: '~6 months (summary), ~12 months (indictable), up to 24 months if refusal is proposed.',
		mail: 'Identical PBC review standards: ~6 months (summary), ~12 months (indictable), up to 24 months if refusal is proposed.',
	},
]

export default function PbcServicePortalPage() {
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
						name: 'How to Apply for a Canadian Record Suspension on the PBC Service Portal',
						description:
							'Six-step walkthrough for submitting a Canadian record suspension application online using the Parole Board of Canada Service Portal.',
						estimatedCost: { currency: 'CAD', value: '50' },
						steps: PORTAL_STEPS.map(({ name, text, url }) => ({
							name,
							text,
							url,
						})),
					}),
					faqJsonLd(PORTAL_FAQS),
				]}
			/>

			<GuideHeader
				badge="2026 Online Filing Guide"
				breadcrumbs={[
					{ name: 'Home', path: '/' },
					{ name: 'PBC Service Portal Guide', path: PAGE_PATH },
				]}
				description="On October 1, 2026, the Parole Board of Canada launched the PBC Service Portal so Canadians can apply for a record suspension online, upload documents, pay the $50 fee electronically, and track application status without mailing paper forms."
				title={PAGE_TITLE}
			/>

			<article className="mx-auto max-w-4xl px-6 py-12 md:py-16">
				{/* Key facts summary card */}
				<section
					aria-labelledby="portal-key-facts"
					className="mb-12 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8"
				>
					<div className="mb-4 flex items-center gap-2.5">
						<Laptop
							aria-hidden="true"
							className="size-5 text-primary"
						/>
						<h2
							className="font-bold text-slate-900 text-xl"
							id="portal-key-facts"
						>
							PBC Service Portal at a Glance
						</h2>
					</div>
					<dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
						<div className="rounded-xl border border-slate-200 bg-white p-4">
							<dt className="font-medium text-slate-600 text-xs uppercase tracking-wide">
								Launch Date
							</dt>
							<dd className="mt-1 font-bold text-lg text-slate-900">
								October 1, 2026
							</dd>
						</div>
						<div className="rounded-xl border border-slate-200 bg-white p-4">
							<dt className="font-medium text-slate-600 text-xs uppercase tracking-wide">
								Online PBC Fee
							</dt>
							<dd className="mt-1 font-bold text-lg text-slate-900">
								$50 CAD ($0 Cannabis)
							</dd>
						</div>
						<div className="rounded-xl border border-slate-200 bg-white p-4">
							<dt className="font-medium text-slate-600 text-xs uppercase tracking-wide">
								Login Method
							</dt>
							<dd className="mt-1 font-bold text-lg text-slate-900">
								GCKey / Sign-In Partner
							</dd>
						</div>
						<div className="rounded-xl border border-slate-200 bg-white p-4">
							<dt className="font-medium text-slate-600 text-xs uppercase tracking-wide">
								Backend System
							</dt>
							<dd className="mt-1 font-bold text-lg text-slate-900">
								e-PARSS Integrated
							</dd>
						</div>
					</dl>
					<div className="mt-6 flex flex-wrap gap-3">
						<a
							className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 font-semibold text-sm text-white transition-colors hover:bg-primary-hover"
							href={PBC_PORTAL_URL}
							rel="noopener noreferrer"
							target="_blank"
						>
							Launch Official PBC Service Portal
							<ExternalLink
								aria-hidden="true"
								className="size-4"
							/>
						</a>
						<Link
							className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 font-semibold text-slate-800 text-sm transition-colors hover:bg-slate-100"
							href="/diy-guide"
						>
							View Full 10-Step DIY Checklist
							<ArrowRight aria-hidden="true" className="size-4" />
						</Link>
					</div>
				</section>

				{/* Section 1: What is the PBC Service Portal? */}
				<section
					aria-labelledby="what-is-portal"
					className="mb-14 space-y-4"
				>
					<h2
						className="font-extrabold text-2xl text-slate-900 tracking-tight sm:text-3xl"
						id="what-is-portal"
					>
						What Is the PBC Service Portal?
					</h2>
					<p className="text-slate-700 leading-relaxed">
						The{' '}
						<strong className="font-semibold text-slate-900">
							PBC Service Portal
						</strong>{' '}
						is the Government of Canada&apos;s official online
						platform for submitting and managing record suspension
						(formerly pardon) applications. Officially launched on{' '}
						<strong className="font-semibold text-slate-900">
							October 1, 2026
						</strong>{' '}
						by the Parole Board of Canada, the portal connects
						directly to the Board&apos;s modernized electronic
						processing system (
						<strong className="font-semibold text-slate-900">
							e-PARSS
						</strong>
						), replacing decades of paper-only mail submissions with
						a secure digital workflow.
					</p>
					<p className="text-slate-700 leading-relaxed">
						The portal supports both{' '}
						<strong className="font-semibold text-slate-900">
							regular record suspension applications
						</strong>{' '}
						and streamlined{' '}
						<Link
							className="font-medium text-primary underline decoration-primary/40 underline-offset-2 hover:text-primary-hover"
							href="/cannabis-record-suspension"
						>
							Bill C-93 cannabis simple possession record
							suspensions
						</Link>
						. Whether you are applying on your own or working with a
						third-party representative, the portal lets you start an
						application, save your progress as you gather paperwork,
						upload scanned supporting documents in PDF or image
						format, pay the{' '}
						<strong className="font-semibold text-slate-900">
							$50 PBC processing fee
						</strong>{' '}
						online, and track your application status from a single
						dashboard.
					</p>
					<div className="rounded-xl border-primary border-l-4 bg-slate-50 p-5">
						<p className="text-slate-700 text-sm leading-relaxed">
							<strong className="font-semibold text-slate-900">
								Important distinction:
							</strong>{' '}
							The PBC Service Portal digitizes how you{' '}
							<em>submit</em> your application to the Parole Board
							of Canada, but you still collect your supporting
							documents — RCMP electronic fingerprints, courthouse
							proof of conviction, and municipal Local Police
							Records Checks — from the respective agencies before
							uploading them.
						</p>
					</div>
				</section>

				{/* Section 2: 6-Step Walkthrough */}
				<section aria-labelledby="portal-walkthrough" className="mb-14">
					<h2
						className="mb-3 font-extrabold text-2xl text-slate-900 tracking-tight sm:text-3xl"
						id="portal-walkthrough"
					>
						How to Apply Online via the PBC Service Portal (6 Steps)
					</h2>
					<p className="mb-8 text-slate-700 leading-relaxed">
						Follow these six steps in order to avoid expired police
						checks, rejected uploads, or avoidable delays during PBC
						screening.
					</p>

					<ol className="space-y-6">
						{PORTAL_STEPS.map((step, index) => (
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
									<div className="min-w-0 flex-1 space-y-2">
										<h3 className="font-bold text-lg text-slate-900">
											{step.name}
										</h3>
										<p className="text-slate-700 leading-relaxed">
											{step.text}
										</p>
										<p className="rounded-lg bg-slate-50 px-3.5 py-2 text-slate-700 text-sm">
											<strong className="font-semibold text-slate-900">
												Practical tip:
											</strong>{' '}
											{step.tip}
										</p>
									</div>
								</div>
							</li>
						))}
					</ol>
				</section>

				{/* Section 3: Comparison Table — Online vs Mail */}
				<section aria-labelledby="online-vs-mail" className="mb-14">
					<h2
						className="mb-3 font-extrabold text-2xl text-slate-900 tracking-tight sm:text-3xl"
						id="online-vs-mail"
					>
						PBC Service Portal (Online) vs. Mail-In Application
					</h2>
					<p className="mb-6 text-slate-700 leading-relaxed">
						The Parole Board of Canada accepts both digital and
						paper applications. While online filing removes mailing
						delays and lowers the risk of incomplete-form returns,
						the Board applies the exact same eligibility criteria
						and statutory review standards to every file.
					</p>

					<div className="overflow-x-auto rounded-xl border border-slate-200">
						<table className="w-full min-w-[600px] border-collapse text-left text-sm">
							<caption className="border-slate-200 border-b bg-slate-50 px-5 py-3 text-left font-semibold text-slate-900">
								Comparison of PBC Service Portal Online
								Submission vs. Traditional Mail-In Filing (2026)
							</caption>
							<thead className="bg-slate-100 text-slate-900">
								<tr>
									<th
										className="border-slate-200 border-b px-5 py-3.5 font-bold"
										scope="col"
									>
										Factor
									</th>
									<th
										className="border-slate-200 border-b px-5 py-3.5 font-bold"
										scope="col"
									>
										PBC Service Portal (Online)
									</th>
									<th
										className="border-slate-200 border-b px-5 py-3.5 font-bold"
										scope="col"
									>
										Mail-In Paper Application
									</th>
								</tr>
							</thead>
							<tbody className="divide-y divide-slate-200 bg-white">
								{COMPARISON_ROWS.map((row) => (
									<tr key={row.feature}>
										<th
											className="px-5 py-4 align-top font-semibold text-slate-900"
											scope="row"
										>
											{row.feature}
										</th>
										<td className="px-5 py-4 align-top text-slate-700">
											{row.online}
										</td>
										<td className="px-5 py-4 align-top text-slate-700">
											{row.mail}
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>

					<p className="mt-4 text-slate-600 text-sm leading-relaxed">
						Note: Official PBC service standards — approximately{' '}
						<strong className="font-semibold text-slate-800">
							6 months
						</strong>{' '}
						for summary offences,{' '}
						<strong className="font-semibold text-slate-800">
							12 months
						</strong>{' '}
						for indictable offences, and up to{' '}
						<strong className="font-semibold text-slate-800">
							24 months
						</strong>{' '}
						if the PBC proposes to refuse — begin once your
						application is verified as complete and accepted for
						processing. High application volumes can also affect
						actual wait times.
					</p>
				</section>

				{/* Section 4: Upload & Document Tips */}
				<section aria-labelledby="upload-tips" className="mb-14">
					<h2
						className="mb-3 font-extrabold text-2xl text-slate-900 tracking-tight sm:text-3xl"
						id="upload-tips"
					>
						Document &amp; Upload Tips to Prevent Portal Rejections
					</h2>
					<p className="mb-6 text-slate-700 leading-relaxed">
						Most online delays happen because uploaded documents are
						unreadable, incomplete, or past their validity window.
						Double-check these four essentials before clicking
						submit:
					</p>

					<div className="grid grid-cols-1 gap-5 md:grid-cols-2">
						<div className="rounded-xl border border-slate-200 bg-white p-6">
							<div className="mb-2.5 flex items-center gap-2">
								<CheckCircle2
									aria-hidden="true"
									className="size-5 shrink-0 text-primary"
								/>
								<h3 className="font-bold text-base text-slate-900">
									Upload Crisp, High-Contrast PDFs or Scans
								</h3>
							</div>
							<p className="text-slate-700 text-sm leading-relaxed">
								Use a flatbed scanner or a clean document
								scanning app with even lighting. Make sure every
								courthouse seal, police detachment stamp,
								signature, and date is sharp and uncropped. Scan
								both front and back pages if any stamp or note
								appears on the reverse.
							</p>
						</div>

						<div className="rounded-xl border border-slate-200 bg-white p-6">
							<div className="mb-2.5 flex items-center gap-2">
								<AlertTriangle
									aria-hidden="true"
									className="size-5 shrink-0 text-primary"
								/>
								<h3 className="font-bold text-base text-slate-900">
									Watch the 12-Month Expiry Window
								</h3>
							</div>
							<p className="text-slate-700 text-sm leading-relaxed">
								Your{' '}
								<strong className="font-semibold text-slate-900">
									Local Police Records Checks
								</strong>{' '}
								and signed{' '}
								<strong className="font-semibold text-slate-900">
									Consent / Privacy Form
								</strong>{' '}
								are only valid for{' '}
								<strong className="font-semibold text-slate-900">
									12 months
								</strong>{' '}
								from their date of issue or signature. If a
								check expires before you submit in the portal,
								you will have to pay for a new one.
							</p>
						</div>

						<div className="rounded-xl border border-slate-200 bg-white p-6">
							<div className="mb-2.5 flex items-center gap-2">
								<ShieldCheck
									aria-hidden="true"
									className="size-5 shrink-0 text-primary"
								/>
								<h3 className="font-bold text-base text-slate-900">
									Keep All Physical Originals on Hand
								</h3>
							</div>
							<p className="text-slate-700 text-sm leading-relaxed">
								Do not discard your original RCMP Certified
								Criminal Record, stamped Court Information
								Forms, or Local Police Records Checks after
								uploading them. The Parole Board can request
								physical originals by mail at any point to
								confirm authenticity.
							</p>
						</div>

						<div className="rounded-xl border border-slate-200 bg-white p-6">
							<div className="mb-2.5 flex items-center gap-2">
								<CheckCircle2
									aria-hidden="true"
									className="size-5 shrink-0 text-primary"
								/>
								<h3 className="font-bold text-base text-slate-900">
									Verify Zero Balances on Fines &amp;
									Restitution
								</h3>
							</div>
							<p className="text-slate-700 text-sm leading-relaxed">
								Every uploaded Court Information Form or proof
								of conviction must confirm that fines, victim
								fine surcharges, and restitution orders are paid
								in full, with the date of final payment clearly
								listed so the PBC can verify your waiting
								period.
							</p>
						</div>
					</div>
				</section>

				{/* Section 5: FAQ (native <details>/<summary>) */}
				<section aria-labelledby="portal-faq-heading" className="mb-14">
					<h2
						className="mb-6 font-extrabold text-2xl text-slate-900 tracking-tight sm:text-3xl"
						id="portal-faq-heading"
					>
						PBC Service Portal Frequently Asked Questions
					</h2>
					<div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
						{PORTAL_FAQS.map((faq) => (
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
				<section
					aria-labelledby="related-guides-heading"
					className="mb-4"
				>
					<h2
						className="mb-4 font-bold text-slate-900 text-xl"
						id="related-guides-heading"
					>
						Continue Your Record Suspension Research
					</h2>
					<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
						<Link
							className="rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-primary"
							href="/diy-guide"
						>
							<p className="font-bold text-slate-900">
								10-Step DIY Checklist
							</p>
							<p className="mt-1 text-slate-600 text-sm">
								Every document to collect before opening the
								portal.
							</p>
						</Link>
						<Link
							className="rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-primary"
							href="/cost"
						>
							<p className="font-bold text-slate-900">
								2026 Cost Breakdown
							</p>
							<p className="mt-1 text-slate-600 text-sm">
								Itemized PBC, RCMP, police, and court fees.
							</p>
						</Link>
						<Link
							className="rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-primary"
							href="/eligibility"
						>
							<p className="font-bold text-slate-900">
								Eligibility &amp; Waiting Periods
							</p>
							<p className="mt-1 text-slate-600 text-sm">
								5-year vs. 10-year rules and Schedule 1 limits.
							</p>
						</Link>
						<Link
							className="rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-primary"
							href="/cannabis-record-suspension"
						>
							<p className="font-bold text-slate-900">
								Free Cannabis Record Suspension
							</p>
							<p className="mt-1 text-slate-600 text-sm">
								Bill C-93 $0 PBC fee and no waiting period.
							</p>
						</Link>
						<Link
							className="rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-primary"
							href="/faq"
						>
							<p className="font-bold text-slate-900">
								Record Suspension FAQ
							</p>
							<p className="mt-1 text-slate-600 text-sm">
								Answers on travel, jobs, US waivers, and timing.
							</p>
						</Link>
						<Link
							className="rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-primary"
							href="/contact"
						>
							<p className="font-bold text-slate-900">
								Ask Us a Question
							</p>
							<p className="mt-1 text-slate-600 text-sm">
								Book a $100 review or $300 full assistance.
							</p>
						</Link>
					</div>
				</section>

				<GuideCta
					description="Using the PBC Service Portal yourself is completely doable and saves hundreds of dollars. If you want an experienced reviewer to verify your scans, Measurable Benefit wording, and forms before you hit submit, book our $100 Orientation & Document Review or $300 Full Assistance Package."
					heading="Want your documents reviewed before you upload to the PBC Portal?"
				/>

				<OfficialSources
					links={[
						{
							label: 'Parole Board of Canada — PBC Service Portal (Canada.ca)',
							href: PBC_PORTAL_URL,
						},
						{
							label: 'Parole Board of Canada — Applying for a Record Suspension (Canada.ca)',
							href: PBC_APPLYING_URL,
						},
						{
							label: 'Parole Board of Canada — Official Application Guide PDF',
							href: PBC_GUIDE_PDF_URL,
						},
						{
							label: 'Parole Board of Canada — Determining Your Eligibility (Canada.ca)',
							href: PBC_ELIGIBILITY_URL,
						},
						{
							label: 'Parole Board of Canada — Cannabis Record Suspensions (Canada.ca)',
							href: PBC_CANNABIS_URL,
						},
					]}
				/>
			</article>
		</main>
	)
}
