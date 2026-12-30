import z from 'zod'

export const validSubjects = [
	'inquiry',
	'100-consultation',
	'300-full-assistance',
] as const

export type SubjectType = (typeof validSubjects)[number]

export const formSchema = z.object({
	name: z
		.string()
		.trim()
		.min(2, 'Name must be at least 2 characters.')
		.max(50, 'Name must be at most 50 characters.'),

	email: z.string().trim().pipe(z.email('Enter a valid email address.')),

	subject: z.enum(validSubjects, {
		message: 'Please select a subject.',
	}),

	message: z
		.string()
		.trim()
		.min(5, 'Message must be at least 5 characters.')
		.max(500, 'Message must be at most 500 characters.'),

	// Hidden honeypot field: people never see it, so it stays empty. Bots that
	// fill every input are dropped quietly on the server.
	hpot: z.string().max(200).optional(),
})

export type FormValues = z.infer<typeof formSchema>
