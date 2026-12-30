export function JsonLd({
	data,
}: {
	data: Record<string, unknown> | Array<Record<string, unknown>>
}) {
	const json = JSON.stringify(data).replace(/</g, '\\u003c')

	return (
		<script
			// biome-ignore lint/security/noDangerouslySetInnerHtml: Safe serialized JSON-LD structured data with '<' escaped
			dangerouslySetInnerHTML={{ __html: json }}
			type="application/ld+json"
		/>
	)
}
