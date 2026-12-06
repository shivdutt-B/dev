"use client";

import { Flex, Row, Text } from "@once-ui-system/core";
import { Inline } from "@/components/inline";
import PremiumButton from "@/components/premium-button";
import { profile } from "@/content/profile";
import { socials } from "@/content/socials";

export default function HeroSection({ id }: { id: string }) {
  return (
    <Flex
      id={id}
      direction="column"
      horizontal="start"
      vertical="start"
      fillWidth
      gap={1}
    >
      <Inline
        className="wrap-break-word font-display font-normal font-s text-foreground opacity-90"
        style={{ fontWeight: "500" }}
      >
        <>
          Hi I&apos;m {profile.name} —{" "}
          <span className="text-muted-foreground">
            {profile.role}, based in {profile.location}.
          </span>
        </>
      </Inline>
      <Text
        variant="label-default-xl"
        onBackground="neutral-weak"
        className="font-medium opacity-70"
      >
        <b>{profile.greeting}</b>
      </Text>
      <Flex
        fillWidth
        fitHeight
        direction="row"
        gap={1}
        m={{ direction: "column-reverse" }}
      >
        <Row center gap={1} className="transition-colors duration-400">
          <PremiumButton
            text="Github"
            className="w-fit"
            boxColor="bg-orange-500"
            href={socials.github}
          />
          <PremiumButton
            text="Resume"
            className="w-fit"
            boxColor="bg-teal-500"
            href={socials.resume}
          />
          {/* <PremiumButton
            text="Linkedin"
            className="w-fit"
            boxColor="bg-sky-500"
            href={socials.linkedin}
          /> */}
        </Row>
      </Flex>
    </Flex>
  );
}
