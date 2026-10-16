import { HoverExpand_001 } from "@/components/skiper-ui/hover-expand";
import { Column, Flex } from "@once-ui-system/core";
import { ProjectCard } from "@/components/project-card";
import { ProjectsBlock } from "@/components/projects-block";
import { ActionRow } from "@/components/section-ui/action-row";
import {
	SectionHeading,
	SectionRoot,
	SectionText,
} from "@/components/section-ui/section-heading";
import { projectsData } from "@/content/projects";
import { socials } from "@/content/socials";

export default function ProjectsSection({ id }: { id: string }) {
	return (
		<SectionRoot id={id}>
			<SectionHeading before="Featured" highlight="projects." />
			<SectionText>
				Some of my favourite projects that I've worked on:
			</SectionText>
			<Column fillWidth marginTop={1}>
				<ProjectsBlock projects={projectsData} />
			</Column>
			<Flex fillWidth marginTop={1}>
				<HoverExpand_001
					images={projectsData.flatMap((p) =>
						(p.screenshots ?? [p.imageUrl])
							.filter((src): src is string => Boolean(src))
							.map((src, i) => ({
								src,
								alt: `${p.title} — screenshot ${i + 1}`,
								code: p.title,
							})),
					)}
				/>{" "}
			</Flex>{" "}
			<Flex fillWidth marginTop={1}>
				<ProjectCard />
			</Flex>
			<ActionRow
				buttons={[
					{
						text: "View more",
						boxColor: "bg-rose-500",
						pattern: "linkedin",
						href: socials.linkedin,
					},
					{
						text: "View on Github",
						boxColor: "bg-indigo-500",
						pattern: "arrow",
						href: socials.github,
					},
				]}
			/>
		</SectionRoot>
	);
}
