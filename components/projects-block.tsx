import { Column, Row, Text } from "@once-ui-system/core";
import { CirclePlay, CodeXml, ExternalLink } from "lucide-react";
import Image from "next/image";

export interface Projects {
	title: string;
	/** Short, one-line pitch shown on the collapsed card. Falls back to `description`. */
	summary?: string;
	description: string;
	imageUrl?: string;
	screenshots?: string[];
	technologies?: string[];
	repoUrl?: string;
	liveUrl?: string;
	youtubeUrl?: string;
	date: Date | string;
	invert?: boolean;
}

export interface ProjectsBlockProps {
	projects?: Projects[];
}

export function ProjectsBlock({ projects = [] }: ProjectsBlockProps) {
	if (projects.length === 0) {
		return (
			<Row
				key={"#"}
				fillWidth
				fitHeight
				horizontal="between"
				vertical="end"
				className="rounded-2xl"
			>
				<Row fillWidth center gap={0.65} className="overflow-hidden">
					<div className="size-[48px] shrink-0 overflow-hidden rounded-xl">
						<Image
							src="https://i.pinimg.com/736x/ed/a9/3e/eda93eef7541d94a899a717a6753666b.jpg"
							alt=""
							width={48}
							height={48}
							className="size-full object-cover"
							unoptimized
						/>
					</div>
					<Column
						fillWidth
						vertical="center"
						horizontal="start"
						className="min-w-0"
					>
						<Row gap={0.5} center>
							<Text className="font-body font-medium text-foreground/80 text-lg">
								No title available
							</Text>
							<span aria-hidden>
								<ExternalLink
									size={15}
									strokeWidth={0.4}
									className="text-muted-foreground"
								/>
							</span>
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
							No description available
						</span>
					</Column>
				</Row>
				<Row vertical="end" horizontal="center" fitWidth fillHeight>
					<Text className="font-body font-normal text-md text-muted-foreground">
						NaN
					</Text>
					<Text className="font-body font-normal text-md text-muted-foreground">
						&nbsp;
					</Text>
					<Text className="font-body font-normal text-md text-muted-foreground">
						NaN
					</Text>
				</Row>
			</Row>
		);
	}

	return (
		<Column fillWidth fitHeight gap={1}>
			{projects.map((exp) => (
				<Row
					key={exp.title}
					fillWidth
					fitHeight
					horizontal="between"
					vertical="end"
					className="rounded-2xl"
				>
					<Row fillWidth center gap={0.65} className="overflow-hidden">
						<div className="size-[48px] shrink-0 overflow-hidden rounded-xl">
							<Image
								src={exp.imageUrl as string}
								alt=""
								width={48}
								height={48}
								className={`size-full object-cover ${exp.invert ? "invert-100" : ""}`}
								unoptimized
							/>
						</div>
						<Column
							fillWidth
							vertical="center"
							horizontal="start"
							className="min-w-0"
						>
							<Row gap={0.5} center>
								<Text className="font-body font-medium text-foreground/80 text-lg">
									{exp.title}
								</Text>
								{exp.liveUrl && (
									<a
										href={exp.liveUrl}
										target="_blank"
										rel="noopener noreferrer"
										aria-label="View live project"
									>
										<ExternalLink
											size={15}
											strokeWidth={1}
											className="cursor-pointer stroke-foreground text-foreground"
										/>
									</a>
								)}
								{exp.repoUrl && (
									<a
										href={exp.repoUrl}
										target="_blank"
										rel="noopener noreferrer"
										aria-label="View source on GitHub"
									>
										<CodeXml
											size={15}
											strokeWidth={1}
											className="cursor-pointer stroke-foreground text-foreground"
										/>
									</a>
								)}
								{exp.youtubeUrl && (
									<a
										href={exp.youtubeUrl}
										target="_blank"
										rel="noopener noreferrer"
										aria-label="Watch the demo on YouTube"
									>
										<CirclePlay
											size={15}
											strokeWidth={1}
											className="cursor-pointer stroke-foreground text-foreground"
										/>
									</a>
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
								{exp.description}
							</span>
						</Column>
					</Row>
					<Row vertical="end" horizontal="center" fitWidth fillHeight>
						{exp.date instanceof Date ? (
							<>
								<Text className="font-body font-normal text-md text-muted-foreground">
									{exp.date.toLocaleString("default", { month: "short" })}
								</Text>
								<Text className="font-body font-normal text-md text-muted-foreground">
									&nbsp;
								</Text>
								<Text className="font-body font-normal text-md text-muted-foreground">
									{exp.date.getFullYear()}
								</Text>
							</>
						) : (
							<Text className="font-body font-normal text-md text-muted-foreground">
								{exp.date}
							</Text>
						)}
					</Row>
				</Row>
			))}
		</Column>
	);
}
