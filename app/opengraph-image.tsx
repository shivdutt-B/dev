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
					background: "#0a0a0a",
					padding: "72px 80px",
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
							"linear-gradient(90deg, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.62) 48%, rgba(0,0,0,0.18) 100%)",
					}}
				/>

				<div
					style={{
						display: "flex",
						alignItems: "center",
						justifyContent: "space-between",
					}}
				>
					<div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
						<div
							style={{
								display: "flex",
								alignItems: "center",
								justifyContent: "center",
								width: "54px",
								height: "54px",
								borderRadius: "14px",
								background: "rgba(255,255,255,0.1)",
								border: "1px solid rgba(255,255,255,0.28)",
								fontSize: "23px",
								fontWeight: 700,
								letterSpacing: "-0.02em",
							}}
						>
							SB
						</div>
						<div
							style={{
								display: "flex",
								fontSize: "27px",
								color: "#d6d3d1",
								letterSpacing: "0.01em",
							}}
						>
							shivdutt.dev
						</div>
					</div>
					<div
						style={{
							display: "flex",
							fontSize: "19px",
							color: "#a8a29e",
							letterSpacing: "0.12em",
							textTransform: "uppercase",
						}}
					>
						Pune, Maharashtra, India
					</div>
				</div>

				<div style={{ display: "flex", flexDirection: "column" }}>
					<div
						style={{
							display: "flex",
							flexDirection: "column",
							fontSize: "112px",
							fontWeight: 700,
							letterSpacing: "-0.05em",
							lineHeight: 0.92,
						}}
					>
						<div style={{ display: "flex" }}>Shivdutt</div>
						<div style={{ display: "flex" }}>Bhadakwad</div>
					</div>
					<div
						style={{
							display: "flex",
							alignItems: "center",
							gap: "20px",
							marginTop: "34px",
						}}
					>
						<div
							style={{
								display: "flex",
								width: "56px",
								height: "8px",
								borderRadius: "9999px",
								backgroundImage:
									"linear-gradient(90deg, #0f766e 0%, #f97316 100%)",
							}}
						/>
						<div
							style={{
								display: "flex",
								fontSize: "34px",
								color: "#d6d3d1",
								letterSpacing: "-0.01em",
							}}
						>
							Full Stack Development & DevOps
						</div>
					</div>
				</div>

				<div
					style={{
						display: "flex",
						alignItems: "center",
						justifyContent: "space-between",
						borderTop: "1px solid rgba(255,255,255,0.2)",
						paddingTop: "26px",
					}}
				>
					<div style={{ display: "flex", fontSize: "22px", color: "#a8a29e" }}>
						B.E. Computer Engineering — 2023–2027
					</div>
					<div style={{ display: "flex", fontSize: "22px", color: "#a8a29e" }}>
						Building deployment platforms & monitoring tools
					</div>
				</div>
			</div>
		),
		size,
	);
}
