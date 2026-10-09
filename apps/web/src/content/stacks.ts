export interface StackItem {
	url: string;
	label: string;
	color?: string;
	overrideMediaUrl?: string;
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
			{ url: "https://www.python.org", label: "Python" },
			{ url: "https://isocpp.org", label: "C++" },
		],
	},
	{
		category: "Stack",
		parentColor: "border-amber-500",
		items: [
			{
				url: "https://developer.mozilla.org/en-US/docs/Web/HTML",
				label: "HTML",
			},
			{ url: "https://developer.mozilla.org/en-US/docs/Web/CSS", label: "CSS" },
			{
				url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
				label: "JavaScript",
			},
			{ url: "https://www.typescriptlang.org", label: "TypeScript" },
			{ url: "https://react.dev", label: "React" },
			{ url: "https://nextjs.org", label: "Next.js" },
			{ url: "https://nodejs.org", label: "Node.js" },
			{ url: "https://expressjs.com", label: "Express" },
			{ url: "https://redux.js.org", label: "Redux" },
			{ url: "https://tailwindcss.com", label: "Tailwind CSS" },
			{ url: "https://getbootstrap.com", label: "Bootstrap" },
		],
	},
	{
		category: "Databases",
		parentColor: "border-teal-500",
		items: [
			{ url: "https://www.mongodb.com", label: "MongoDB" },
			{ url: "https://www.postgresql.org", label: "PostgreSQL" },
			{ url: "https://www.mysql.com", label: "MySQL" },
			{ url: "https://redis.io", label: "Redis" },
			{ url: "https://www.prisma.io", label: "Prisma" },
		],
	},
	{
		category: "Others",
		parentColor: "border-gray-500",
		items: [
			{ url: "https://git-scm.com", label: "Git" },
			{ url: "https://github.com", label: "GitHub" },
			{ url: "https://www.postman.com", label: "Postman" },
			{ url: "https://socket.io", label: "Socket.IO" },
			{ url: "https://recoiljs.org", label: "Recoil" },
			{ url: "https://kafka.apache.org", label: "Kafka" },
		],
	},
	{
		category: "DevOps / Cloud",
		parentColor: "border-cyan-500",
		items: [
			{ url: "https://aws.amazon.com", label: "AWS" },
			{ url: "https://docker.com", label: "Docker" },
			{ url: "https://kubernetes.io", label: "Kubernetes" },
			{ url: "https://www.jenkins.io", label: "Jenkins" },
			{ url: "https://www.ansible.com", label: "Ansible" },
			{ url: "https://nginx.org", label: "Nginx" },
		],
	},
];
