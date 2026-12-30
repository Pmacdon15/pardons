import { Menu } from 'lucide-react'
import Link from 'next/link'
import { MapleLeafIcon } from '@/components/maple-leaf-icon'

const desktopNavLinks = [
	{ href: '/diy-guide', label: 'DIY Guide' },
	{ href: '/pbc-service-portal', label: 'PBC Portal' },
	{ href: '/cost', label: 'Cost' },
	{ href: '/eligibility', label: 'Eligibility' },
	{ href: '/faq', label: 'FAQ' },
] as const

const mobileNavLinks = [
	{ href: '/diy-guide', label: 'DIY Guide' },
	{ href: '/pbc-service-portal', label: 'PBC Portal' },
	{ href: '/cost', label: 'Cost Breakdown' },
	{ href: '/eligibility', label: 'Eligibility & Wait Times' },
	{
		href: '/cannabis-record-suspension',
		label: 'Cannabis Record Suspension',
	},
	{ href: '/faq', label: 'FAQ' },
	{ href: '/about', label: 'About Us' },
] as const

export default function Header() {
	return (
		<header className="sticky top-0 z-50 border-slate-200 border-b bg-white py-3.5">
			<nav
				aria-label="Primary"
				className="container mx-auto flex items-center justify-between px-6"
			>
				<Link
					className="flex min-h-11 items-center gap-3 rounded-md focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"
					href="/"
				>
					<MapleLeafIcon className="h-8 w-8 shrink-0" />
					<span className="font-bold text-primary text-xl">
						Pardons Are Us
					</span>
				</Link>

				<ul className="hidden items-center gap-6 font-medium text-slate-700 md:flex lg:gap-8">
					{desktopNavLinks.map((item) => (
						<li key={item.href}>
							<Link
								className="rounded-md py-2 transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"
								href={item.href}
							>
								{item.label}
							</Link>
						</li>
					))}
					<li>
						<Link
							className="inline-flex min-h-11 items-center rounded-md bg-primary px-5 py-2.5 font-semibold text-white transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"
							href="/contact"
						>
							Contact Us
						</Link>
					</li>
				</ul>

				<details className="relative md:hidden">
					<summary
						aria-label="Toggle navigation menu"
						className="flex min-h-11 min-w-11 cursor-pointer list-none items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-3.5 py-2 font-semibold text-slate-800 text-sm transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2 [&::-webkit-details-marker]:hidden"
					>
						<Menu aria-hidden="true" className="h-5 w-5 shrink-0" />
						<span>Menu</span>
					</summary>

					<div className="absolute right-0 mt-2 w-64 rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
						<ul className="flex flex-col gap-1">
							{mobileNavLinks.map((item) => (
								<li key={item.href}>
									<Link
										className="flex min-h-11 items-center rounded-lg px-3 py-2.5 font-medium text-slate-800 text-sm transition-colors hover:bg-slate-100 hover:text-primary focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"
										href={item.href}
									>
										{item.label}
									</Link>
								</li>
							))}
							<li className="mt-1 border-slate-100 border-t pt-2">
								<Link
									className="flex min-h-11 items-center justify-center rounded-lg bg-primary px-4 py-2.5 font-semibold text-sm text-white transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"
									href="/contact"
								>
									Contact Us
								</Link>
							</li>
						</ul>
					</div>
				</details>
			</nav>
		</header>
	)
}
