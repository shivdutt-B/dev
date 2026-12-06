import { Column } from "@once-ui-system/core";
import { ExperienceBlock } from "@/components/experience-block";
import {
	SectionHeading,
	SectionRoot,
	SectionText,
} from "@/components/section-ui/section-heading";
import { education, experiences } from "@/content/experiences";

export default function ExperienceSection({ id }: { id: string }) {
	return (
		<SectionRoot id={id}>
			<SectionHeading before="Work and" highlight="Education." />
			<SectionText>
				I&apos;ve been fortunate to work with some incredible organizations and
				contribute to building some cool stuff. Here are my work and education:
			</SectionText>
			<Column fillWidth gap={1} marginTop={1}>
				<ExperienceBlock experiences={experiences} />
				<hr />
				<ExperienceBlock experiences={education} />
			</Column>
		</SectionRoot>
	);
}
