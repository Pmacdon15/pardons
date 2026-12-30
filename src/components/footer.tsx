import Link from 'next/link'
import { MapleLeafIcon } from '@/components/maple-leaf-icon'
import { CONTACT_EMAIL, PBC_GUIDE_PDF_URL, PBC_PORTAL_URL } from '@/lib/seo'

const guideLinks = [
	{ href: '/pbc-service-portal', label: '2026 PBC Service Portal Guide' },
	{ href: '/diy-guide', label: '10-Step DIY Application Guide' },
	{ href: '/cost', label: '2026 Record Suspension Costs' },
	{ href: '/eligibility', label: 'Eligibility & Wait-Time Calculator' },
	{
		href: '/cannabis-record-suspension',
		label: 'Cannabis Record Suspension (Bill C-93)',
	},
] as const

const companyLinks = [
	{ href: '/faq', label: 'Canadian Pardon FAQ' },
	{ href: '/about', label: 'About Pardons Are Us' },
	{ href: '/contact', label: 'Contact Us' },
] as const

export default function Footer() {
	return (
		<footer className="border-slate-800 border-t bg-slate-900 py-16 text-slate-300">
			<div className="container mx-auto px-6">
				<div className="grid gap-12 md:grid-cols-3">
					<div>
						<Link
							className="inline-flex items-center gap-3 font-bold text-white text-xl"
							href="/"
						>
							<MapleLeafIcon className="h-6 w-6 shrink-0" />
							<span>Pardons Are Us</span>
						</Link>
						<p className="mt-4 max-w-sm text-slate-300 text-sm leading-relaxed">
							Helping Canadians navigate the record suspension
							process since 2026. Transparent DIY resources and
							honest flat-fee assistance when you need it most.
						</p>
						<p className="mt-4 text-sm">
							<a
								className="font-medium text-rose-300 underline-offset-4 transition-colors hover:text-white hover:underline"
								href={`mailto:${CONTACT_EMAIL}`}
							>
								{CONTACT_EMAIL}
							</a>
						</p>
						<p className="mt-1 text-slate-300 text-sm">
							Mon – Fri: 9:00 AM – 5:00 PM ET
						</p>
					</div>

					<nav
						aria-label="Footer"
						className="grid gap-10 sm:grid-cols-2 md:col-span-2"
					>
						<div>
							<h2 className="mb-4 font-semibold text-sm text-white uppercase tracking-wider">
								Record Suspension Guides
							</h2>
							<ul className="space-y-3 text-sm">
								{guideLinks.map((item) => (
									<li key={item.href}>
										<Link
											className="text-slate-300 underline-offset-4 transition-colors hover:text-white hover:underline"
											href={item.href}
										>
											{item.label}
										</Link>
									</li>
								))}
							</ul>
						</div>

						<div>
							<h2 className="mb-4 font-semibold text-sm text-white uppercase tracking-wider">
								Company &amp; Support
							</h2>
							<ul className="space-y-3 text-sm">
								{companyLinks.map((item) => (
									<li key={item.href}>
										<Link
											className="text-slate-300 underline-offset-4 transition-colors hover:text-white hover:underline"
											href={item.href}
										>
											{item.label}
										</Link>
									</li>
								))}
								<li>
									<a
										className="text-slate-300 underline-offset-4 transition-colors hover:text-white hover:underline"
										href={PBC_PORTAL_URL}
										rel="noopener noreferrer"
										target="_blank"
									>
										Official PBC Service Portal (Canada.ca)
									</a>
								</li>
								<li>
									<a
										className="text-slate-300 underline-offset-4 transition-colors hover:text-white hover:underline"
										href={PBC_GUIDE_PDF_URL}
										rel="noopener noreferrer"
										target="_blank"
									>
										Official PBC Application Guide (PDF)
									</a>
								</li>
							</ul>
						</div>
					</nav>
				</div>

				<div className="mt-12 border-slate-800 border-t pt-8 text-center text-slate-300 text-sm">
					<p>
						&copy; 2026 Pardons Are Us. All Rights Reserved. We are
						a private assistance service and are not a government
						agency, the Parole Board of Canada, or a law firm.
					</p>
				</div>
			</div>
		</footer>
	)
}
