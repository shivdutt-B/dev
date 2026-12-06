export interface Projects {
	title: string;
	/** Short, one-line pitch shown on the collapsed card. Falls back to `description`. */
	summary?: string;
	description: string;
	imageUrl?: string;
	screenshots?: string[];
	technologies?: string[];
	repoUrl?: string;
	liveUrl?: string;
	youtubeUrl?: string;
	date: Date | string;
	invert?: boolean;
}

// NOTE: `date` is required by the Projects type but no dates exist for these
// projects yet — both are placeholders. Replace with a real date
// (e.g. new Date("2026-03-15")) or leave "Present" if they're ongoing.
export const projectsData: Projects[] = [
	{
		title: "Gorr",
		summary:
			"One-click deployments with live build logs and real-time monitoring, built on AWS ECS.",
		description:
			"A cloud-based application deployment platform that enables one-click deployments, real-time monitoring, and live log streaming, powered by AWS S3 & ECS. Architected a microservices-based deployment platform with live build monitoring, & dynamic domain routing, handling 100+ concurrent deployments using AWS ECS. Automatically fetches source code from GitHub and intelligently detects the project framework (React.js, Next.js, Vue.js, etc.) to configure the appropriate build and deployment pipeline. Engineered a live deployment log viewer using Socket.IO & Redis, allowing users to monitor application deployments in real time with ≤100ms latency.",
		imageUrl: "/projects/gorr.png",
		screenshots: [
			"/projects/gorr/ss1.png",
			"/projects/gorr/ss2.png",
			"/projects/gorr/ss3.png",
			"/projects/gorr/ss4.png",
			"/projects/gorr/gorr-architecture.jpg",
		],
		technologies: [
			"typescript",
			"react",
			"nodejs",
			"express",
			"postgres",
			"aws",
			"docker",
			"redis",
			"socketio",
		],
		repoUrl: "https://github.com/shivdutt-B/gorr/",
		liveUrl: "https://gorr-phi.vercel.app/",
		youtubeUrl: "https://www.youtube.com/watch?v=kSnP80ctjlw",
		date: "Present",
	},
	{
		title: "Heimdall",
		summary:
			"Keeps backend servers awake and tracks uptime in real time, eliminating cold starts.",
		description:
			"A server monitoring platform used by 25+ users that prevents servers hosted on Render, Railway, & Fly.io from shutting down due to inactivity by automatic pinging, eliminating cold starts while tracking real-time metrics. Architected an automated monitoring system that pings backend servers thousands of times daily, preventing servers from sleeping & eliminating 30–50 seconds of load delays. Engineered background task queues using BullMQ & Redis handling 7.5K+ jobs per day, while sending instant alerts if the server goes offline. Built a live monitoring dashboard with React & Recharts & implemented intelligent caching using Recoil, reducing redundant API calls by 50%.",
		imageUrl: "/projects/heimdall.png",
		screenshots: [
			"/projects/heimdall/ss1.png",
			"/projects/heimdall/ss2.png",
			"/projects/heimdall/ss3.png",
			"/projects/heimdall/ss4.png",
			"/projects/heimdall/ss5.png",
			"/projects/heimdall/heimdall-architecture.jpg",
		],
		technologies: [
			"typescript",
			"react",
			"nodejs",
			"express",
			"postgres",
			"aws",
			"docker",
			"redis",
			"bullmq",
		],
		repoUrl: "https://github.com/shivdutt-B/heimdall/",
		liveUrl: "https://heimdall-pings.vercel.app/",
		youtubeUrl: "https://www.youtube.com/watch?v=-B-Hw2NKQGc",
		date: "Present",
	},
];
