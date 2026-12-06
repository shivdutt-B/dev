"use client";

import { Flex, Row } from "@once-ui-system/core";
import Image from "next/image";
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
      gap={4}
    >
      <Flex direction="column" gap={1}>
        <div className="size-32 overflow-hidden rounded-2xl">
          <Image
            src="/me/me.png"
            alt={profile.name}
            width={128}
            height={128}
            className="size-full object-cover"
            unoptimized
          />
        </div>
        <Inline className="wrap-break-word font-display font-medium text-xl text-muted-foreground">
          {profile.name}
        </Inline>
        <Inline className="wrap-break-word font-display font-medium text-4xl text-foreground">
          {profile.role} — I build scalable web applications, deployment
          platforms, and monitoring tools.
        </Inline>
        <Inline className="wrap-break-word font-display text-sm text-muted-foreground">
          {profile.education.degree} — 
          {profile.education.years}
        </Inline>
        <Inline className="wrap-break-word font-display text-sm text-muted-foreground">
          {profile.city}, {profile.location}
        </Inline>
      </Flex>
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
