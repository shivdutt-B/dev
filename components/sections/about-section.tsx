import { ActionRow } from "@/components/section-ui/action-row";
import {
	SectionHeading,
	SectionRoot,
	SectionText,
} from "@/components/section-ui/section-heading";
import { profile } from "@/content/profile";
import { socials } from "@/content/socials";

export default function AboutSection({ id }: { id: string }) {
	return (
		<SectionRoot id={id}>
			<SectionHeading before="A little about" highlight="me." />
			<SectionText>{profile.about}</SectionText>
			<ActionRow
				buttons={[
					{
						text: "Email me",
						boxColor: "bg-orange-500",
						pattern: "mail",
						href: socials.email,
					},
					{
						text: "Connect on LinkedIn",
						boxColor: "bg-sky-500",
						pattern: "linkedin",
						href: socials.linkedin,
					},
					{
						text: "Instagram",
						boxColor: "bg-pink-500",
						href: socials.instagram,
					},
				]}
			/>
		</SectionRoot>
	);
}
