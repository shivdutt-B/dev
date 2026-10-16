import { Column, Row, Text } from "@once-ui-system/core";
import { ExternalLink } from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";

function formatDateRange(start: string, end?: string): string {
	const fmt = (d: string) => {
		const p = d.split(" ");
		return p.length === 2 ? `${p[0]} ${p[1]}` : d;
	};
	return `${fmt(start)} - ${end ? fmt(end) : "Now"}`;
}

/**
 * Achievement copy marks its key metrics with **double asterisks**; this renders
 * them emphasised. Keeping the markup in the content file means the numbers
 * stay with the words describing them.
 */
function withMetrics(text: string): ReactNode[] {
	return text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
		i % 2 === 1 ? (
			<span key={`${i}-${part}`} className="font-semibold text-foreground">
				{part}
			</span>
		) : (
			part
		),
	);
}

export interface Experience {
	company: string;
	role: string;
	/** Public path of the company logo, e.g. "/experience/bytehint.png". */
	logo?: string;
	url?: string;
	startDate: string;
	endDate?: string;
	achievements?: string[];
}

interface ExperienceBlockProps {
	experiences: Experience[];
}

/**
 * The company logos are black artwork on transparent PNGs, so they sit on a
 * light chip: that keeps the mark legible against the cream page *and* in dark
 * mode, where a bare black glyph would vanish. `object-contain` (rather than
 * the `object-cover` used for photos) because these marks have different aspect
 * ratios and cropping would cut the wordmarks.
 */
function CompanyLogo({ src }: { src: string }) {
	return (
		<div className="size-[48px] shrink-0 overflow-hidden rounded-xl bg-white p-1.5 ring-1 ring-black/5">
			<Image
				src={src}
				alt=""
				width={48}
				height={48}
				className="size-full object-contain"
				unoptimized
			/>
		</div>
	);
}

export function ExperienceBlock({ experiences }: ExperienceBlockProps) {
	return (
		<Column fillWidth fitHeight gap={1}>
			{experiences.map((exp) => (
				<Column key={exp.company} fillWidth fitHeight gap={0.75}>
					<Row
						fillWidth
						fitHeight
						horizontal="between"
						vertical="end"
						className="rounded-2xl"
					>
						<Row fillWidth center gap={0.65} className="overflow-hidden">
							{exp.logo &&
								(exp.url ? (
									<a
										href={exp.url}
										target="_blank"
										rel="noopener noreferrer"
										aria-label={`Visit ${exp.company}`}
										className="shrink-0"
									>
										<CompanyLogo src={exp.logo} />
									</a>
								) : (
									<CompanyLogo src={exp.logo} />
								))}
							<Column
								fillWidth
								vertical="center"
								horizontal="start"
								className="min-w-0"
							>
								<Row gap={0.5} center>
									<Text className="font-body font-medium text-lg">
										{exp.url ? (
											<a
												href={exp.url}
												target="_blank"
												rel="noopener noreferrer"
												aria-label={`Visit ${exp.company}`}
												className="text-foreground/80 underline-offset-4 transition-colors duration-200 hover:text-foreground hover:underline!"
											>
												{exp.company}
											</a>
										) : (
											<span className="text-foreground/80">
												{exp.company}
											</span>
										)}
									</Text>
									{exp.url && (
										<span aria-hidden>
											<ExternalLink
												size={15}
												strokeWidth={1}
												className="text-muted-foreground"
											/>
										</span>
									)}
								</Row>
								<span
									className="pr-15.5 font-body font-normal text-md text-muted-foreground"
									style={{
										display: "block",
										width: "100%",
										overflow: "hidden",
										textOverflow: "ellipsis",
										whiteSpace: "nowrap",
									}}
								>
									{exp.role}
								</span>
							</Column>
						</Row>
						<Row
							vertical="center"
							horizontal="end"
							fillWidth
							fillHeight
							s={{ hide: true }}
						>
							<Text className="font-body font-normal text-md text-muted-foreground">
								{formatDateRange(exp.startDate, exp.endDate)}
							</Text>
						</Row>
					</Row>
					{exp.achievements && exp.achievements.length > 0 && (
						<ul className="flex list-disc flex-col gap-1 pl-4">
							{exp.achievements.map((achievement) => (
								<li
									key={achievement}
									className="font-body font-normal text-md text-muted-foreground"
								>
									{withMetrics(achievement)}
								</li>
							))}
						</ul>
					)}
				</Column>
			))}
		</Column>
	);
}
