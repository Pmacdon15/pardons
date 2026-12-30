import { Briefcase, Plane, ShieldCheck } from 'lucide-react'
import Link from 'next/link'

export function InfoSection() {
	return (
		<section
			aria-labelledby="why-pardon-heading"
			className="scroll-mt-24 border-slate-200 border-y bg-slate-50 py-24"
			id="how-it-works"
		>
			<div className="container mx-auto px-6">
				<div className="mb-16 text-center">
					<h2
						className="mb-4 font-bold text-4xl text-slate-900"
						id="why-pardon-heading"
					>
						Why Get a Pardon?
					</h2>
					<p className="mx-auto max-w-2xl text-slate-600 italic">
						"A record suspension opens doors that were previously
						closed."
					</p>
				</div>

				<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
					<div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-[border-color,box-shadow] hover:border-primary/50 hover:shadow-md md:col-span-2 lg:row-span-2">
						<div className="relative z-10">
							<div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
								<Briefcase
									aria-hidden="true"
									className="h-6 w-6"
								/>
							</div>
							<h3 className="mb-4 font-bold text-3xl text-slate-900 tracking-tight">
								Career Advancement
							</h3>
							<p className="max-w-md text-lg text-slate-600 leading-relaxed">
								Most employers in Canada conduct background
								checks. A record suspension ensures your record
								is kept separate, allowing you to apply for any
								position with confidence and compete on a level
								playing field.
							</p>
						</div>
						<div className="mt-12 flex items-center gap-2">
							<span className="h-1 w-8 rounded-full bg-primary" />
							<p className="font-semibold text-primary text-sm uppercase tracking-wider">
								Professional Growth
							</p>
						</div>
						<div className="pointer-events-none absolute -right-8 -bottom-8 opacity-[0.03] transition-transform duration-500 group-hover:scale-110">
							<Briefcase
								aria-hidden="true"
								className="h-64 w-64"
							/>
						</div>
					</div>

					<div className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-[border-color,box-shadow] hover:border-primary/50 hover:shadow-md">
						<div className="relative z-10">
							<div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
								<Plane aria-hidden="true" className="h-5 w-5" />
							</div>
							<h3 className="mb-2 font-bold text-slate-900 text-xl">
								International Travel &amp; U.S. Entry
							</h3>
							<p className="text-slate-600 text-sm leading-relaxed">
								Sealing your Canadian record can reduce barriers
								for international travel and employment.
								However,{' '}
								<strong className="font-semibold text-slate-800">
									U.S. border officials (CBP) do not recognize
									Canadian record suspensions
								</strong>
								—travellers previously logged by U.S.
								authorities may still require a U.S. Entry
								Waiver (Form I-192).
							</p>
							<Link
								className="mt-3 inline-block font-semibold text-primary text-sm underline underline-offset-4 transition-colors hover:text-primary-hover"
								href="/faq#us-travel"
							>
								Read our U.S. travel &amp; waiver FAQ
							</Link>
						</div>
						<div className="pointer-events-none absolute -right-4 -bottom-4 opacity-[0.03] transition-transform duration-500 group-hover:scale-110">
							<Plane aria-hidden="true" className="h-32 w-32" />
						</div>
					</div>

					<div className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-[border-color,box-shadow] hover:border-primary/50 hover:shadow-md">
						<div className="relative z-10">
							<div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
								<ShieldCheck
									aria-hidden="true"
									className="h-5 w-5"
								/>
							</div>
							<h3 className="mb-2 font-bold text-slate-900 text-xl">
								True Closure
							</h3>
							<p className="text-slate-600 text-sm leading-relaxed">
								Finally close the book on your past. A record
								suspension provides the legal and emotional
								closure you need to move forward.
							</p>
						</div>
						<div className="pointer-events-none absolute -right-4 -bottom-4 opacity-[0.03] transition-transform duration-500 group-hover:scale-110">
							<ShieldCheck
								aria-hidden="true"
								className="h-32 w-32"
							/>
						</div>
					</div>
				</div>
			</div>
		</section>
	)
}
