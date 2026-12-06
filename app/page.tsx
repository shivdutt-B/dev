"use client";

import CrowdCanvas from "@/components/skiper-ui/crowd-canvas";
import { ProgressiveBlur } from "@/components/skiper-ui/progressive-blur";
import { Column, Flex } from "@once-ui-system/core";
import { FluidGradientText } from "@/components/fluid-gradient-text";
import AboutSection from "@/components/sections/about-section";
import ExperienceSection from "@/components/sections/experience-section";
import GitHubSection from "@/components/sections/github-section";
import HeroSection from "@/components/sections/hero-section";
import MapSection from "@/components/sections/map-section";
import ProjectsSection from "@/components/sections/projects-section";
import SkillsSection from "@/components/sections/skills-section";
export default function Home() {
  return (
    <>
      <Flex
        fillWidth
        fitHeight
        minWidth="100vw"
        horizontal="center"
        direction="column"
        gap={1}
        vertical="start"
      >
        <Flex direction="column" fitHeight fillWidth>
          <Flex
            fillHeight
            fillWidth
            paddingX={2}
            paddingY={2}
            direction="column"
            horizontal="center"
            vertical="start"
          >
            <Column
              fillWidth
              fillHeight
              horizontal="start"
              vertical="start"
              maxWidth="s"
              gap={4}
            >
              <HeroSection id="hero" />
              <GitHubSection id="github" />
              <AboutSection id="about" />
              <MapSection id="map" />
              <SkillsSection id="skills" />
              <ExperienceSection id="experience" />
              <ProjectsSection id="projects" />
            </Column>
          </Flex>
          <Flex
            fillWidth
            className="relative mt-14"
            overflowX="hidden"
            overflowY="hidden"
            style={{ height: "50svh", minWidth: "100%" }}
          >
            <CrowdCanvas
              src="/images/peeps/all-peeps.png"
              rows={15}
              cols={7}
              scale={0.75}
            />
          </Flex>
        </Flex>
        <Flex fillWidth paddingBottom={0.75}>
          <FluidGradientText text="shivdutt.dev" />
        </Flex>
      </Flex>
      <ProgressiveBlur
        position="bottom"
        backgroundColor="#f5f4f3"
        height="110px"
      />
    </>
  );
}
