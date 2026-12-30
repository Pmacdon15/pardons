import Link from 'next/link'
import { PBC_GUIDE_PDF_URL, PBC_PORTAL_URL } from '@/lib/seo'

export function DIYSection() {
	return (
		<section
			aria-labelledby="diy-heading"
			className="container mx-auto scroll-mt-24 px-6 py-24"
			id="diy"
		>
			<div className="mx-auto max-w-4xl rounded-3xl bg-slate-900 p-8 text-center text-white sm:p-12">
				<h2 className="mb-6 font-bold text-4xl" id="diy-heading">
					Do It Yourself
				</h2>
				<p className="mb-8 text-slate-300 text-xl leading-relaxed">
					You don't need expensive legal services. Many Canadians
					successfully complete the process on their own.
				</p>

				<div className="mb-12 grid gap-6 rounded-2xl bg-slate-800 p-8 text-left sm:grid-cols-3">
					<div>
						<p className="mb-1 font-bold text-2xl text-rose-300">
							$50
						</p>
						<p className="font-semibold text-slate-200 text-sm uppercase tracking-widest">
							PBC Fee
						</p>
					</div>
					<div>
						<p className="mb-1 font-bold text-2xl text-rose-300">
							$150–$200
						</p>
						<p className="font-semibold text-slate-200 text-sm uppercase tracking-widest">
							Documentation
						</p>
					</div>
					<div>
						<p className="mb-1 font-bold text-2xl text-rose-300">
							&lt; $300
						</p>
						<p className="font-semibold text-slate-200 text-sm uppercase tracking-widest">
							Total Cost
						</p>
					</div>
				</div>

				<div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
					<a
						className="inline-block rounded-full bg-white px-8 py-4 font-bold text-lg text-slate-900 transition-colors hover:bg-slate-200 sm:px-10 sm:py-5"
						href={PBC_GUIDE_PDF_URL}
						rel="noopener noreferrer"
						target="_blank"
					>
						Download PDF Application Guide
					</a>
					<a
						className="inline-block rounded-full border-2 border-white px-8 py-4 font-bold text-lg text-white transition-colors hover:bg-white hover:text-slate-900 sm:px-10 sm:py-5"
						href={PBC_PORTAL_URL}
						rel="noopener noreferrer"
						target="_blank"
					>
						Apply Online (PBC Portal)
					</a>
				</div>

				<div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm">
					<Link
						className="font-semibold text-rose-300 underline underline-offset-4 transition-colors hover:text-white"
						href="/diy-guide"
					>
						Read the 10-step DIY guide
					</Link>
					<Link
						className="font-semibold text-rose-300 underline underline-offset-4 transition-colors hover:text-white"
						href="/pbc-service-portal"
					>
						2026 PBC Service Portal walkthrough
					</Link>
					<Link
						className="font-semibold text-rose-300 underline underline-offset-4 transition-colors hover:text-white"
						href="/cost"
					>
						See the full 2026 cost breakdown
					</Link>
				</div>
			</div>
		</section>
	)
}
