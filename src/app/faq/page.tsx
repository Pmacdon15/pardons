import type { Metadata } from 'next'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { JsonLd } from '@/components/json-ld'
import { GuideCta, GuideHeader, OfficialSources } from '@/components/page-shell'
import {
	buildMetadata,
	type FaqItem,
	faqJsonLd,
	PBC_APPLYING_URL,
	PBC_CANNABIS_URL,
	PBC_ELIGIBILITY_URL,
	PBC_GUIDE_PDF_URL,
	PBC_PORTAL_URL,
} from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
	title: 'Canadian Pardon & Record Suspension FAQ (2026)',
	description:
		'Clear, 2026-verified answers to 14 essential Canadian pardon and record suspension questions: U.S. travel, background checks, DUI eligibility, costs, timelines, and the PBC Service Portal.',
	path: '/faq',
	type: 'website',
	keywords: [
		'Canadian pardon FAQ',
		'pardon vs record suspension Canada',
		'does a Canadian pardon let you travel to the US',
		'DUI record suspension Canada',
		'does a suspended record show up on background check',
		'record suspension vs expungement',
		'PBC Service Portal FAQ',
	],
})

interface FaqEntry extends FaqItem {
	id: string
	subAnchorId?: string
	renderAnswer: () => ReactNode
}

interface FaqGroup {
	id: string
	heading: string
	intro: string
	items: FaqEntry[]
}

const FAQ_GROUPS: FaqGroup[] = [
	{
		id: 'basics-definitions',
		heading: 'Basics & Definitions',
		intro: 'How Canadian pardons, record suspensions, and expungements work under federal law.',
		items: [
			{
				id: 'pardon-vs-record-suspension',
				question:
					'What is the difference between a Canadian pardon and a record suspension?',
				answer: 'On March 13, 2012, Parliament amended the Criminal Records Act and renamed "pardon" to "record suspension." Both have the same core legal effect: once granted by the Parole Board of Canada (PBC), your criminal conviction is kept separate and apart from active criminal records in the Canadian Police Information Centre (CPIC) database so it does not appear on standard Canadian background checks. Following a 2020 Federal Court ruling, the PBC still grants "pardons" under the pre-2012 framework when your first offence occurred before March 13, 2012, while offences committed on or after that date receive a "record suspension."',
				renderAnswer: () => (
					<>
						<p>
							On <strong>March 13, 2012</strong>, amendments to
							the <em>Criminal Records Act</em> replaced the term
							&ldquo;pardon&rdquo; with{' '}
							<strong>&ldquo;record suspension.&rdquo;</strong>{' '}
							Both achieve the same core outcome: once ordered by
							the Parole Board of Canada (PBC), your criminal
							conviction is kept separate and apart from active
							criminal records in the Canadian Police Information
							Centre (CPIC) database.
						</p>
						<p>
							Following a 2020 Federal Court ruling, the PBC still
							technically grants a <strong>pardon</strong> under
							the earlier rules if your first offence occurred
							before March 13, 2012, while convictions for
							offences committed on or after that date receive a{' '}
							<strong>record suspension</strong>. In everyday
							conversation across Canada, both terms refer to the
							same PBC application process.
						</p>
					</>
				),
			},
			{
				id: 'record-suspension-vs-expungement',
				question:
					'What is the difference between a record suspension and an expungement?',
				answer: 'A record suspension seals your criminal record by separating it from active CPIC records, meaning the conviction still exists in restricted federal archives and can be revoked if you re-offend. An expungement, granted under the Expungement of Historically Unjust Convictions Act, permanently destroys or removes the judicial record of conviction from federal repositories so the person is deemed never to have been convicted. Expungements are free ($0) but apply only to a narrow list of historically unjust offences, such as repealed offences criminalizing consensual same-sex activity.',
				renderAnswer: () => (
					<>
						<p>
							A <strong>record suspension</strong> does not erase
							the historical fact of a conviction — it{' '}
							<strong>seals</strong> the record by keeping it
							separate and apart in CPIC so it stays hidden on
							standard Canadian background checks. Because the
							record is sealed rather than destroyed, a record
							suspension can be revoked or cease to have effect if
							you commit a new offence.
						</p>
						<p>
							An <strong>expungement</strong>, available under the{' '}
							<em>
								Expungement of Historically Unjust Convictions
								Act
							</em>
							, permanently <strong>destroys or removes</strong>{' '}
							the federal judicial record of conviction so the
							person is legally deemed never to have been
							convicted. Expungements carry a{' '}
							<strong>$0 fee</strong> and can even be requested
							for a deceased person, but they are strictly limited
							to specific historically unjust offences listed in
							the Act (such as repealed laws that criminalized
							consensual same-sex acts).
						</p>
					</>
				),
			},
		],
	},
	{
		id: 'travel-background-checks',
		heading: 'Travel & Background Checks',
		intro: 'What a record suspension does — and does not — change at the U.S. border and on Canadian employment checks.',
		items: [
			{
				id: 'us-travel',
				question:
					'Does a Canadian record suspension let me travel to the United States?',
				answer: 'No. A Canadian record suspension does not guarantee entry into the United States. U.S. Customs and Border Protection (CBP) is a foreign agency and does not recognize Canadian record suspensions or pardons under U.S. immigration law. If U.S. border authorities previously accessed or logged your criminal record, they retain that information even after your Canadian record is suspended. If your conviction makes you inadmissible to the U.S., you generally need a U.S. Entry Waiver (Form I-192) submitted through the CBP e-SAFE portal.',
				renderAnswer: () => (
					<>
						<p>
							<strong>
								No — a Canadian record suspension does not
								guarantee entry into the United States.
							</strong>{' '}
							U.S. Customs and Border Protection (CBP) enforces
							U.S. federal immigration law and does not recognize
							Canadian record suspensions or pardons.
						</p>
						<p>
							If U.S. border officials previously queried CPIC and
							logged your criminal record in their own database
							during an earlier crossing or secondary inspection,
							that record stays in U.S. systems even after the
							Parole Board of Canada seals your Canadian file.
							Likewise, if your offence makes you inadmissible
							under U.S. law (for example, certain controlled
							substance offences or crimes involving moral
							turpitude), you must still answer border officers
							truthfully.
						</p>
						<p>
							Canadians who are inadmissible to the United States
							generally need a{' '}
							<strong>U.S. Entry Waiver (Form I-192)</strong>,
							applied for through the official CBP{' '}
							<strong>e-SAFE</strong> portal. A U.S. Entry Waiver
							is a separate U.S. government process with its own
							filing fee and renewal cycle.
						</p>
					</>
				),
			},
			{
				id: 'background-checks-canada',
				question:
					'Does a suspended criminal record show up on a background check in Canada?',
				answer: 'No, a suspended criminal record does not appear on standard Canadian Criminal Record Checks or Judicial Matters Checks because the RCMP removes it from active CPIC searches. Under the Canadian Human Rights Act, federally regulated employers cannot discriminate against you based on a conviction with a granted record suspension. However, two key exceptions apply: listed sexual offences (Schedule 2 of the Criminal Records Act) remain flagged in CPIC for Vulnerable Sector Checks, and local police or provincial court archives follow their own provincial access and privacy laws.',
				renderAnswer: () => (
					<>
						<p>
							Once your record suspension is granted, the RCMP
							moves your conviction out of active CPIC search
							results. It{' '}
							<strong>
								will not show up on standard Canadian Criminal
								Record Checks
							</strong>{' '}
							used by most employers, landlords, educational
							institutions, and volunteer organizations. In
							addition, the <em>Canadian Human Rights Act</em>{' '}
							prohibits federally regulated employers from
							discriminating against someone because of a
							conviction for which a pardon or record suspension
							has been granted.
						</p>
						<p>Keep two important exceptions in mind:</p>
						<ul className="list-disc space-y-1.5 pl-5">
							<li>
								<strong>Vulnerable Sector Checks (VSC):</strong>{' '}
								If you were convicted of a sexual offence listed
								in Schedule 2 of the{' '}
								<em>Criminal Records Act</em>, your suspended
								record remains flagged in CPIC and may be
								disclosed when you apply for a paid or volunteer
								role in a position of trust or authority over
								children or vulnerable adults.
							</li>
							<li>
								<strong>
									Local police and provincial court records:
								</strong>{' '}
								A federal record suspension governs federal
								repositories such as CPIC. Municipal police
								services and provincial court registries follow
								provincial privacy and disclosure rules, though
								Canadian police services typically restrict
								access once notified by the RCMP.
							</li>
						</ul>
					</>
				),
			},
		],
	},
	{
		id: 'eligibility-offences',
		heading: 'Eligibility & Special Offences',
		intro: 'Rules for impaired driving (DUI), discharges, unpaid fines, and pre-2012 convictions.',
		items: [
			{
				id: 'dui-record-suspension',
				question:
					'Can I get a record suspension for a DUI / impaired driving conviction?',
				answer: 'Yes. Impaired driving convictions (DUI, over 80, or refusal to provide a breath sample) are eligible for a Canadian record suspension once you finish your entire sentence and complete the waiting period. Because impaired driving carries a mandatory minimum fine, discharges are not available. You must wait 5 years for a summary conviction or 10 years for an indictable conviction (or 3/5 years if your first offence occurred before March 13, 2012) after paying all fines and finishing any jail time or probation. A driving prohibition does not delay the waiting period, and a record suspension does not lift an active driving prohibition.',
				renderAnswer: () => (
					<>
						<p>
							<strong>Yes.</strong> Impaired driving convictions —
							including DUI, driving with a blood alcohol
							concentration over 80 mg, and refusing a breath or
							drug demand — are eligible for a Canadian record
							suspension. Because impaired driving offences carry
							a mandatory minimum fine under the{' '}
							<em>Criminal Code</em>, courts cannot grant a
							discharge, making a record suspension the primary
							way to seal the conviction.
						</p>
						<p>
							The waiting period is <strong>5 years</strong> for a
							summary conviction or <strong>10 years</strong> for
							an indictable conviction (or 3 years summary / 5
							years indictable if your first offence occurred
							before March 13, 2012). The clock starts only after
							you have paid all fines and restitution in full and
							completed any imprisonment or probation.
						</p>
						<p>
							<strong>Driving prohibitions:</strong> A
							court-ordered driving prohibition does <em>not</em>{' '}
							delay the start of your waiting period — and
							receiving a record suspension does <em>not</em>{' '}
							cancel or shorten an active driving prohibition or
							provincial licence suspension.
						</p>
					</>
				),
			},
			{
				id: 'discharges-withdrawn-charges',
				question:
					'Do I need a pardon for an absolute or conditional discharge or withdrawn charges?',
				answer: 'No. You do not need a record suspension for discharges or non-conviction dispositions such as withdrawn, dismissed, stayed, or acquitted charges, or peace bonds. Under the Criminal Records Act, absolute discharges granted on or after July 24, 1992 are automatically purged from CPIC after 1 year, and conditional discharges after 3 years. For withdrawn, dismissed, or stayed charges, you can request local police file and fingerprint destruction directly from the police service that laid the charge.',
				renderAnswer: () => (
					<>
						<p>
							<strong>No.</strong> Record suspensions only apply
							to criminal <em>convictions</em>. You do not apply
							to the Parole Board of Canada for discharges or
							charges that never resulted in a conviction.
						</p>
						<ul className="list-disc space-y-1.5 pl-5">
							<li>
								<strong>
									Absolute and conditional discharges:
								</strong>{' '}
								For discharges granted on or after{' '}
								<strong>July 24, 1992</strong>, the RCMP
								automatically removes them from CPIC after{' '}
								<strong>1 year</strong> (absolute discharge) or{' '}
								<strong>3 years</strong> (conditional discharge)
								from the date of sentencing. If your discharge
								occurred before July 24, 1992, you can submit a
								free purge request directly to the RCMP.
							</li>
							<li>
								<strong>
									Withdrawn, dismissed, stayed, or acquitted
									charges &amp; peace bonds:
								</strong>{' '}
								Because there is no conviction, no PBC
								application is required. However, fingerprints,
								photographs, and local police records may still
								be on file. Contact the local police service
								that laid the charge to request a{' '}
								<strong>
									fingerprint and photograph destruction
								</strong>
								.
							</li>
						</ul>
					</>
				),
			},
			{
				id: 'unpaid-fines-victim-surcharges',
				question:
					'What happens if I still owe fines or victim surcharges?',
				answer: 'Your waiting period does not start until your entire sentence is satisfied, which includes paying all court-ordered fines, restitution, and compensation orders in full. Two important statutory exceptions apply: unpaid mandatory victim surcharges imposed between October 24, 2013 and December 13, 2018 do not block eligibility or delay your waiting period, and unpaid fines or victim surcharges solely for simple possession of cannabis do not stop you from applying for a Cannabis Record Suspension under Bill C-93.',
				renderAnswer: () => (
					<>
						<p>
							Under the <em>Criminal Records Act</em>, your
							waiting period only begins after you have completed
							your <strong>entire sentence</strong> — including
							paying every court-ordered fine, restitution order,
							and compensation order in full. If a fine remains
							unpaid, your eligibility clock has not started yet.
						</p>
						<p>Two major federal exceptions apply:</p>
						<ul className="list-disc space-y-1.5 pl-5">
							<li>
								<strong>
									Victim surcharges (October 24, 2013 –
									December 13, 2018):
								</strong>{' '}
								Following the Supreme Court of Canada&rsquo;s
								ruling in <em>R. v. Boudreault</em>, unpaid
								mandatory federal victim surcharges imposed
								between October 24, 2013 and December 13, 2018
								do <strong>not</strong> delay your waiting
								period or prevent you from applying.
							</li>
							<li>
								<strong>
									Cannabis simple possession fines (Bill
									C-93):
								</strong>{' '}
								If your only conviction is for simple possession
								of cannabis, unpaid fines or victim surcharges
								for that offence do not stop you from applying
								under the{' '}
								<Link
									className="font-medium text-primary underline underline-offset-2 hover:text-primary-hover"
									href="/cannabis-record-suspension"
								>
									free Cannabis Record Suspension program
								</Link>
								.
							</li>
						</ul>
					</>
				),
			},
			{
				id: 'pre-2012-first-offence',
				question: 'What if my first offence happened before 2012?',
				answer: 'Per the March 19, 2020 Federal Court ruling, the Parole Board of Canada applies the waiting period rules that were in effect when your first offence occurred rather than retroactively imposing the longer 2012 waiting periods. If your first offence was committed before March 13, 2012, you typically qualify under the shorter 3-year (summary) or 5-year (indictable) waiting periods instead of 5 and 10 years.',
				renderAnswer: () => (
					<>
						<p>
							Following the{' '}
							<strong>March 19, 2020 Federal Court ruling</strong>
							, the Parole Board of Canada applies the eligibility
							rules that were in effect at the time you committed
							your <strong>first offence</strong>, rather than
							retroactively enforcing the longer waiting periods
							introduced in 2012.
						</p>
						<p>
							If your first offence occurred before{' '}
							<strong>March 13, 2012</strong>, you are generally
							eligible under the shorter pre-2012 waiting periods
							— <strong>3 years</strong> for summary convictions
							or <strong>5 years</strong> for indictable
							convictions — instead of 5 and 10 years. Review the
							exact date brackets on our{' '}
							<Link
								className="font-medium text-primary underline underline-offset-2 hover:text-primary-hover"
								href="/eligibility"
							>
								2026 Eligibility &amp; Waiting Period Guide
							</Link>
							.
						</p>
					</>
				),
			},
		],
	},
	{
		id: 'costs-timelines',
		heading: 'Costs, Timelines & Application Process',
		intro: 'What you will actually pay in 2026, how long review takes, and how the online PBC Service Portal and Board decisions work.',
		items: [
			{
				id: 'cost-2026',
				question:
					'How much does a Canadian record suspension cost in 2026?',
				answer: 'In 2026, the official Parole Board of Canada application processing fee is $50 CAD. You will also pay roughly $150 to $250 CAD in third-party document costs for digital fingerprinting, your RCMP certified criminal record check, local police record checks, and court information copies — bringing a typical DIY total to under $300 CAD. If you are applying solely for simple possession of cannabis, the PBC application fee is $0.',
				renderAnswer: () => (
					<>
						<p>
							In 2026, the official Parole Board of Canada
							processing fee is <strong>$50 CAD</strong>. Beyond
							the PBC fee, most applicants spend roughly{' '}
							<strong>$150 to $250 CAD</strong> in third-party
							document fees for digital fingerprinting, RCMP
							certified criminal record processing, local police
							checks for each municipality where they lived in the
							past 5 years, and courthouse document copies.
						</p>
						<p>
							For a straightforward Canadian application, doing it
							yourself typically costs{' '}
							<strong>under $300 CAD in total</strong>. If your
							only conviction is for simple possession of
							cannabis, the PBC processing fee is{' '}
							<strong>$0</strong>. See every fee line item on our{' '}
							<Link
								className="font-medium text-primary underline underline-offset-2 hover:text-primary-hover"
								href="/cost"
							>
								2026 Record Suspension Cost Breakdown
							</Link>
							.
						</p>
					</>
				),
			},
			{
				id: 'timeline-start-to-finish',
				question:
					'How long does a record suspension take from start to finish?',
				answer: 'Expect two phases: document gathering typically takes 2 to 4 months (fingerprinting, RCMP record, court information, and local police checks), followed by Parole Board of Canada review. Official PBC service standards are up to 6 months for summary offences, up to 12 months for indictable offences, and up to 24 months if the Board proposes to refuse the application. Actual wait times can be longer during PBC operational backlogs, and incomplete applications are returned without processing.',
				renderAnswer: () => (
					<>
						<p>Plan for two separate stages:</p>
						<ol className="list-decimal space-y-1.5 pl-5">
							<li>
								<strong>
									Document gathering (typically 2 to 4
									months):
								</strong>{' '}
								Getting electronic fingerprints, waiting for
								your RCMP Certified Criminal Record, requesting
								court information from each courthouse, and
								completing local police checks for every address
								from the last 5 years.
							</li>
							<li>
								<strong>Parole Board of Canada review:</strong>{' '}
								Official PBC service standards are{' '}
								<strong>up to 6 months</strong> for summary
								offences, <strong>up to 12 months</strong> for
								indictable offences, and{' '}
								<strong>up to 24 months</strong> if the Board
								proposes to refuse your application and invites
								written or oral representations.
							</li>
						</ol>
						<p>
							Because the PBC periodically experiences operational
							backlogs — and returns incomplete applications
							immediately without holding your place in line —
							double-checking every form and court seal before you
							submit is the best way to avoid preventable months
							of delay.
						</p>
					</>
				),
			},
			{
				id: 'apply-online-2026',
				subAnchorId: 'application-process',
				question: 'Can I apply for a record suspension online in 2026?',
				answer: 'Yes. On October 1, 2026, the Parole Board of Canada launched the PBC Service Portal. You can sign in using GCKey, complete your application digitally, upload required court and police documents, pay the $50 fee online, and check your application status. Mail-in paper applications are still accepted if you prefer.',
				renderAnswer: () => (
					<>
						<p>
							<strong>Yes.</strong> On{' '}
							<strong>October 1, 2026</strong>, the Parole Board
							of Canada launched the official{' '}
							<strong>PBC Service Portal</strong>. Applicants can
							register using a <strong>GCKey</strong> account to
							complete the record suspension forms online, upload
							supporting court and local police documents, pay the
							$50 PBC fee electronically, and track status updates
							without mail delays.
						</p>
						<p>
							Paper applications sent by mail are still accepted
							if you prefer, though the online portal helps catch
							missing fields before submission. Walk through every
							step in our{' '}
							<Link
								className="font-medium text-primary underline underline-offset-2 hover:text-primary-hover"
								href="/pbc-service-portal"
							>
								PBC Service Portal Guide
							</Link>
							.
						</p>
					</>
				),
			},
			{
				id: 'need-lawyer-or-pardon-company',
				question: 'Do I need a lawyer or pardon company to apply?',
				answer: 'No. The Parole Board of Canada confirms that you can apply directly without hiring a lawyer or private pardon company, and the official PBC Application Guide is completely free. Private companies and lawyers cannot speed up Parole Board review times or guarantee approval. You only need outside help if you want administrative support organizing paperwork or legal advice for a complex refusal or U.S. immigration issue.',
				renderAnswer: () => (
					<>
						<p>
							<strong>No.</strong> The Parole Board of Canada
							explicitly confirms that you do not need a lawyer,
							paralegal, or pardon company to apply. The official
							PBC Application Guide is free, and our{' '}
							<Link
								className="font-medium text-primary underline underline-offset-2 hover:text-primary-hover"
								href="/diy-guide"
							>
								DIY Record Suspension Guide
							</Link>{' '}
							walks through the entire process step by step.
						</p>
						<p>
							No private service or lawyer has special priority
							with the PBC —{' '}
							<strong>
								nobody can expedite Parole Board processing
								times or guarantee approval.
							</strong>{' '}
							If you have a complex multi-province record or
							simply want a calm, flat-fee review before you
							submit, choose transparent assistance rather than
							paying $1,000+ in bundled markups.
						</p>
					</>
				),
			},
			{
				id: 'what-if-refused',
				question:
					'What happens if the Parole Board refuses my application?',
				answer: 'Before refusing an application, the Parole Board of Canada must notify you in writing of its proposed refusal and give you the right to make written representations — or request an oral hearing — to address the Board’s concerns. If your application is ultimately refused, you must wait 1 year from the date of refusal before submitting a new application under section 4.2(4) of the Criminal Records Act.',
				renderAnswer: () => (
					<>
						<p>
							The Parole Board of Canada will not refuse your
							record suspension without first giving you a chance
							to respond. If the Board proposes to refuse your
							application (for example, over good conduct concerns
							or measurable benefit and sustained rehabilitation),
							it sends a written notice explaining the reasons and
							gives you the right to submit{' '}
							<strong>written representations</strong> or request
							an <strong>oral hearing</strong>.
						</p>
						<p>
							If the Board issues a final refusal after reviewing
							your response, section 4.2(4) of the{' '}
							<em>Criminal Records Act</em> requires you to wait{' '}
							<strong>1 full year</strong> from the date of
							refusal before submitting a new application.
						</p>
					</>
				),
			},
			{
				id: 'can-record-suspension-be-revoked',
				question: 'Can a record suspension ever be revoked?',
				answer: 'Yes. Under the Criminal Records Act, a record suspension automatically ceases to have effect if you are subsequently convicted of an indictable offence (or certain hybrid offences prosecuted by indictment) under a federal Act, or if the Board discovers you were ineligible at the time it was granted. The Parole Board may also revoke a record suspension if you are convicted of a subsequent summary offence, are no longer of good conduct, or knowingly made a false or deceptive statement on your application.',
				renderAnswer: () => (
					<>
						<p>
							<strong>Yes.</strong> A record suspension can end in
							two ways under the <em>Criminal Records Act</em>:
						</p>
						<ul className="list-disc space-y-1.5 pl-5">
							<li>
								<strong>Automatic cessation:</strong> It
								automatically ceases to have effect if you are
								later convicted of an indictable offence (or
								certain hybrid offences prosecuted by
								indictment) under a federal Act, or if the PBC
								determines you were actually ineligible when the
								suspension was ordered.
							</li>
							<li>
								<strong>Discretionary revocation:</strong> The
								Parole Board may revoke your record suspension
								if you are later convicted of a summary offence,
								if the Board is convinced you are{' '}
								<strong>no longer of good conduct</strong>, or
								if it finds you knowingly made a{' '}
								<strong>false or deceptive statement</strong> or
								concealed a material fact on your application.
							</li>
						</ul>
					</>
				),
			},
		],
	},
]

const ALL_FAQS: FaqItem[] = FAQ_GROUPS.flatMap((group) =>
	group.items.map(({ question, answer }) => ({ question, answer })),
)

const QUICK_JUMP_LINKS = [
	{ href: '#comparison-table', label: 'Comparison Table' },
	{ href: '#basics-definitions', label: 'Basics & Definitions' },
	{ href: '#travel-background-checks', label: 'Travel & Background Checks' },
	{ href: '#eligibility-offences', label: 'Eligibility & Special Offences' },
	{ href: '#costs-timelines', label: 'Costs & Timelines' },
	{ href: '#application-process', label: 'Application Process' },
]

const COMPARISON_ROWS = [
	{
		option: 'Record Suspension (Pardon)',
		authority: 'Parole Board of Canada (PBC)',
		cpicEffect:
			'Sealed — kept separate and apart from active CPIC records (Schedule 2 sexual offences remain flagged for Vulnerable Sector Checks)',
		cost: '$50 CAD PBC fee ($0 cannabis simple possession only) + ~$150–$250 document costs',
		eligibility:
			'Completed full sentence + 5-year (summary) or 10-year (indictable) wait; pre-2012 first offences follow 3/5-year rules; Schedule 1 & 4+ indictable exclusions apply',
	},
	{
		option: 'Expungement',
		authority: 'Parole Board of Canada (PBC)',
		cpicEffect:
			'Permanently destroyed or removed from federal repositories (deemed never convicted)',
		cost: '$0 CAD (no PBC application fee)',
		eligibility:
			'Only specific historically unjust convictions listed in the Expungement Act schedule (e.g., repealed same-sex offence provisions)',
	},
	{
		option: 'Absolute / Conditional Discharge',
		authority: 'Sentencing Court (automatic RCMP purge)',
		cpicEffect:
			'Automatically purged from CPIC after 1 year (absolute) or 3 years (conditional) for post-July 24, 1992 discharges',
		cost: '$0 CAD (automatic post-1992; free RCMP purge request for pre-July 24, 1992)',
		eligibility:
			'Findings of guilt where the court granted a discharge instead of registering a criminal conviction',
	},
	{
		option: 'U.S. Entry Waiver (Form I-192)',
		authority: 'U.S. Customs and Border Protection (CBP) via e-SAFE',
		cpicEffect: 'None — does not seal or modify your Canadian CPIC record',
		cost: 'US$1,100 CBP filing fee (subject to DHS fee schedules) + document/fingerprint fees',
		eligibility:
			'Canadians deemed inadmissible to the United States due to past criminal records or immigration grounds; issued for temporary periods (typically 1–5 years)',
	},
]

export default function FaqPage() {
	return (
		<main className="grow" id="main-content">
			<JsonLd data={faqJsonLd(ALL_FAQS)} />

			<GuideHeader
				badge="Frequently Asked Questions"
				breadcrumbs={[
					{ name: 'Home', path: '/' },
					{ name: 'FAQ', path: '/faq' },
				]}
				description="Straightforward, 2026-verified answers to the 14 most common questions about Canadian record suspensions (formerly pardons), U.S. travel, background checks, DUI rules, fees, and the PBC Service Portal."
				title="Canadian Pardon & Record Suspension FAQ"
			/>

			<div className="container mx-auto max-w-4xl px-6 py-12 md:py-16">
				{/* Quick Jump Navigation */}
				<nav
					aria-label="FAQ categories"
					className="mb-12 rounded-2xl border border-slate-200 bg-slate-50 p-6"
				>
					<p className="mb-3 font-bold text-slate-900 text-sm uppercase tracking-wider">
						Jump to a Topic
					</p>
					<ul className="flex flex-wrap gap-2.5">
						{QUICK_JUMP_LINKS.map((link) => (
							<li key={link.href}>
								<a
									className="inline-flex items-center rounded-lg border border-slate-300 bg-white px-3.5 py-2 font-medium text-slate-800 text-sm transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"
									href={link.href}
								>
									{link.label}
								</a>
							</li>
						))}
					</ul>
				</nav>

				{/* Comparison Table */}
				<section
					aria-labelledby="comparison-table-heading"
					className="mb-14 scroll-mt-24"
					id="comparison-table"
				>
					<h2
						className="mb-3 font-bold text-2xl text-slate-900 sm:text-3xl"
						id="comparison-table-heading"
					>
						Record Suspension vs. Expungement vs. Discharge vs. U.S.
						Entry Waiver
					</h2>
					<p className="mb-6 text-slate-700 leading-relaxed">
						Many Canadians confuse Canadian pardons with
						expungements, court discharges, and U.S. travel waivers.
						Use this quick reference to see which process actually
						fits your situation.
					</p>

					<div
						aria-labelledby="comparison-table-caption"
						className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-xs"
						role="region"
					>
						<table className="w-full min-w-[680px] border-collapse text-left text-sm">
							<caption
								className="border-slate-200 border-b bg-slate-50 px-5 py-3 text-left font-semibold text-slate-800"
								id="comparison-table-caption"
							>
								Comparison of Canadian Record Relief Options and
								U.S. Entry Waivers (2026)
							</caption>
							<thead className="border-slate-200 border-b bg-slate-900 text-white">
								<tr>
									<th
										className="px-5 py-3.5 font-semibold"
										scope="col"
									>
										Option
									</th>
									<th
										className="px-5 py-3.5 font-semibold"
										scope="col"
									>
										Who Grants It
									</th>
									<th
										className="px-5 py-3.5 font-semibold"
										scope="col"
									>
										Effect on CPIC
									</th>
									<th
										className="px-5 py-3.5 font-semibold"
										scope="col"
									>
										Cost
									</th>
									<th
										className="px-5 py-3.5 font-semibold"
										scope="col"
									>
										Eligibility
									</th>
								</tr>
							</thead>
							<tbody className="divide-y divide-slate-200 text-slate-700">
								{COMPARISON_ROWS.map((row) => (
									<tr
										className="align-top odd:bg-white even:bg-slate-50/60"
										key={row.option}
									>
										<th
											className="px-5 py-4 font-bold text-slate-900"
											scope="row"
										>
											{row.option}
										</th>
										<td className="px-5 py-4 leading-relaxed">
											{row.authority}
										</td>
										<td className="px-5 py-4 leading-relaxed">
											{row.cpicEffect}
										</td>
										<td className="px-5 py-4 leading-relaxed">
											{row.cost}
										</td>
										<td className="px-5 py-4 leading-relaxed">
											{row.eligibility}
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				</section>

				{/* 4 FAQ Sections (14 High-Intent Questions) */}
				<div className="space-y-14">
					{FAQ_GROUPS.map((group) => (
						<section
							aria-labelledby={`${group.id}-heading`}
							className="scroll-mt-24"
							id={group.id}
							key={group.id}
						>
							<h2
								className="mb-2 font-bold text-2xl text-slate-900 sm:text-3xl"
								id={`${group.id}-heading`}
							>
								{group.heading}
							</h2>
							<p className="mb-6 text-slate-700 leading-relaxed">
								{group.intro}
							</p>

							<div className="space-y-3">
								{group.items.map((item) => (
									<div
										className={
											item.subAnchorId
												? 'scroll-mt-24'
												: undefined
										}
										id={item.subAnchorId}
										key={item.id}
									>
										<details
											className="group scroll-mt-24 rounded-xl border border-slate-200 bg-white transition-colors open:border-slate-300 open:shadow-xs"
											id={item.id}
										>
											<summary className="flex cursor-pointer list-none items-start gap-3 px-5 py-4 font-semibold text-base text-slate-900 transition-colors hover:text-primary focus-visible:rounded-xl focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2 sm:px-6 sm:py-5 [&::-webkit-details-marker]:hidden">
												<span
													aria-hidden="true"
													className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center text-primary transition-transform duration-200 group-open:rotate-90 motion-reduce:transition-none"
												>
													<svg
														aria-hidden="true"
														className="h-4 w-4"
														fill="none"
														stroke="currentColor"
														strokeLinecap="round"
														strokeLinejoin="round"
														strokeWidth="2.5"
														viewBox="0 0 24 24"
													>
														<path d="m9 18 6-6-6-6" />
													</svg>
												</span>
												<span className="leading-snug">
													{item.question}
												</span>
											</summary>
											<div className="space-y-3 border-slate-100 border-t px-5 pt-4 pb-5 pl-13 text-slate-700 leading-relaxed sm:px-6 sm:pb-6 sm:pl-14">
												{item.renderAnswer()}
											</div>
										</details>
									</div>
								))}
							</div>
						</section>
					))}
				</div>

				<GuideCta
					description="Most straightforward Canadian record suspensions can be completed DIY for under $300. If you still have questions about your convictions or want a careful document check before submitting, we offer flat-fee $100 Orientation & Review or $300 Full Assistance."
					heading="Still have questions about your specific record?"
				/>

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
