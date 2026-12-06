import { ImageResponse } from "next/og";

export const alt = "Shivdutt Bhadakwad — Full Stack Development & DevOps";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
	return new ImageResponse(
		(
			<div
				style={{
					width: "100%",
					height: "100%",
					display: "flex",
					flexDirection: "column",
					justifyContent: "space-between",
					background: "#0f0f0e",
					color: "#fafaf9",
					padding: "80px",
				}}
			>
				<div
					style={{
						display: "flex",
						alignItems: "center",
						gap: "16px",
						fontSize: "30px",
						color: "#a8a29e",
					}}
				>
					<div
						style={{
							width: "14px",
							height: "14px",
							borderRadius: "9999px",
							background: "#f97316",
							display: "flex",
						}}
					/>
					shivdutt.dev
				</div>
				<div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
					<div
						style={{
							fontSize: "92px",
							fontWeight: 600,
							letterSpacing: "-0.04em",
							lineHeight: 1.05,
							display: "flex",
						}}
					>
						Shivdutt Bhadakwad
					</div>
					<div
						style={{
							fontSize: "38px",
							color: "#a8a29e",
							display: "flex",
						}}
					>
						Full Stack Development & DevOps
					</div>
				</div>
			</div>
		),
		size,
	);
}
