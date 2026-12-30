import { ImageResponse } from 'next/og'

export const alt =
	'Pardons Are Us — Canadian Record Suspension & Pardon Assistance'
export const size = {
	width: 1200,
	height: 630,
}
export const contentType = 'image/png'

export default function OpenGraphImage() {
	return new ImageResponse(
		<div
			style={{
				width: '100%',
				height: '100%',
				display: 'flex',
				flexDirection: 'column',
				justifyContent: 'space-between',
				backgroundColor: '#0f172a',
				color: '#ffffff',
				fontFamily: 'system-ui, -apple-system, sans-serif',
				position: 'relative',
			}}
		>
			<div
				style={{
					width: '100%',
					height: 12,
					backgroundColor: '#c53030',
					display: 'flex',
				}}
			/>

			<div
				style={{
					display: 'flex',
					flexDirection: 'column',
					justifyContent: 'space-between',
					flex: 1,
					padding: '56px 72px 64px',
				}}
			>
				<div
					style={{
						display: 'flex',
						alignItems: 'center',
						gap: 20,
					}}
				>
					<div
						style={{
							width: 72,
							height: 72,
							borderRadius: 16,
							backgroundColor: '#c53030',
							display: 'flex',
							alignItems: 'center',
							justifyContent: 'center',
						}}
					>
						<svg
							aria-hidden="true"
							fill="none"
							height="44"
							viewBox="0 0 24 24"
							width="44"
							xmlns="http://www.w3.org/2000/svg"
						>
							<path
								d="M12 1.5L9.9 6.2L7.1 5.3L8.3 10.6L4.6 8.5L5.3 10.7L2 12L6.2 14.9L5.5 17.1L10.8 16.5L11.2 22.5H12.8L13.2 16.5L18.5 17.1L17.8 14.9L22 12L18.7 10.7L19.4 8.5L15.7 10.6L16.9 5.3L14.1 6.2L12 1.5Z"
								fill="#ffffff"
							/>
						</svg>
					</div>
					<div
						style={{
							display: 'flex',
							flexDirection: 'column',
						}}
					>
						<span
							style={{
								fontSize: 34,
								fontWeight: 700,
								letterSpacing: '-0.02em',
								color: '#ffffff',
							}}
						>
							Pardons Are Us
						</span>
						<span
							style={{
								fontSize: 18,
								fontWeight: 500,
								color: '#94a3b8',
								marginTop: 2,
							}}
						>
							Honest Canadian Record Suspension Guidance
						</span>
					</div>
				</div>

				<div
					style={{
						display: 'flex',
						flexDirection: 'column',
						gap: 24,
						maxWidth: 980,
					}}
				>
					<div
						style={{
							fontSize: 60,
							fontWeight: 800,
							lineHeight: 1.1,
							letterSpacing: '-0.03em',
							color: '#ffffff',
							display: 'flex',
						}}
					>
						Canadian Record Suspension &amp; Pardon Assistance
					</div>
					<div
						style={{
							fontSize: 28,
							fontWeight: 500,
							lineHeight: 1.35,
							color: '#cbd5e1',
							display: 'flex',
						}}
					>
						DIY Under $300 · Flat-Fee Help $100 / $300 ·
						www.pardonsareus.ca
					</div>
				</div>

				<div
					style={{
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'space-between',
						borderTop: '1px solid #334155',
						paddingTop: 24,
					}}
				>
					<div
						style={{
							display: 'flex',
							gap: 16,
						}}
					>
						<div
							style={{
								backgroundColor: '#1e293b',
								border: '1px solid #334155',
								borderRadius: 999,
								padding: '10px 20px',
								fontSize: 20,
								fontWeight: 600,
								color: '#f8fafc',
								display: 'flex',
							}}
						>
							2026 PBC Service Portal
						</div>
						<div
							style={{
								backgroundColor: '#1e293b',
								border: '1px solid #334155',
								borderRadius: 999,
								padding: '10px 20px',
								fontSize: 20,
								fontWeight: 600,
								color: '#f8fafc',
								display: 'flex',
							}}
						>
							$50 PBC Fee
						</div>
					</div>
					<div
						style={{
							fontSize: 22,
							fontWeight: 700,
							color: '#f87171',
							display: 'flex',
						}}
					>
						pardonsareus.ca
					</div>
				</div>
			</div>
		</div>,
		{
			...size,
		},
	)
}
