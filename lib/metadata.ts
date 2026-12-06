import type { Metadata } from "next";
import config from "@/content/metadata.json" with { type: "json" };

export function getMetadata(): Metadata {
	const title = `${config.site.name} — ${config.site.tagline}`;

	return {
		title: {
			default: title,
			template: `%s — ${config.site.name}`,
		},
		description: config.site.description,
		metadataBase: new URL(config.site.url),
		alternates: {
			canonical: config.site.url,
		},
		authors: [{ name: config.site.name, url: config.site.url }],
		creator: config.site.name,
		openGraph: {
			title,
			description: config.site.description,
			url: config.site.url,
			siteName: config.site.name,
			locale: config.openGraph.locale,
			type: "website",
		},
		twitter: {
			card: "summary_large_image",
			title,
			description: config.site.description,
		},
		robots: {
			index: config.robots.index,
			follow: config.robots.follow,
		},
	};
}
