interface ContactEmailProps {
	name: string
	email: string
	subject: string
	message: string
}

const subjectLabels: Record<string, string> = {
	inquiry: 'General Inquiry',
	'100-consultation': '$100 Professional Orientation',
	'300-full-assistance': '$300 Full Assistance Package',
}

export function getSubjectLabel(subject: string): string {
	return subjectLabels[subject] ?? subject
}

function escapeHtml(value: string): string {
	return value
		.replaceAll('&', '&amp;')
		.replaceAll('<', '&lt;')
		.replaceAll('>', '&gt;')
		.replaceAll('"', '&quot;')
		.replaceAll("'", '&#39;')
}

export function renderContactEmail({
	name,
	email,
	subject,
	message,
}: ContactEmailProps): { html: string; text: string } {
	const subjectLabel = getSubjectLabel(subject)
	const safeName = escapeHtml(name)
	const safeEmail = escapeHtml(email)
	const safeSubject = escapeHtml(subjectLabel)
	const safeMessage = escapeHtml(message)

	const html = `<!DOCTYPE html>
<html lang="en-CA">
<head>
	<meta charset="UTF-8" />
	<title>New Contact Form Submission</title>
</head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #1e293b; line-height: 1.6; margin: 0; padding: 24px; background-color: #f8fafc;">
	<div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 24px;">
		<h1 style="margin: 0 0 16px; font-size: 20px; color: #0f172a;">New message from ${safeName}</h1>
		<p style="margin: 0 0 8px;"><strong>Email:</strong> ${safeEmail}</p>
		<p style="margin: 0 0 16px;"><strong>Subject:</strong> ${safeSubject}</p>
		<div style="border-top: 1px solid #e2e8f0; padding-top: 16px;">
			<p style="margin: 0 0 8px;"><strong>Message:</strong></p>
			<div style="white-space: pre-wrap; background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 12px;">${safeMessage}</div>
		</div>
	</div>
</body>
</html>`

	const text = [
		`New message from: ${name}`,
		`Email: ${email}`,
		`Subject: ${subjectLabel}`,
		'',
		'Message:',
		message,
	].join('\n')

	return { html, text }
}
