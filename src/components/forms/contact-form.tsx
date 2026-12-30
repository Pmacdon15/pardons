'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useTransition } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { sendEmail } from '@/actions/email'
import { Button } from '@/components/ui/button'
import {
	Field,
	FieldDescription,
	FieldError,
	FieldGroup,
	FieldLabel,
} from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { NativeSelect } from '@/components/ui/native-select'
import { Textarea } from '@/components/ui/textarea'
import { type FormValues, formSchema, type SubjectType } from '@/zod/schemas'

export function ContactForm({
	initialSubject = 'inquiry',
}: {
	initialSubject?: SubjectType
}) {
	const [isPending, startTransition] = useTransition()

	const form = useForm<FormValues>({
		resolver: zodResolver(formSchema),
		defaultValues: {
			name: '',
			email: '',
			subject: initialSubject,
			message: '',
			hpot: '',
		},
	})

	const { errors } = form.formState

	function onSubmit(data: FormValues) {
		startTransition(async () => {
			try {
				await sendEmail(data)
				toast.success(
					'Message sent! We will reply within 2–3 business days.',
				)
				form.reset({
					name: '',
					email: '',
					subject: initialSubject,
					message: '',
					hpot: '',
				})
			} catch {
				toast.error(
					'Failed to send message. Please try again or email us directly.',
				)
			}
		})
	}

	function handleReset() {
		form.reset({
			name: '',
			email: '',
			subject: initialSubject,
			message: '',
			hpot: '',
		})
	}

	const baseInputStyles =
		'w-full rounded-lg border border-slate-200 bg-slate-50 p-3 text-slate-900 transition-[border-color,box-shadow] focus:border-primary focus:ring-2 focus:ring-primary/20 focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2'

	return (
		<form
			className="max-w-4xl space-y-6"
			noValidate
			onSubmit={form.handleSubmit(onSubmit)}
		>
			<div>
				<h2 className="font-semibold text-2xl text-slate-900">
					Reach Out
				</h2>
				<p className="mt-1 text-slate-600">
					Send us a message so we can get you started
				</p>
			</div>

			{/* Name */}
			<Field className="space-y-2" data-invalid={Boolean(errors.name)}>
				<FieldLabel
					className="block font-bold text-slate-700 text-sm uppercase tracking-wider"
					htmlFor="contact-name"
				>
					Full Name
				</FieldLabel>

				<Input
					{...form.register('name')}
					aria-describedby={
						errors.name ? 'contact-name-error' : undefined
					}
					aria-invalid={Boolean(errors.name)}
					autoComplete="name"
					className={baseInputStyles}
					id="contact-name"
					placeholder="John Doe"
					type="text"
				/>

				{errors.name && (
					<FieldError
						errors={[errors.name]}
						id="contact-name-error"
					/>
				)}
			</Field>

			{/* Email */}
			<Field className="space-y-2" data-invalid={Boolean(errors.email)}>
				<FieldLabel
					className="block font-bold text-slate-700 text-sm uppercase tracking-wider"
					htmlFor="contact-email"
				>
					Email Address
				</FieldLabel>

				<Input
					{...form.register('email')}
					aria-describedby={
						errors.email ? 'contact-email-error' : undefined
					}
					aria-invalid={Boolean(errors.email)}
					autoComplete="email"
					className={baseInputStyles}
					id="contact-email"
					inputMode="email"
					placeholder="you@example.com"
					type="email"
				/>

				{errors.email && (
					<FieldError
						errors={[errors.email]}
						id="contact-email-error"
					/>
				)}
			</Field>

			{/* Subject */}
			<FieldGroup className="space-y-2">
				<Field data-invalid={Boolean(errors.subject)}>
					<FieldLabel
						className="block font-bold text-slate-700 text-sm uppercase tracking-wider"
						htmlFor="form-contact-subject"
					>
						Subject
					</FieldLabel>

					<NativeSelect
						{...form.register('subject')}
						aria-describedby={
							errors.subject ? 'contact-subject-error' : undefined
						}
						aria-invalid={Boolean(errors.subject)}
						className="h-auto w-full appearance-none rounded-lg border border-slate-200 bg-slate-50 px-3 py-3 pr-10 text-slate-900 text-sm transition-[border-color,box-shadow] focus:border-primary focus:ring-2 focus:ring-primary/20 focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"
						id="form-contact-subject"
					>
						<option value="inquiry">General Inquiry</option>
						<option value="100-consultation">
							$100 Consultation
						</option>
						<option value="300-full-assistance">
							$300 Full Assistance
						</option>
					</NativeSelect>

					{errors.subject && (
						<FieldError
							errors={[errors.subject]}
							id="contact-subject-error"
						/>
					)}
				</Field>
			</FieldGroup>

			{/* Message */}
			<Field className="space-y-2" data-invalid={Boolean(errors.message)}>
				<FieldLabel
					className="block font-bold text-slate-700 text-sm uppercase tracking-wider"
					htmlFor="contact-message"
				>
					Your Message
				</FieldLabel>

				<Textarea
					{...form.register('message')}
					aria-describedby={
						errors.message
							? 'contact-message-description contact-message-error'
							: 'contact-message-description'
					}
					aria-invalid={Boolean(errors.message)}
					className={baseInputStyles}
					id="contact-message"
					maxLength={500}
					placeholder="Describe what you need help with..."
					rows={5}
				/>

				<FieldDescription
					className="text-slate-600 text-sm"
					id="contact-message-description"
				>
					Include as much detail as possible (up to 500 characters).
				</FieldDescription>

				{errors.message && (
					<FieldError
						errors={[errors.message]}
						id="contact-message-error"
					/>
				)}
			</Field>

			{/* Honeypot: hidden from people and screen readers, left empty */}
			<div aria-hidden="true" className="sr-only">
				<input
					{...form.register('hpot')}
					autoComplete="off"
					tabIndex={-1}
					type="text"
				/>
			</div>

			<div className="flex gap-4">
				<Button
					className="min-h-11 flex-1"
					onClick={handleReset}
					type="button"
					variant="outline"
				>
					Reset
				</Button>

				<Button
					className="min-h-11 flex-1"
					disabled={isPending}
					type="submit"
				>
					{isPending ? 'Sending…' : 'Submit'}
				</Button>
			</div>
		</form>
	)
}
