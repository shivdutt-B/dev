"use client";

import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight, Globe, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { projectsData } from "@/content/projects";

const SLIDE_INTERVAL_MS = 3500;

const featuredProjects = projectsData.slice(0, 6);

function GithubMark({ className }: { className?: string }) {
	return (
		<svg
			aria-hidden="true"
			className={className}
			fill="currentColor"
			viewBox="0 0 24 24"
		>
			<path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
		</svg>
	);
}

function YoutubeMark({ className }: { className?: string }) {
	return (
		<svg
			aria-hidden="true"
			className={className}
			fill="currentColor"
			viewBox="0 0 24 24"
		>
			<path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zm-13.953 9.382V8.432L15.818 12l-6.273 3.568z" />
		</svg>
	);
}

interface LightboxState {
	src: string;
	alt: string;
}

function Lightbox({ state, onClose }: { state: LightboxState; onClose: () => void }) {
	useEffect(() => {
		const onKey = (event: KeyboardEvent) => {
			if (event.key === "Escape") onClose();
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [onClose]);

	return (
		<div
			aria-label={state.alt}
			aria-modal="true"
			className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
			onClick={onClose}
			role="dialog"
		>
			<button
				aria-label="Close"
				className="absolute top-4 right-4 cursor-pointer rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/25"
				onClick={onClose}
				type="button"
			>
				<X className="size-5" />
			</button>
			{/* A plain <img>, not next/image: `fill` stretches the element to the whole
			    box, which would swallow clicks in the letterboxed space around the
			    image instead of letting them reach the backdrop. */}
			{/* eslint-disable-next-line @next/next/no-img-element */}
			<img
				alt={state.alt}
				className="max-h-[85vh] max-w-[90vw] rounded-xl object-contain shadow-2xl"
				onClick={(event) => event.stopPropagation()}
				src={state.src}
			/>
		</div>
	);
}

function ProjectCardItem({
	project,
	paused,
	onExpand,
}: {
	project: (typeof featuredProjects)[number];
	paused: boolean;
	onExpand: (state: LightboxState) => void;
}) {
	const images = [project.imageUrl, ...(project.screenshots ?? [])].filter(
		(src): src is string => Boolean(src),
	);
	const [index, setIndex] = useState(0);
	const [expanded, setExpanded] = useState(false);

	useEffect(() => {
		if (paused || images.length < 2) return;
		const timer = setInterval(
			() => setIndex((current) => (current + 1) % images.length),
			SLIDE_INTERVAL_MS,
		);
		return () => clearInterval(timer);
	}, [paused, images.length]);

	const links = [
		{ href: project.liveUrl, label: "Live", icon: Globe },
		{ href: project.repoUrl, label: "Code", icon: GithubMark },
		{ href: project.youtubeUrl, label: "Demo", icon: YoutubeMark },
	].filter((link) => Boolean(link.href));

	const active = images[index] ?? images[0];

	return (
		<article className="group border-t border-border pt-10 first:border-t-0 first:pt-0">
			<div className="relative aspect-16/10 w-full overflow-hidden rounded-2xl bg-muted">
				{images.map((src, i) => (
					<Image
						alt={`${project.title} — screenshot ${i + 1}`}
						className={cn(
							"object-cover transition-all duration-700",
							i === index ? "opacity-100" : "opacity-0",
						)}
						fill
						key={src}
						sizes="(min-width: 768px) 640px, 100vw"
						src={src}
						unoptimized
					/>
				))}
				<button
					aria-label={`Expand ${project.title} screenshot`}
					className="absolute inset-0 cursor-zoom-in"
					onClick={() =>
						onExpand({ src: active, alt: `${project.title} screenshot` })
					}
					type="button"
				/>
				{images.length > 1 && (
					<>
						<button
							aria-label="Previous image"
							className="absolute top-1/2 left-3 z-10 flex size-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/45 text-white transition-all duration-200 hover:bg-black/70 active:scale-95"
							onClick={() =>
								setIndex(
									(current) => (current - 1 + images.length) % images.length,
								)
							}
							type="button"
						>
							<ChevronLeft className="size-4" />
						</button>
						<button
							aria-label="Next image"
							className="absolute top-1/2 right-3 z-10 flex size-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/45 text-white transition-all duration-200 hover:bg-black/70 active:scale-95"
							onClick={() =>
								setIndex((current) => (current + 1) % images.length)
							}
							type="button"
						>
							<ChevronRight className="size-4" />
						</button>
					</>
				)}
				{images.length > 1 && (
					<div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
						{images.map((src, i) => (
							<button
								aria-label={`Show image ${i + 1} of ${images.length}`}
								className={cn(
									"size-2 cursor-pointer rounded-full transition-colors",
									i === index ? "bg-white" : "bg-white/40 hover:bg-white/70",
								)}
								key={src}
								onClick={() => setIndex(i)}
								type="button"
							/>
						))}
					</div>
				)}
			</div>

			<div className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
				<h3 className="font-display text-2xl font-medium tracking-tight md:text-3xl">
					{project.title}
				</h3>
				<div className="flex flex-wrap gap-2">
					{links.map(({ href, label, icon: Icon }) => (
						<a
							className="flex items-center gap-2 rounded-md bg-foreground px-2.5 py-1.25 no-underline transition-transform duration-200"
							href={href}
							key={label}
							rel="noopener noreferrer"
							target="_blank"
						>
							{/* Colour sits on this span, not the <a>: an unlayered
							    `a { color: inherit }` in once-ui's reset outranks Tailwind's
							    layered text-colour utilities on the anchor itself. */}
							<span className="flex items-center gap-2 text-sm font-medium text-white">
								<Icon className="size-4" />
								{label}
							</span>
						</a>
					))}
				</div>
			</div>

			<p className="mt-4 max-w-[60ch] text-base text-muted-foreground">
				{project.summary ?? project.description}
			</p>

			<AnimatePresence initial={false}>
				{expanded && project.summary && (
					<motion.div
						animate={{ height: "auto", opacity: 1 }}
						className="overflow-hidden"
						exit={{ height: 0, opacity: 0 }}
						initial={{ height: 0, opacity: 0 }}
						key="description"
						transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
					>
						<p className="mt-3 max-w-[60ch] text-base text-muted-foreground">
							{project.description}
						</p>
					</motion.div>
				)}
			</AnimatePresence>

			{project.summary && (
				<button
					aria-expanded={expanded}
					className="mt-3 cursor-pointer font-medium text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
					onClick={() => setExpanded((value) => !value)}
					type="button"
				>
					{expanded ? "Read less" : "Read more"}
				</button>
			)}

		</article>
	);
}

function ProjectCard() {
	const [lightbox, setLightbox] = useState<LightboxState | null>(null);

	return (
		<>
			<div className="flex w-full flex-col gap-12">
				{featuredProjects.map((project) => (
					<ProjectCardItem
						key={project.title}
						onExpand={setLightbox}
						paused={lightbox !== null}
						project={project}
					/>
				))}
			</div>
			{lightbox && (
				<Lightbox onClose={() => setLightbox(null)} state={lightbox} />
			)}
		</>
	);
}

export { ProjectCard };
