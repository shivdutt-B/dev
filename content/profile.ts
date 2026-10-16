/**
 * Profile content — the single source of truth for who the site is about.
 * Mirrors the `profile` + `contact` blocks of DATA.json.
 */
export const profile = {
	name: "Shivdutt Bhadakwad",
	displayName: "Shivdutt",
	greeting: "Shivdutt here 🗿",
	role: "Full Stack Development & DevOps",
	city: "Pune",
	location: "Maharashtra, India",
	about:
		"I'm a computer engineering student passionate about building full-stack applications that scale seamlessly. From developing deployment platforms to designing monitoring tools, I love transforming ideas into impactful products while continuously exploring modern web and DevOps technologies.",
} as const;

export const contact = {
	email: "shivdutt059@gmail.com",
	tel: "+91 70584 04824",
} as const;
