import Link from 'next/link'

export function EligibilitySection() {
	return (
		<section
			aria-labelledby="eligibility-heading"
			className="container mx-auto scroll-mt-24 px-6 py-24"
			id="eligibility"
		>
			<div className="mb-16 text-center">
				<h2
					className="mb-4 font-bold text-4xl text-slate-900"
					id="eligibility-heading"
				>
					Eligibility &amp; Wait Times
				</h2>
				<p className="text-slate-600">
					Ensure you have waited the necessary time before starting
					your application.
				</p>
			</div>

			<div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2">
				<div className="rounded-2xl border border-slate-200 bg-white p-10 transition-colors hover:border-primary">
					<p className="mb-4 font-black text-4xl text-primary">
						5 Years
					</p>
					<h3 className="mb-2 font-bold text-slate-900 text-xl">
						Summary Convictions
					</h3>
					<p className="text-slate-600 text-sm leading-relaxed">
						Waiting period begins once all parts of your sentence
						are fully completed, including fines, restitution, and
						probation.
					</p>
				</div>
				<div className="relative rounded-2xl border border-primary bg-white p-10 shadow-lg">
					<span className="absolute -top-3.5 right-8 rounded-full bg-primary px-3 py-1 font-bold text-white text-xs uppercase tracking-wider">
						Most Common
					</span>
					<p className="mb-4 font-black text-4xl text-primary">
						10 Years
					</p>
					<h3 className="mb-2 font-bold text-slate-900 text-xl">
						Indictable Offences
					</h3>
					<p className="text-slate-600 text-sm leading-relaxed">
						Waiting period begins once all parts of your sentence
						are fully completed, including fines, restitution, and
						probation.
					</p>
				</div>
			</div>

			<div className="mx-auto mt-8 max-w-4xl rounded-2xl border border-emerald-200 bg-emerald-50 p-8">
				<div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
					<div className="max-w-xl">
						<p className="mb-1 font-bold text-emerald-900 text-sm uppercase tracking-wider">
							Special Wait-Period Rules
						</p>
						<h3 className="mb-2 font-bold text-slate-900 text-xl">
							0-Year Wait &amp; $0 Fee for Cannabis Simple
							Possession (Bill C-93)
						</h3>
						<p className="text-slate-700 text-sm leading-relaxed">
							Simple possession of cannabis has no waiting period
							and no PBC application fee. Certain offences
							committed before March 13, 2012 may also qualify for
							shorter 3- or 5-year waiting periods.
						</p>
					</div>
					<div className="flex shrink-0 flex-col gap-3">
						<Link
							className="inline-flex min-h-11 items-center justify-center rounded-lg bg-slate-900 px-5 py-3 text-center font-semibold text-sm text-white transition-colors hover:bg-slate-800"
							href="/eligibility"
						>
							Use the Free Eligibility &amp; Wait-Time Calculator
						</Link>
						<Link
							className="inline-flex min-h-11 items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-3 text-center font-semibold text-slate-800 text-sm transition-colors hover:border-primary hover:text-primary"
							href="/cannabis-record-suspension"
						>
							Cannabis Record Suspension Guide
						</Link>
					</div>
				</div>
			</div>
		</section>
	)
}
