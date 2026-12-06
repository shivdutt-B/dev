"use client";

import { Flex, Text } from "@once-ui-system/core";
import dynamic from "next/dynamic";
import { useCallback, useMemo, useState } from "react";
import type { ContributionDay } from "@/components/github-calendar";
import {
	SectionHeading,
	SectionRoot,
} from "@/components/section-ui/section-heading";
import { HorizontalScroll } from "@/components/ui/horizontal-scroll";
import { socials } from "@/content/socials";

const GitHubCalendar = dynamic(
	() =>
		import("@/components/github-calendar").then((m) => ({
			default: m.GitHubCalendar,
		})),
	{ ssr: true },
);

const ContributionLegend = dynamic(
	() =>
		import("@/components/github-calendar").then((m) => ({
			default: m.ContributionLegend,
		})),
	{ ssr: false },
);

// Derived from the profile link so the two can't drift apart.
const GITHUB_USERNAME =
	new URL(socials.github).pathname.replace(/^\//, "").replace(/\/$/, "") ||
	"shivdutt-B";

// Fixed sizes: the grid is deliberately wider than the content column so it
// scrolls horizontally rather than squeezing a year into ~700px.
const CELL_SIZE = 16;
const CELL_GAP = 3;

/**
 * The API returns every year at once (4 years / 209 columns here), which
 * overflows the content column. Clamp the calendar to a rolling 12 months.
 */
function oneYearAgo(): string {
	const d = new Date();
	d.setFullYear(d.getFullYear() - 1);
	return d.toISOString().split("T")[0];
}

export default function GitHubSection({ id }: { id: string }) {
	const [total, setTotal] = useState<number | null>(null);
	const from = useMemo(() => oneYearAgo(), []);

	// The callback receives the full history (all years, not just the window
	// the grid renders), so this is the all-time total.
	const handleDataLoaded = useCallback((days: ContributionDay[]) => {
		setTotal(days.reduce((sum, d) => sum + (d.count ?? 0), 0));
	}, []);

	return (
		<SectionRoot id={id}>
			<SectionHeading before="GitHub" highlight="activity." />
			<Flex fillWidth direction="column" gap={1}>
				{/* Only the grid scrolls; the summary row below stays put. */}
				<HorizontalScroll label="GitHub contribution activity. Scrolls horizontally.">
					<GitHubCalendar
						username={GITHUB_USERNAME}
						colorScheme="orange"
						cellSize={CELL_SIZE}
						cellGap={CELL_GAP}
						cellShape="rounded"
						startDate={from}
						endDate="auto"
						onDataLoaded={handleDataLoaded}
						display={{ dayLabels: true }}
					/>
				</HorizontalScroll>
				<Flex fillWidth horizontal="between" vertical="center" wrap gap={1}>
					<Text className="font-body font-normal text-md text-muted-foreground">
						{total === null
							? " "
							: `${total} contributions in total`}
					</Text>
					<ContributionLegend
						colorScheme="orange"
						cellSize={CELL_SIZE}
						cellShape="rounded"
					/>
				</Flex>
			</Flex>
		</SectionRoot>
	);
}
