import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Shivdutt Bhadakwad — Full Stack Development & DevOps";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const runtime = "nodejs";

export default async function OpengraphImage() {
	const bg = await readFile(join(process.cwd(), "app", "opengraph.png"));
	const bgSrc = `data:image/png;base64,${bg.toString("base64")}`;

	return new ImageResponse(
		(
			<div
				style={{
					width: "100%",
					height: "100%",
					display: "flex",
					flexDirection: "column",
					justifyContent: "space-between",
					position: "relative",
					background: "#0b0b0b",
					padding: "76px 80px",
					color: "#fafaf9",
				}}
			>
				<img
					src={bgSrc}
					width={1200}
					height={675}
					style={{
						position: "absolute",
						top: 0,
						left: 0,
						width: "100%",
						height: "100%",
						objectFit: "cover",
					}}
				/>
				<div
					style={{
						position: "absolute",
						top: 0,
						left: 0,
						width: "100%",
						height: "100%",
						display: "flex",
						backgroundImage:
							"linear-gradient(180deg, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.2) 42%, rgba(0,0,0,0.82) 100%)",
					}}
				/>

				<div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
					<div
						style={{
							display: "flex",
							width: "12px",
							height: "12px",
							borderRadius: "9999px",
							background: "#f97316",
						}}
					/>
					<div
						style={{
							display: "flex",
							fontSize: "28px",
							color: "#c8c5c2",
							letterSpacing: "-0.01em",
						}}
					>
						shivdutt.dev
					</div>
				</div>

				<div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
					<div
						style={{
							display: "flex",
							fontSize: "84px",
							fontWeight: 600,
							letterSpacing: "-0.04em",
							lineHeight: 1,
						}}
					>
						Shivdutt Bhadakwad
					</div>
					<div
						style={{
							display: "flex",
							fontSize: "32px",
							color: "#8f8b88",
							letterSpacing: "-0.01em",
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
