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
		endDate: "Mar 26",
		achievements: [
			"Rebuilt company website in Next.js across 12 pages, boosting Lighthouse score from **44 to 91** & doubling average session duration from **1 min to 2.5 mins**.",
			"Integrated Strapi CMS across 4 page templates, cutting website update time from **3.5 hrs to under 1 hr** and enabling non-technical editors to publish without developer involvement.",
			"Developed a real-time alerting system with AWS CloudWatch, SNS & Spike.sh for a application serving **900K+ users**, reducing incident detection time from **30 minutes to under 2 minutes**.",
		],
	},
	{
		company: "Deeplure",
		role: "DevOps Intern",
		logo: "/experience/deeplure.png",
		url: "https://deeplure.org",
		startDate: "Aug 25",
		endDate: "Sep 25",
		achievements: [
			"Deployed **3 microservices** via GitHub Actions CI/CD, automating **6+ manual steps** & slashing release cycle time from **1 hr to under 10 mins**.",
			"Managed **15+ secrets** via Infisical, eliminating all hardcoded credentials in production & reducing credential-related security risk to almost zero.",
			"Containerized **3 production microservices** using Docker, ensuring consistent deployments across development and production while eliminating environment-related issues.",
		],
	},
	{
		company: "Autonoms",
		role: "Co-Founder & Full Stack Engineer",
		logo: "/experience/autonoms.png",
		// No public site yet: set `url` and the name, logo and link icon
		// become clickable automatically.
		startDate: "Sep 24",
		endDate: "Oct 24",
		achievements: [
			"Co-founded a digital agency delivering website development, UI/UX design, SEO, & branding solutions for small & medium-sized businesses, onboarding **4 clients** within **2 months** & generating **₹100K+ in revenue**.",
			"Delivered **5 projects** driving a **30% average increase** in user engagement, directly generating **2 referral clients**.",
			"Developed a biometric attendance system for **50+ workers**, significantly reducing manual attendance errors & saving supervisors **3+ hours per week**.",
		],
	},
];

// Fill this in and the education block renders. Same shape as experiences.
export const education: Experience[] = [];
