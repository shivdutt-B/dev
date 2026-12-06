"use client";

import { cn } from "@/lib/utils";
import {
	ChevronLeft,
	ChevronRight,
	CirclePlay,
	CodeXml,
	ExternalLink,
	X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { projectsData } from "@/content/projects";

const SLIDE_INTERVAL_MS = 3500;

const featuredProjects = projectsData.slice(0, 6);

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
		{ href: project.liveUrl, label: "Live", icon: ExternalLink },
		{ href: project.repoUrl, label: "Code", icon: CodeXml },
		{ href: project.youtubeUrl, label: "Demo", icon: CirclePlay },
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

			<div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
				<h3 className="font-display text-2xl font-medium tracking-tight md:text-3xl">
					{project.title}
				</h3>
				<div className="flex flex-wrap gap-2">
					{links.map(({ href, label, icon: Icon }) => (
						<a
							className="group/link flex items-center rounded-full bg-secondary px-3.5 py-1.5 font-medium text-xs transition-colors duration-200 hover:bg-foreground active:scale-95"
							href={href}
							key={label}
							rel="noopener noreferrer"
							target="_blank"
						>
							{/* Colour sits on this span, not the <a>: an unlayered
							    `a { color: inherit }` in once-ui's reset outranks Tailwind's
							    layered text-colour utilities on the anchor itself. */}
							<span className="flex items-center gap-1.5 text-secondary-foreground transition-colors duration-200 group-hover/link:text-background">
								<Icon className="size-3.5 transition-transform duration-200 group-hover/link:scale-110" />
								{label}
							</span>
						</a>
					))}
				</div>
			</div>

			<p className="mt-2 max-w-[60ch] text-base text-muted-foreground">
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
