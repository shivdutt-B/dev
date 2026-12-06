export interface StackItem {
	url: string;
	label: string;
	color?: string;
	overrideMediaUrl?: string;
	/** skillicons.dev slug — omit when the skill has no icon in tandpfun/skill-icons. */
	icon?: string;
}

export interface StackCategory {
	category: string;
	parentColor: string;
	items: StackItem[];
}

export const stacksData: StackCategory[] = [
	{
		category: "Programming",
		parentColor: "border-blue-500",
		items: [
			{ url: "https://www.python.org", label: "Python", icon: "python" },
			{ url: "https://isocpp.org", label: "C++", icon: "cpp" },
		],
	},
	{
		category: "Stack",
		parentColor: "border-amber-500",
		items: [
			{
				url: "https://developer.mozilla.org/en-US/docs/Web/HTML",
				label: "HTML",
				icon: "html",
			},
			{
				url: "https://developer.mozilla.org/en-US/docs/Web/CSS",
				label: "CSS",
				icon: "css",
			},
			{
				url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
				label: "JavaScript",
				icon: "javascript",
			},
			{
				url: "https://www.typescriptlang.org",
				label: "TypeScript",
				icon: "typescript",
			},
			{ url: "https://react.dev", label: "React", icon: "react" },
			{ url: "https://nextjs.org", label: "Next.js", icon: "nextjs" },
			{ url: "https://nodejs.org", label: "Node.js", icon: "nodejs" },
			{ url: "https://expressjs.com", label: "Express", icon: "expressjs" },
			{ url: "https://redux.js.org", label: "Redux", icon: "redux" },
			{
				url: "https://tailwindcss.com",
				label: "Tailwind CSS",
				icon: "tailwindcss",
			},
			{ url: "https://getbootstrap.com", label: "Bootstrap", icon: "bootstrap" },
		],
	},
	{
		category: "Databases",
		parentColor: "border-teal-500",
		items: [
			{ url: "https://www.mongodb.com", label: "MongoDB", icon: "mongodb" },
			{
				url: "https://www.postgresql.org",
				label: "PostgreSQL",
				icon: "postgresql",
			},
			{ url: "https://www.mysql.com", label: "MySQL", icon: "mysql" },
			{ url: "https://redis.io", label: "Redis", icon: "redis" },
			{ url: "https://www.prisma.io", label: "Prisma", icon: "prisma" },
		],
	},
	{
		category: "Others",
		parentColor: "border-gray-500",
		items: [
			{ url: "https://git-scm.com", label: "Git", icon: "git" },
			{ url: "https://github.com", label: "GitHub", icon: "github" },
			{ url: "https://www.postman.com", label: "Postman", icon: "postman" },
			{ url: "https://socket.io", label: "Socket.IO" },
			{ url: "https://recoiljs.org", label: "Recoil" },
			{ url: "https://kafka.apache.org", label: "Kafka", icon: "kafka" },
			{ url: "https://bullmq.io", label: "BullMQ" },
		],
	},
	{
		category: "DevOps / Cloud",
		parentColor: "border-cyan-500",
		items: [
			{ url: "https://aws.amazon.com", label: "AWS", icon: "aws" },
			{ url: "https://docker.com", label: "Docker", icon: "docker" },
			{ url: "https://kubernetes.io", label: "Kubernetes", icon: "kubernetes" },
			{ url: "https://nginx.org", label: "Nginx", icon: "nginx" },
		],
	},
];
