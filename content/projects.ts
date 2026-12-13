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
			"Takes your app from GitHub to live in one click, with real-time build logs, on AWS ECS.",
		description:
			"A cloud deployment platform that takes an app from a GitHub repository to a live URL in one click. Scaled to 100+ concurrent deployments, with live build monitoring and dynamic domain routing, by architecting TypeScript and Node.js microservices that use Docker, AWS ECS and S3. Enabled one-click deployment for all major frontend frameworks like React.js, Angular.js, Vue.js etc by building a pipeline that detects the framework and configures the build and deploy steps. Delivered live deployment logs with ≤100ms latency by streaming them to a React.js log viewer through Redis and Socket.IO.",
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
			"Keeps backend servers awake and tracks uptime in real time, with 2.8M+ pings made so far.",
		description:
			"A server monitoring platform used by 25+ users that keeps backends on Render, Railway and Fly.io from going to sleep, with over 2.8 million pings made so far. Eliminated 30–50 seconds of cold-start delay by building a Node.js and Express.js monitoring system that pings servers thousands of times a day. Processed 7.5K+ background jobs per day, with instant downtime alerts, by engineering asynchronous task queues using BullMQ and Redis. Reduced redundant API calls by 50% by building a live metrics dashboard in React.js and Recharts with Recoil-based caching.",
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