import { profile } from "@/content/profile";
import { socials } from "@/content/socials";
import { stacksData } from "@/content/stacks";
import config from "./metadata.json" with { type: "json" };

const sameAs = [
	socials.github,
	socials.linkedin,
	socials.x,
	socials.instagram,
].filter(Boolean);

const knowsAbout = Array.from(
	new Set(
		stacksData.flatMap((category) =>
			category.items.map((item) => item.label),
		),
	),
);

const personSchema = {
	"@context": "https://schema.org",
	"@type": "Person",
	name: profile.name,
	url: config.site.url,
	image: new URL("/opengraph-image", config.site.url).toString(),
	jobTitle: profile.role,
	description: profile.about,
	address: {
		"@type": "PostalAddress",
		addressLocality: profile.city,
		addressRegion: profile.location,
	},
	alumniOf: {
		"@type": "CollegeOrUniversity",
		name: "Marathwada Mitra Mandal's Institute of Technology, Lohegaon",
	},
	sameAs,
	knowsAbout,
};

const websiteSchema = {
	"@context": "https://schema.org",
	"@type": "WebSite",
	name: config.site.name,
	url: config.site.url,
	inLanguage: "en",
};

function toSafeJson(data: unknown): string {
	return JSON.stringify(data)
		.replace(/&/g, "\\u0026")
		.replace(/</g, "\\u003C")
		.replace(/>/g, "\\u003E")
		.replace(/\//g, "\\u002F");
}

const schemaScript = toSafeJson([personSchema, websiteSchema]);

export function JsonLd() {
	return (
		<script
			type="application/ld+json"
			dangerouslySetInnerHTML={{ __html: schemaScript }}
		/>
	);
}
