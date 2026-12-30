import {
	ArrowRight,
	Calculator,
	DollarSign,
	FileText,
	Globe,
	HelpCircle,
	Leaf,
} from 'lucide-react'
import Link from 'next/link'

const guides = [
	{
		href: '/pbc-service-portal',
		title: '2026 PBC Service Portal Guide',
		description:
			'Apply online via GCKey, upload supporting documents, and pay the $50 fee directly through the Parole Board of Canada portal.',
		icon: Globe,
	},
	{
		href: '/diy-guide',
		title: '10-Step DIY Application Guide',
		description:
			'Step-by-step instructions covering RCMP digital fingerprints, court information forms, and 5-year local police record checks.',
		icon: FileText,
	},
	{
		href: '/cost',
		title: '2026 Cost Breakdown',
		description:
			'Compare the exact $50 PBC fee, RCMP and police check costs, and DIY totals against commercial pardon company markups.',
		icon: DollarSign,
	},
	{
		href: '/eligibility',
		title: 'Eligibility & Wait-Time Calculator',
		description:
			'Check 3-, 5-, or 10-year waiting periods and confirm when your sentence completion date starts the eligibility clock.',
		icon: Calculator,
	},
	{
		href: '/cannabis-record-suspension',
		title: 'Free Cannabis Record Suspension (Bill C-93)',
		description:
			'Learn how to apply for a simple cannabis possession record suspension with a $0 PBC fee and no waiting period.',
		icon: Leaf,
	},
	{
		href: '/faq',
		title: 'Canadian Pardon FAQ',
		description:
			'Clear answers on U.S. travel and entry waivers, DUI convictions, discharges, background checks, and PBC timelines.',
		icon: HelpCircle,
	},
] as const

export function GuidesSection() {
	return (
		<section
			aria-labelledby="guides-heading"
			className="border-slate-200 border-t bg-slate-50 py-20"
		>
			<div className="container mx-auto px-6">
				<div className="mb-14 text-center">
					<h2
						className="mb-4 font-bold text-4xl text-slate-900"
						id="guides-heading"
					>
						Canadian Record Suspension Guides &amp; Tools
					</h2>
					<p className="mx-auto max-w-2xl text-lg text-slate-600">
						Free, up-to-date 2026 resources to help you prepare your
						Parole Board of Canada application with confidence.
					</p>
				</div>

				<div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2 lg:grid-cols-3">
					{guides.map((guide) => {
						const Icon = guide.icon
						return (
							<Link
								className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-[border-color,box-shadow] hover:border-primary/50 hover:shadow-md focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"
								href={guide.href}
								key={guide.href}
							>
								<div>
									<div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
										<Icon
											aria-hidden="true"
											className="h-5 w-5"
										/>
									</div>
									<h3 className="mb-2 font-bold text-slate-900 text-xl transition-colors group-hover:text-primary">
										{guide.title}
									</h3>
									<p className="text-slate-600 text-sm leading-relaxed">
										{guide.description}
									</p>
								</div>
								<span className="mt-6 inline-flex items-center gap-1.5 font-semibold text-primary text-sm">
									<span>Read guide</span>
									<ArrowRight
										aria-hidden="true"
										className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
									/>
								</span>
							</Link>
						)
					})}
				</div>
			</div>
		</section>
	)
}
