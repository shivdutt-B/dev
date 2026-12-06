import { Flex } from "@once-ui-system/core";
import { ProjectCard } from "@/components/project-card";
import { ActionRow } from "@/components/section-ui/action-row";
import {
	SectionHeading,
	SectionRoot,
	SectionText,
} from "@/components/section-ui/section-heading";
import { socials } from "@/content/socials";

export default function ProjectsSection({ id }: { id: string }) {
	return (
		<SectionRoot id={id}>
			<SectionHeading before="Featured" highlight="projects." />
			<SectionText>
				Some of my favourite projects that I've worked on:
			</SectionText>
			<Flex fillWidth marginTop={1}>
				<ProjectCard />
			</Flex>
			<ActionRow
				buttons={[
					// {
					// 	text: "View more",
					// 	boxColor: "bg-rose-500",
					// 	pattern: "linkedin",
					// 	href: socials.linkedin,
					// },
					{
						text: "View All On Github",
						boxColor: "bg-indigo-500",
						pattern: "arrow",
						href: socials.github,
					},
				]}
			/>
		</SectionRoot>
	);
}
