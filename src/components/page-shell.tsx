import Link from 'next/link'
import { JsonLd } from '@/components/json-ld'
import {
	type BreadcrumbItem,
	breadcrumbJsonLd,
	LAST_VERIFIED_LABEL,
	PBC_APPLYING_URL,
	PBC_PORTAL_URL,
} from '@/lib/seo'

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
	return (
		<>
			<JsonLd data={breadcrumbJsonLd(items)} />
			<nav aria-label="Breadcrumb" className="mb-6">
				<ol className="flex flex-wrap items-center gap-2 text-slate-600 text-sm">
					{items.map((item, index) => {
						const isLast = index === items.length - 1
						return (
							<li
								className="flex items-center gap-2"
								key={item.path}
							>
								{index > 0 && (
									<span
										aria-hidden="true"
										className="text-slate-400"
									>
										/
									</span>
								)}
								{isLast ? (
									<span
										aria-current="page"
										className="font-medium text-slate-900"
									>
										{item.name}
									</span>
								) : (
									<Link
										className="transition-colors hover:text-primary hover:underline"
										href={item.path}
									>
										{item.name}
									</Link>
								)}
							</li>
						)
					})}
				</ol>
			</nav>
		</>
	)
}

export function GuideHeader({
	badge,
	title,
	description,
	breadcrumbs,
}: {
	badge: string
	title: string
	description: string
	breadcrumbs: BreadcrumbItem[]
}) {
	return (
		<section className="border-slate-200 border-b bg-slate-50 py-14 md:py-18">
			<div className="container mx-auto max-w-4xl px-6">
				<Breadcrumbs items={breadcrumbs} />
				<p className="mb-3 inline-block rounded-full bg-primary/10 px-3 py-1 font-semibold text-primary text-xs uppercase tracking-wider">
					{badge}
				</p>
				<h1 className="mb-4 font-extrabold text-3xl text-slate-900 tracking-tight sm:text-4xl md:text-5xl">
					{title}
				</h1>
				<p className="mb-6 max-w-3xl text-lg text-slate-600 leading-relaxed">
					{description}
				</p>
				<p className="text-slate-600 text-sm">
					Verified against official Parole Board of Canada (PBC)
					guidelines · Updated{' '}
					<strong className="font-semibold text-slate-800">
						{LAST_VERIFIED_LABEL}
					</strong>
				</p>
			</div>
		</section>
	)
}

export function GuideCta({
	heading = 'Want a second set of eyes on your application?',
	description = 'Many Canadians complete their record suspension on their own for under $300. If you want straightforward flat-fee help without $1,000+ markups, we offer a $100 Orientation & Document Review or a $300 Full Assistance Package.',
}: {
	heading?: string
	description?: string
}) {
	return (
		<section
			aria-labelledby="guide-cta-heading"
			className="mt-14 rounded-2xl bg-slate-900 p-8 text-white sm:p-10"
		>
			<h2
				className="mb-3 font-bold text-2xl sm:text-3xl"
				id="guide-cta-heading"
			>
				{heading}
			</h2>
			<p className="mb-6 max-w-2xl text-slate-300 leading-relaxed">
				{description}
			</p>
			<div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
				<Link
					className="inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 font-bold text-white transition-colors hover:bg-primary-hover"
					href="/contact?subject=300-full-assistance"
				>
					Get $300 Full Assistance
				</Link>
				<Link
					className="inline-flex items-center justify-center rounded-lg bg-white px-6 py-3 font-bold text-slate-900 transition-colors hover:bg-slate-200"
					href="/contact?subject=100-consultation"
				>
					Book $100 Orientation
				</Link>
				<a
					className="inline-flex items-center justify-center rounded-lg border border-slate-500 px-6 py-3 font-semibold text-white transition-colors hover:border-white hover:bg-slate-800"
					href={PBC_PORTAL_URL}
					rel="noopener noreferrer"
					target="_blank"
				>
					Open Official PBC Portal
				</a>
			</div>
		</section>
	)
}

export function OfficialSources({
	links,
}: {
	links?: Array<{ label: string; href: string }>
}) {
	const defaultLinks = [
		{
			label: 'Parole Board of Canada — Applying for a Record Suspension (Canada.ca)',
			href: PBC_APPLYING_URL,
		},
		{
			label: 'Parole Board of Canada — PBC Service Portal (Canada.ca)',
			href: PBC_PORTAL_URL,
		},
	]
	const items = links && links.length > 0 ? links : defaultLinks

	return (
		<aside
			aria-labelledby="official-sources-heading"
			className="mt-12 rounded-xl border border-slate-200 bg-slate-50 p-6 text-slate-700 text-sm"
		>
			<h2
				className="mb-3 font-bold text-base text-slate-900"
				id="official-sources-heading"
			>
				Official Sources &amp; Important Notice
			</h2>
			<ul className="mb-4 list-disc space-y-1.5 pl-5">
				{items.map((link) => (
					<li key={link.href}>
						<a
							className="font-medium text-primary underline decoration-primary/40 underline-offset-2 transition-colors hover:text-primary-hover"
							href={link.href}
							rel="noopener noreferrer"
							target="_blank"
						>
							{link.label}
						</a>
					</li>
				))}
			</ul>
			<p className="text-slate-600 leading-relaxed">
				Pardons Are Us is a private assistance service and is not
				affiliated with the Parole Board of Canada, the RCMP, or any
				government agency. We provide application guidance and document
				organization — not legal representation — and using a private
				service does not speed up PBC review times or guarantee
				approval.
			</p>
		</aside>
	)
}
