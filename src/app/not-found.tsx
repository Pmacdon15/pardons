import Link from 'next/link'

const HELPFUL_LINKS = [
	{
		description:
			'Start from our main overview of DIY and flat-fee options.',
		href: '/',
		label: 'Home',
	},
	{
		description:
			'Step-by-step instructions to apply yourself for under $300.',
		href: '/diy-guide',
		label: 'DIY Pardon Guide',
	},
	{
		description:
			'Check 5- and 10-year waiting periods and offence eligibility.',
		href: '/eligibility',
		label: 'Eligibility Rules',
	},
	{
		description:
			'How to submit online with the 2026 Parole Board of Canada portal.',
		href: '/pbc-service-portal',
		label: '2026 PBC Service Portal',
	},
	{
		description:
			'Compare official DIY fees with flat-fee review and private agencies.',
		href: '/cost',
		label: 'Cost Breakdown',
	},
	{
		description:
			'Answers on timelines, fingerprinting, travel, and common pitfalls.',
		href: '/faq',
		label: 'Frequently Asked Questions',
	},
	{
		description:
			'Get in touch for $100 orientation or $300 full assistance.',
		href: '/contact',
		label: 'Contact Pardons Are Us',
	},
] as const

export default function NotFound() {
	return (
		<main
			className="flex flex-1 items-center justify-center bg-slate-50 px-4 py-16 sm:px-6 lg:px-8"
			id="main-content"
		>
			<div className="mx-auto w-full max-w-3xl">
				<div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
					<p className="font-semibold text-primary text-sm uppercase tracking-wider">
						Error 404
					</p>
					<h1 className="mt-2 font-bold text-3xl text-slate-900 tracking-tight sm:text-4xl">
						Page not found
					</h1>
					<p className="mt-3 text-base text-slate-600 leading-relaxed">
						The page you requested may have moved or does not exist.
						Use one of the Canadian record suspension resources
						below to find what you need.
					</p>

					<div className="mt-6 flex flex-wrap gap-3">
						<Link
							className="inline-flex items-center justify-center rounded-lg bg-primary px-5 py-2.5 font-semibold text-sm text-white transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"
							href="/"
						>
							Back to Home
						</Link>
						<Link
							className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 font-semibold text-slate-800 text-sm transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"
							href="/contact"
						>
							Contact Us
						</Link>
					</div>

					<nav aria-label="Helpful pages" className="mt-10">
						<h2 className="font-semibold text-slate-900 text-sm uppercase tracking-wider">
							Popular Resources
						</h2>
						<ul className="mt-4 grid gap-3 sm:grid-cols-2">
							{HELPFUL_LINKS.map((item) => (
								<li key={item.href}>
									<Link
										className="block rounded-xl border border-slate-200 p-4 transition-colors hover:border-primary/40 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"
										href={item.href}
									>
										<span className="block font-semibold text-slate-900 text-sm">
											{item.label}
										</span>
										<span className="mt-1 block text-slate-600 text-xs leading-relaxed">
											{item.description}
										</span>
									</Link>
								</li>
							))}
						</ul>
					</nav>
				</div>
			</div>
		</main>
	)
}
