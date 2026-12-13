import type { Experience } from "@/components/experience-block";

// Key metrics are wrapped in **double asterisks** and rendered emphasised by
// ExperienceBlock. Keep the markup around the number only.
export const experiences: Experience[] = [
	{
		company: "ByteHint",
		role: "Full Stack Engineer",
		logo: "/experience/bytehint.png",
		url: "https://bytehint.com",
		startDate: "Oct 25",
		endDate: "Apr 26",
		achievements: [
			"Improved website performance & visitor engagement by rebuilding all 12 pages in Next.js, raising Lighthouse score from **44 to 91** & average visit duration from **1 min to 2.5 mins**.",
			"Cut website update time by **71.4%**, from **3.5 hrs to under 1 hr**, by setting up Strapi CMS & enabling non-technical staff to publish content independently.",
			"Reduced incident detection time from **30 minutes to under 2 minutes** for an application serving **1M+ users** with automated alerts using AWS CloudWatch, SNS & Spike.sh.",
		],
	},
	{
		company: "Deeplure",
		role: "DevOps Intern",
		logo: "/experience/deeplure.png",
		url: "https://deeplure.org",
		startDate: "Aug 25",
		endDate: "Oct 25",
		achievements: [
			"Shortened release time by **83.3%**, from **1 hr to under 10 mins**, by automating **6+ manual steps** across 3 services using GitHub Actions CI/CD.",
			"Strengthened security by eliminating passwords & access keys from live code, moving **15+ secrets** into Infisical for secure secrets management.",
			"Reduced setup-related errors by containerizing 3 services with Docker, ensuring consistent execution across different environments.",
		],
	},
	{
		company: "Autonoms",
		role: "Co-Founder & Full Stack Engineer",
		logo: "/experience/autonoms.png",
		// No public site yet: set `url` and the name, logo and link icon
		// become clickable automatically.
		startDate: "Sep 24",
		endDate: "Nov 24",
		achievements: [
			"Earned **₹100K+ in revenue** & signed **4 clients** within 2 months by co-founding a digital agency offering website development, UI/UX design, SEO & brand identity services to small businesses.",
			"Increased user engagement by an average of **30%** across **5 delivered projects**, resulting in **2 referral clients** through consistent project execution & client satisfaction.",
			"Saved supervisors **3+ hours per week** & reduced attendance errors by **90%** by integrating a ZKTeco biometric attendance system with a custom React.js & Node.js dashboard.",
		],
	},
];

// Fill this in and the education block renders. Same shape as experiences.
export const education: Experience[] = [];
