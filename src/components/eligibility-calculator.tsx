'use client'

import Link from 'next/link'
import { useId, useState } from 'react'
import { PBC_ELIGIBILITY_URL, PBC_PORTAL_URL } from '@/lib/seo'

type RecordType =
	| 'convictions'
	| 'cannabis-only'
	| 'discharge-only'
	| 'non-conviction'

type OffenceEra = 'post-2012' | '2010-2012' | 'pre-2010'

type ConvictionType = 'summary' | 'indictable' | 'indictable-serious'

const MONTH_NAMES = [
	'January',
	'February',
	'March',
	'April',
	'May',
	'June',
	'July',
	'August',
	'September',
	'October',
	'November',
	'December',
] as const

function getRequiredWaitYears(
	era: OffenceEra,
	convictionType: ConvictionType,
): number {
	if (era === 'pre-2010') {
		return convictionType === 'summary' ? 3 : 5
	}
	if (era === '2010-2012') {
		if (convictionType === 'summary') return 3
		if (convictionType === 'indictable-serious') return 10
		return 5
	}
	return convictionType === 'summary' ? 5 : 10
}

function calculateEligibilityDate(
	sentenceDate: string,
	waitYears: number,
): {
	eligibleLabel: string
	isEligibleNow: boolean
	remainingLabel: string
} | null {
	const match = /^(\d{4})-(\d{2})$/.exec(sentenceDate)
	if (!match) return null

	const year = Number(match[1])
	const monthIndex = Number(match[2]) - 1
	if (
		Number.isNaN(year) ||
		Number.isNaN(monthIndex) ||
		monthIndex < 0 ||
		monthIndex > 11
	) {
		return null
	}

	const eligibleYear = year + waitYears
	const eligibleLabel = `${MONTH_NAMES[monthIndex]} ${eligibleYear}`

	const now = new Date()
	const currentTotalMonths = now.getFullYear() * 12 + now.getMonth()
	const eligibleTotalMonths = eligibleYear * 12 + monthIndex
	const diffMonths = eligibleTotalMonths - currentTotalMonths

	if (diffMonths <= 0) {
		return {
			eligibleLabel,
			isEligibleNow: true,
			remainingLabel: 'Waiting period appears complete',
		}
	}

	const remYears = Math.floor(diffMonths / 12)
	const remMonths = diffMonths % 12
	const parts: string[] = []
	if (remYears > 0) {
		parts.push(`${remYears} ${remYears === 1 ? 'year' : 'years'}`)
	}
	if (remMonths > 0) {
		parts.push(`${remMonths} ${remMonths === 1 ? 'month' : 'months'}`)
	}

	return {
		eligibleLabel,
		isEligibleNow: false,
		remainingLabel: `Approximately ${parts.join(' and ')} remaining`,
	}
}

export function EligibilityCalculator() {
	const idPrefix = useId()
	const [recordType, setRecordType] = useState<RecordType>('convictions')
	const [hasSchedule1, setHasSchedule1] = useState(false)
	const [hasFourIndictable, setHasFourIndictable] = useState(false)
	const [offenceEra, setOffenceEra] = useState<OffenceEra>('post-2012')
	const [convictionType, setConvictionType] =
		useState<ConvictionType>('summary')
	const [sentenceDate, setSentenceDate] = useState('')
	const [hasUnfinishedSentence, setHasUnfinishedSentence] = useState(false)

	const isIneligible =
		recordType === 'convictions' && (hasSchedule1 || hasFourIndictable)

	const waitYears =
		recordType === 'convictions' && !isIneligible
			? getRequiredWaitYears(offenceEra, convictionType)
			: 0

	const dateEstimate =
		recordType === 'convictions' &&
		!isIneligible &&
		!hasUnfinishedSentence &&
		sentenceDate
			? calculateEligibilityDate(sentenceDate, waitYears)
			: null

	function handleEraChange(nextEra: OffenceEra) {
		setOffenceEra(nextEra)
		if (
			nextEra !== '2010-2012' &&
			convictionType === 'indictable-serious'
		) {
			setConvictionType('indictable')
		}
	}

	function handleReset() {
		setRecordType('convictions')
		setHasSchedule1(false)
		setHasFourIndictable(false)
		setOffenceEra('post-2012')
		setConvictionType('summary')
		setSentenceDate('')
		setHasUnfinishedSentence(false)
	}

	return (
		<div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
			<div className="mb-6 flex flex-wrap items-start justify-between gap-4 border-slate-200 border-b pb-5">
				<div>
					<h2
						className="font-bold text-2xl text-slate-900"
						id={`${idPrefix}-heading`}
					>
						Record Suspension Eligibility &amp; Wait-Time Calculator
					</h2>
					<p className="mt-1 text-slate-600 text-sm">
						Answer up to 5 quick questions to estimate your waiting
						period, official PBC fee, and best next step under 2026
						Canadian rules.
					</p>
				</div>
				<button
					className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 font-medium text-slate-700 text-sm transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"
					onClick={handleReset}
					type="button"
				>
					Reset answers
				</button>
			</div>

			<div className="grid gap-8 lg:grid-cols-12">
				<div className="space-y-7 lg:col-span-7">
					{/* Question 1: Record Type */}
					<fieldset className="space-y-3">
						<legend className="font-bold text-base text-slate-900">
							1. What type of police or court record do you have?
						</legend>
						<div className="space-y-2.5">
							{[
								{
									value: 'convictions' as const,
									title: 'Adult criminal conviction(s)',
									detail: 'Standard Criminal Code, CDSA, or other federal convictions (including hybrid or mixed records).',
								},
								{
									value: 'cannabis-only' as const,
									title: 'Only simple possession of cannabis conviction(s)',
									detail: 'No other criminal convictions on your record (eligible for the free Bill C-93 stream).',
								},
								{
									value: 'discharge-only' as const,
									title: 'Only absolute or conditional discharge(s)',
									detail: 'You received a discharge with no criminal convictions.',
								},
								{
									value: 'non-conviction' as const,
									title: 'Charges withdrawn, dismissed, stayed, or peace bond only',
									detail: 'No convictions or discharges — only non-conviction police records.',
								},
							].map((option) => {
								const inputId = `${idPrefix}-record-${option.value}`
								const selected = recordType === option.value
								return (
									<label
										className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition-colors ${
											selected
												? 'border-primary bg-red-50/50'
												: 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
										}`}
										htmlFor={inputId}
										key={option.value}
									>
										<input
											checked={selected}
											className="mt-1 h-4 w-4 shrink-0 accent-primary"
											id={inputId}
											name={`${idPrefix}-record-type`}
											onChange={() =>
												setRecordType(option.value)
											}
											type="radio"
											value={option.value}
										/>
										<span>
											<span className="block font-semibold text-slate-900 text-sm">
												{option.title}
											</span>
											<span className="mt-0.5 block text-slate-600 text-xs leading-relaxed">
												{option.detail}
											</span>
										</span>
									</label>
								)
							})}
						</div>
					</fieldset>

					{/* Question 2: Ineligibility Check */}
					{recordType === 'convictions' && (
						<fieldset className="space-y-3 border-slate-200 border-t pt-6">
							<legend className="font-bold text-base text-slate-900">
								2. Do either of these statutory bars apply to
								you?
							</legend>
							<p className="text-slate-600 text-xs leading-relaxed">
								Leave both unchecked if neither applies to your
								record.
							</p>
							<div className="space-y-2.5">
								<label
									className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition-colors ${
										hasSchedule1
											? 'border-red-300 bg-red-50'
											: 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
									}`}
									htmlFor={`${idPrefix}-schedule1`}
								>
									<input
										checked={hasSchedule1}
										className="mt-1 h-4 w-4 shrink-0 accent-primary"
										id={`${idPrefix}-schedule1`}
										onChange={(event) =>
											setHasSchedule1(
												event.target.checked,
											)
										}
										type="checkbox"
									/>
									<span>
										<span className="block font-semibold text-slate-900 text-sm">
											Schedule 1 sexual offence involving
											a minor
										</span>
										<span className="mt-0.5 block text-slate-600 text-xs leading-relaxed">
											Listed under Schedule 1 of the{' '}
											<em>Criminal Records Act</em>{' '}
											(narrow exception may apply under s.
											4(3)).
										</span>
									</span>
								</label>

								<label
									className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition-colors ${
										hasFourIndictable
											? 'border-red-300 bg-red-50'
											: 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
									}`}
									htmlFor={`${idPrefix}-four-indictable`}
								>
									<input
										checked={hasFourIndictable}
										className="mt-1 h-4 w-4 shrink-0 accent-primary"
										id={`${idPrefix}-four-indictable`}
										onChange={(event) =>
											setHasFourIndictable(
												event.target.checked,
											)
										}
										type="checkbox"
									/>
									<span>
										<span className="block font-semibold text-slate-900 text-sm">
											More than 3 (4 or more) indictable
											offences, each with a prison
											sentence of 2 years or more
										</span>
										<span className="mt-0.5 block text-slate-600 text-xs leading-relaxed">
											Four or more separate indictable
											convictions where each individual
											sentence was 2+ years in custody.
										</span>
									</span>
								</label>
							</div>
						</fieldset>
					)}

					{/* Question 3: First Offence Era */}
					{recordType === 'convictions' && !isIneligible && (
						<fieldset className="space-y-3 border-slate-200 border-t pt-6">
							<legend className="font-bold text-base text-slate-900">
								3. When was your FIRST criminal offence
								committed?
							</legend>
							<p className="text-slate-600 text-xs leading-relaxed">
								Following the March 19, 2020 Federal Court
								decision, the Parole Board of Canada applies the
								eligibility era in force when your first offence
								occurred.
							</p>
							<div className="space-y-2.5">
								{[
									{
										value: 'post-2012' as const,
										title: 'On or after March 13, 2012',
										detail: '5 years summary · 10 years indictable',
									},
									{
										value: '2010-2012' as const,
										title: 'June 29, 2010 to March 12, 2012',
										detail: '3 years summary · 5 years most indictable · 10 years serious personal injury (2+ yr prison) or indictable Schedule 1',
									},
									{
										value: 'pre-2010' as const,
										title: 'Before June 29, 2010',
										detail: '3 years summary · 5 years indictable',
									},
								].map((option) => {
									const inputId = `${idPrefix}-era-${option.value}`
									const selected = offenceEra === option.value
									return (
										<label
											className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition-colors ${
												selected
													? 'border-primary bg-red-50/50'
													: 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
											}`}
											htmlFor={inputId}
											key={option.value}
										>
											<input
												checked={selected}
												className="mt-1 h-4 w-4 shrink-0 accent-primary"
												id={inputId}
												name={`${idPrefix}-era`}
												onChange={() =>
													handleEraChange(
														option.value,
													)
												}
												type="radio"
												value={option.value}
											/>
											<span>
												<span className="block font-semibold text-slate-900 text-sm">
													{option.title}
												</span>
												<span className="mt-0.5 block text-slate-600 text-xs leading-relaxed">
													{option.detail}
												</span>
											</span>
										</label>
									)
								})}
							</div>
						</fieldset>
					)}

					{/* Question 4: Most Serious Conviction Type */}
					{recordType === 'convictions' && !isIneligible && (
						<fieldset className="space-y-3 border-slate-200 border-t pt-6">
							<legend className="font-bold text-base text-slate-900">
								4. What was your most serious conviction type?
							</legend>
							<div>
								<label
									className="mb-1.5 block font-medium text-slate-700 text-sm"
									htmlFor={`${idPrefix}-conviction-type`}
								>
									Select conviction category
								</label>
								<select
									className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-slate-900 text-sm focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"
									id={`${idPrefix}-conviction-type`}
									onChange={(event) =>
										setConvictionType(
											event.target
												.value as ConvictionType,
										)
									}
									value={convictionType}
								>
									<option value="summary">
										Summary offence
									</option>
									<option value="indictable">
										Indictable offence (or hybrid where
										Crown proceeded by indictment / unknown)
									</option>
									{offenceEra === '2010-2012' && (
										<option value="indictable-serious">
											Serious personal injury offence with
											2+ year prison sentence (or
											indictable Schedule 1)
										</option>
									)}
								</select>
								<p className="mt-1.5 text-slate-600 text-xs leading-relaxed">
									Not sure if a hybrid offence was summary or
									indictable? Select indictable for a
									conservative estimate until your court
									documents confirm the Crown&apos;s election.
								</p>
							</div>
						</fieldset>
					)}

					{/* Question 5: Sentence Completion Date */}
					{recordType === 'convictions' && !isIneligible && (
						<fieldset className="space-y-3 border-slate-200 border-t pt-6">
							<legend className="font-bold text-base text-slate-900">
								5. When did you finish ALL parts of your
								sentence?
							</legend>
							<p className="text-slate-600 text-xs leading-relaxed">
								Include jail, parole, conditional sentence,
								probation, and full payment of all fines, costs,
								restitution, and compensation orders. Driving
								and weapons prohibitions do not delay the clock.
							</p>

							<label
								className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition-colors ${
									hasUnfinishedSentence
										? 'border-amber-300 bg-amber-50'
										: 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
								}`}
								htmlFor={`${idPrefix}-unfinished`}
							>
								<input
									checked={hasUnfinishedSentence}
									className="mt-1 h-4 w-4 shrink-0 accent-primary"
									id={`${idPrefix}-unfinished`}
									onChange={(event) =>
										setHasUnfinishedSentence(
											event.target.checked,
										)
									}
									type="checkbox"
								/>
								<span className="font-medium text-slate-900 text-sm">
									I still have unpaid fines, restitution, or
									an active sentence
								</span>
							</label>

							<div>
								<label
									className="mb-1.5 block font-medium text-slate-700 text-sm"
									htmlFor={`${idPrefix}-sentence-date`}
								>
									Month and year sentence finished (optional)
								</label>
								<input
									className="w-full max-w-xs rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-slate-900 text-sm focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-500"
									disabled={hasUnfinishedSentence}
									id={`${idPrefix}-sentence-date`}
									onChange={(event) =>
										setSentenceDate(event.target.value)
									}
									type="month"
									value={sentenceDate}
								/>
							</div>
						</fieldset>
					)}
				</div>

				{/* Live Result Panel */}
				<div className="lg:col-span-5">
					<div
						aria-atomic="true"
						aria-live="polite"
						className="sticky top-24 rounded-2xl border border-slate-200 bg-slate-50 p-6"
					>
						{recordType === 'cannabis-only' && (
							<div className="space-y-4">
								<span className="inline-block rounded-full bg-emerald-100 px-3 py-1 font-bold text-emerald-900 text-xs uppercase tracking-wider">
									Free Bill C-93 Stream
								</span>
								<h3 className="font-extrabold text-2xl text-slate-900">
									0-Year Wait · $0 PBC Fee
								</h3>
								<p className="text-slate-700 text-sm leading-relaxed">
									Simple possession of cannabis convictions
									qualify for a free, expedited Cannabis
									Record Suspension with no waiting period —
									as long as any non-fine sentence (such as
									probation or jail) is complete. Unpaid
									cannabis possession fines and victim
									surcharges do <strong>not</strong> block
									you.
								</p>
								<div className="flex flex-col gap-2.5 pt-2">
									<Link
										className="inline-flex items-center justify-center rounded-lg bg-primary px-4 py-2.5 font-semibold text-sm text-white transition-colors hover:bg-primary-hover"
										href="/cannabis-record-suspension"
									>
										Read the Free Cannabis Guide
									</Link>
									<Link
										className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 font-semibold text-slate-900 text-sm transition-colors hover:bg-slate-100"
										href="/pbc-service-portal"
									>
										Apply via the PBC Service Portal
									</Link>
								</div>
							</div>
						)}

						{recordType === 'discharge-only' && (
							<div className="space-y-4">
								<span className="inline-block rounded-full bg-emerald-100 px-3 py-1 font-bold text-emerald-900 text-xs uppercase tracking-wider">
									No Record Suspension Needed
								</span>
								<h3 className="font-extrabold text-2xl text-slate-900">
									Automatic RCMP Purge
								</h3>
								<p className="text-slate-700 text-sm leading-relaxed">
									You do <strong>not</strong> need to apply to
									the Parole Board of Canada for an absolute
									or conditional discharge. If received on or
									after <strong>July 24, 1992</strong>, the
									RCMP automatically removes an absolute
									discharge after <strong>1 year</strong> and
									a conditional discharge after{' '}
									<strong>3 years</strong>.
								</p>
								<p className="text-slate-700 text-sm leading-relaxed">
									If your discharge was before July 24, 1992,
									you can send a free Purge Request directly
									to the RCMP.
								</p>
								<div className="flex flex-col gap-2.5 pt-2">
									<Link
										className="inline-flex items-center justify-center rounded-lg bg-primary px-4 py-2.5 font-semibold text-sm text-white transition-colors hover:bg-primary-hover"
										href="/diy-guide"
									>
										Explore the DIY Guide
									</Link>
									<Link
										className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 font-semibold text-slate-900 text-sm transition-colors hover:bg-slate-100"
										href="/contact?subject=100-consultation"
									>
										Ask a Question ($100 Orientation)
									</Link>
								</div>
							</div>
						)}

						{recordType === 'non-conviction' && (
							<div className="space-y-4">
								<span className="inline-block rounded-full bg-emerald-100 px-3 py-1 font-bold text-emerald-900 text-xs uppercase tracking-wider">
									No Record Suspension Needed
								</span>
								<h3 className="font-extrabold text-2xl text-slate-900">
									Request Local Police Destruction
								</h3>
								<p className="text-slate-700 text-sm leading-relaxed">
									Because withdrawn, dismissed, stayed
									charges, and peace bonds are{' '}
									<strong>not criminal convictions</strong>,
									you do not apply to the Parole Board of
									Canada. Instead, submit a{' '}
									<strong>
										fingerprint and photograph destruction
										request
									</strong>{' '}
									directly to the police service that laid the
									charge (typically 1 year after a stay, or
									after a peace bond expires).
								</p>
								<div className="flex flex-col gap-2.5 pt-2">
									<Link
										className="inline-flex items-center justify-center rounded-lg bg-primary px-4 py-2.5 font-semibold text-sm text-white transition-colors hover:bg-primary-hover"
										href="/diy-guide"
									>
										Read the DIY Record Guide
									</Link>
									<Link
										className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 font-semibold text-slate-900 text-sm transition-colors hover:bg-slate-100"
										href="/contact?subject=100-consultation"
									>
										Book $100 Orientation
									</Link>
								</div>
							</div>
						)}

						{isIneligible && (
							<div className="space-y-4">
								<span className="inline-block rounded-full bg-red-100 px-3 py-1 font-bold text-red-900 text-xs uppercase tracking-wider">
									Likely Ineligible (CRA s. 4(2))
								</span>
								<h3 className="font-extrabold text-2xl text-slate-900">
									Statutory Bar May Apply
								</h3>
								{hasSchedule1 && (
									<div className="rounded-xl border border-red-200 bg-white p-3.5 text-slate-700 text-sm leading-relaxed">
										<p className="font-semibold text-slate-900">
											Schedule 1 Offence Note (CRA s.
											4(3))
										</p>
										<p className="mt-1">
											Schedule 1 sexual offences involving
											a minor are generally ineligible.
											However, a narrow exception exists
											via the{' '}
											<strong>
												Schedule 1 Exception Form
											</strong>{' '}
											if you satisfy the PBC that you: (1)
											were not in a position of trust or
											authority toward the victim, (2) did
											not use, threaten, or attempt
											violence, intimidation, or coercion,
											and (3) were{' '}
											<strong>
												less than 5 years older
											</strong>{' '}
											than the victim.
										</p>
									</div>
								)}
								{hasFourIndictable && (
									<div className="rounded-xl border border-red-200 bg-white p-3.5 text-slate-700 text-sm leading-relaxed">
										<p className="font-semibold text-slate-900">
											4+ Indictable Convictions (2+ Years
											Each)
										</p>
										<p className="mt-1">
											Under section 4(2)(b) of the{' '}
											<em>Criminal Records Act</em>,
											anyone convicted of more than 3
											indictable offences, each carrying a
											prison sentence of 2 years or more,
											is ineligible for a record
											suspension.
										</p>
									</div>
								)}
								<p className="text-slate-700 text-xs leading-relaxed">
									<strong>Pre-March 13, 2012 nuance:</strong>{' '}
									If your very first criminal offence was
									committed before March 13, 2012, the March
									19, 2020 Federal Court decision may affect
									whether these 2012 bars apply to you. Verify
									directly with the Parole Board of Canada
									before paying any third-party fees.
								</p>
								<div className="flex flex-col gap-2.5 pt-1">
									<a
										className="inline-flex items-center justify-center rounded-lg bg-primary px-4 py-2.5 font-semibold text-sm text-white transition-colors hover:bg-primary-hover"
										href={PBC_ELIGIBILITY_URL}
										rel="noopener noreferrer"
										target="_blank"
									>
										Check Official PBC Eligibility Rules
									</a>
									<Link
										className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 font-semibold text-slate-900 text-sm transition-colors hover:bg-slate-100"
										href="/contact?subject=100-consultation"
									>
										Review Your Record ($100 Orientation)
									</Link>
								</div>
							</div>
						)}

						{recordType === 'convictions' && !isIneligible && (
							<div className="space-y-4">
								<span
									className={`inline-block rounded-full px-3 py-1 font-bold text-xs uppercase tracking-wider ${
										hasUnfinishedSentence
											? 'bg-amber-100 text-amber-900'
											: dateEstimate?.isEligibleNow
												? 'bg-emerald-100 text-emerald-900'
												: 'bg-slate-200 text-slate-900'
									}`}
								>
									{hasUnfinishedSentence
										? 'Sentence Not Yet Complete'
										: dateEstimate?.isEligibleNow
											? 'Appears Eligible Now'
											: 'Estimated Waiting Period'}
								</span>

								<div>
									<p className="font-extrabold text-3xl text-primary">
										{waitYears} Years
									</p>
									<p className="mt-0.5 font-medium text-slate-700 text-sm">
										Required waiting period · $50 CAD
										official PBC fee
									</p>
								</div>

								{hasUnfinishedSentence ? (
									<div className="rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-amber-950 text-sm leading-relaxed">
										<p className="font-semibold">
											Your {waitYears}-year clock has not
											started yet.
										</p>
										<p className="mt-1">
											You must finish prison, parole,
											probation, and pay all fines,
											restitution, and compensation orders
											in full first. (Exception: unpaid
											victim surcharges imposed between
											Oct 24, 2013 and Dec 13, 2018, and
											fines for simple cannabis
											possession, do not block
											eligibility.)
										</p>
									</div>
								) : dateEstimate ? (
									<div
										className={`rounded-xl border p-3.5 text-sm leading-relaxed ${
											dateEstimate.isEligibleNow
												? 'border-emerald-200 bg-emerald-50 text-emerald-950'
												: 'border-slate-200 bg-white text-slate-800'
										}`}
									>
										<p className="font-semibold">
											Estimated eligibility:{' '}
											{dateEstimate.eligibleLabel}
										</p>
										<p className="mt-1">
											{dateEstimate.isEligibleNow
												? 'Based on the date you entered, your waiting period appears complete and you can begin gathering your documents now.'
												: `${dateEstimate.remainingLabel}. Wait until your full ${waitYears}-year period has passed before submitting to PBC.`}
										</p>
									</div>
								) : (
									<div className="rounded-xl border border-slate-200 bg-white p-3.5 text-slate-700 text-sm leading-relaxed">
										Enter your sentence completion month and
										year in Step 5 to estimate the exact
										date you can apply.
									</div>
								)}

								<div className="flex flex-col gap-2.5 pt-1">
									<Link
										className="inline-flex items-center justify-center rounded-lg bg-primary px-4 py-2.5 font-semibold text-sm text-white transition-colors hover:bg-primary-hover"
										href="/diy-guide"
									>
										Start Your DIY Application
									</Link>
									<Link
										className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 font-semibold text-slate-900 text-sm transition-colors hover:bg-slate-100"
										href="/pbc-service-portal"
									>
										File Online via PBC Service Portal
									</Link>
									<Link
										className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 font-semibold text-slate-900 text-sm transition-colors hover:bg-slate-100"
										href="/contact?subject=100-consultation"
									>
										Get $100 Document Review
									</Link>
								</div>
							</div>
						)}

						<p className="mt-5 border-slate-200 border-t pt-4 text-slate-600 text-xs leading-relaxed">
							<strong>Informational estimator only:</strong> Final
							record suspension eligibility and exact waiting
							periods are determined solely by the{' '}
							<a
								className="font-medium text-primary underline underline-offset-2 hover:text-primary-hover"
								href={PBC_PORTAL_URL}
								rel="noopener noreferrer"
								target="_blank"
							>
								Parole Board of Canada
							</a>{' '}
							based on your certified RCMP record and official
							court documents.
						</p>
					</div>
				</div>
			</div>
		</div>
	)
}
