'use server'
import { SESClient, SendEmailCommand } from '@aws-sdk/client-ses'
import { render } from '@react-email/render'
import type z from 'zod'
import { EmailTemplate } from '@/components/email-templates/contact-email'
import { formSchema } from '../zod/schemas'

const sesClient = new SESClient({
	region: process.env.AWS_REGION || 'us-east-1',
	credentials: {
		accessKeyId: process.env.AWS_ACCESS_KEY_ID || '',
		secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || '',
	},
})

export async function sendEmail(values: z.infer<typeof formSchema>) {
	const validatedFields = formSchema.safeParse({
		name: values.name,
		email: values.email,
		subject: values.subject,
		message: values.message,
		hpot: values.hpot,
	})

	if (!validatedFields.success) {
		throw new Error(`Error sending email: invalid form`)
	}

	const { name, email, subject, message, hpot } = validatedFields.data

	// A filled honeypot means a bot: report success but send nothing
	if (hpot) return

	const html = await render(
		EmailTemplate({
			name,
			email,
			subject,
			message,
		}),
	)

	const command = new SendEmailCommand({
		Destination: {
			ToAddresses: ['pardons@notifications.pardonsareus.ca'],
		},
		Message: {
			Body: {
				Html: {
					Charset: 'UTF-8',
					Data: html,
				},
			},
			Subject: {
				Charset: 'UTF-8',
				Data: 'Contact Form Filled Out',
			},
		},
		Source: 'Contact Form <pardons@notifications.pardonsareus.ca>',
		ReplyToAddresses: [email],
	})

	try {
		const data = await sesClient.send(command)
		console.log('SES Result: ', data.MessageId)
	} catch (error) {
		// Keep the details in the server logs, not in the browser
		console.error('SES Error: ', error)
		throw new Error('Error sending email')
	}
}
