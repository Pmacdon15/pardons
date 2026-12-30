import Link from 'next/link'

export function Hero() {
	return (
		<section className="py-20 text-center md:py-24">
			<div className="container mx-auto px-6">
				<p className="mb-6 inline-flex items-center rounded-full border border-rose-200 bg-rose-50 px-4 py-1.5 font-semibold text-red-800 text-sm">
					2026 PBC Service Portal &amp; DIY Guides
				</p>
				<h1 className="mx-auto mb-6 max-w-4xl font-extrabold text-4xl text-slate-900 tracking-tight sm:text-5xl md:text-6xl">
					Canadian Pardon &amp; Record Suspension Assistance
				</h1>
				<p className="mx-auto mb-10 max-w-2xl text-lg text-slate-600 leading-relaxed sm:text-xl">
					Getting a Canadian record suspension (pardon) is accessible
					and straightforward. Complete your Parole Board of Canada
					application yourself for under $300 total, or get honest
					flat-fee help ($100 or $300) without $1,000+ markups.
				</p>
				<div className="flex flex-col justify-center gap-4 sm:flex-row">
					<Link
						className="rounded-lg bg-primary px-8 py-4 font-bold text-lg text-white transition-colors hover:bg-primary-hover"
						href="/contact?subject=inquiry"
					>
						Get Professional Help
					</Link>
					<Link
						className="rounded-lg bg-slate-100 px-8 py-4 font-bold text-lg text-slate-800 transition-colors hover:bg-slate-200"
						href="/diy-guide"
					>
						Read the DIY Guide
					</Link>
				</div>
				<p className="mt-6 text-slate-600 text-sm">
					Not sure if your waiting period is over?{' '}
					<Link
						className="font-semibold text-primary underline underline-offset-4 transition-colors hover:text-primary-hover"
						href="/eligibility"
					>
						Check Your Eligibility
					</Link>
				</p>
			</div>
		</section>
	)
}
