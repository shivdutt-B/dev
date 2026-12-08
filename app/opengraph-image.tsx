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
					background: "#f5f4f3",
					backgroundImage:
						"radial-gradient(circle at 90% 6%, rgba(15,118,110,0.18), transparent 52%), radial-gradient(circle at 0% 100%, rgba(249,115,22,0.16), transparent 48%)",
					color: "#1c1917",
					padding: "72px 80px",
				}}
			>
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
								background: "#1c1917",
								color: "#f5f4f3",
								fontSize: "23px",
								fontWeight: 700,
								letterSpacing: "-0.02em",
							}}
						>
							SB
						</div>
						<div
							style={{
								fontSize: "27px",
								color: "#57534e",
								letterSpacing: "-0.01em",
							}}
						>
							shivdutt.dev
						</div>
					</div>
					<div
						style={{
							display: "flex",
							fontSize: "19px",
							color: "#78716c",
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
								color: "#57534e",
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
						borderTop: "2px solid rgba(28,25,23,0.12)",
						paddingTop: "26px",
					}}
				>
					<div style={{ display: "flex", fontSize: "22px", color: "#78716c" }}>
						B.E. Computer Engineering — 2023–2027
					</div>
					<div style={{ display: "flex", fontSize: "22px", color: "#78716c" }}>
						Building deployment platforms & monitoring tools
					</div>
				</div>
			</div>
		),
		size,
	);
}
