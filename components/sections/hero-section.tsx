"use client";

import { Flex, Row, Text } from "@once-ui-system/core";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Inline } from "@/components/inline";
import PremiumButton from "@/components/premium-button";
import { pfpOverlays } from "@/content/pfp-overlays";
import { profile } from "@/content/profile";
import { socials } from "@/content/socials";

const pfpDurations = pfpOverlays.map(() => 3000);

export default function HeroSection({ id }: { id: string }) {
  const [pfpIndex, setPfpIndex] = useState(0);
  const [pfp, setPfp] = useState(pfpOverlays[0]);
  const [pfpFade, setPfpFade] = useState(true);

  useEffect(() => {
    const duration = pfpDurations[pfpIndex] ?? 3000;
    const timeout = setTimeout(() => {
      setPfpFade(false);
      setTimeout(() => {
        setPfpIndex((prev) => (prev + 1) % pfpOverlays.length);
        setPfp(pfpOverlays[(pfpIndex + 1) % pfpOverlays.length]);
        setPfpFade(true);
      }, 500);
    }, duration * 2);
    return () => clearTimeout(timeout);
  }, [pfpIndex]);

  return (
    <Flex
      id={id}
      direction="column"
      horizontal="start"
      vertical="start"
      fillWidth
      gap={1}
    >
      <Flex fit className="relative">
        <div
          className={`absolute top-0 left-0 z-[9999] size-[128px] scale-[1.25] overflow-hidden rounded-2xl transition-opacity duration-500 ${pfpFade ? "opacity-100" : "opacity-0"}`}
        >
          <Image
            src={pfp}
            alt=""
            fill
            className="object-cover"
            sizes="128px"
            unoptimized
          />
        </div>
        <div className="size-[128px] overflow-hidden rounded-2xl">
          <Image
            src="/me.png"
            alt={profile.name}
            width={128}
            height={128}
            className="size-full object-cover"
            unoptimized
          />
        </div>
      </Flex>
      <Inline
        className="wrap-break-word font-display font-normal font-s text-foreground opacity-90"
        style={{ fontWeight: "500" }}
      >
        <>
          Hi I'm {profile.name} —{" "}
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
