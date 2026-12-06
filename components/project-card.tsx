"use client";

import {
	CutoutCard,
	CutoutCardContent,
	CutoutCardImage,
	CutoutCardMedia,
	CutoutCardOverlay,
	useCutoutContentStaggerVariants,
} from "@/components/skiper-ui/cutout-card";
import { cutoutCardSurfaceClassName } from "@/components/skiper-ui/cutout-card-tokens";
import { cn } from "@/lib/utils";
import { CirclePlay, CodeXml, ExternalLink, X } from "lucide-react";
import * as m from "motion/react-m";
import { useEffect, useState } from "react";
import { projectsData } from "@/content/projects";	

const SLIDE_INTERVAL_MS = 3500;

// Deterministic order. This previously shuffled with Math.random() inside a
// useState initializer, which runs on both the server and the client — the two
// renders disagreed and React logged a hydration mismatch on every load.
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
			className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-[1rem] backdrop-blur-sm"
			onClick={onClose}
			role="dialog"
		>
			<button
				aria-label="Close"
				className="absolute top-[1rem] right-[1rem] cursor-pointer rounded-full bg-white/10 p-[0.5rem] text-white transition-colors hover:bg-white/25"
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
				className="max-h-[85vh] max-w-[90vw] rounded-[12px] object-contain shadow-2xl"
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
	const stagger = useCutoutContentStaggerVariants();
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
		<CutoutCard className={cutoutCardSurfaceClassName}>
			<CutoutCardMedia className="h-72 w-full">
				{images.map((src, i) => (
					<CutoutCardImage
						alt={`${project.title} — screenshot ${i + 1}`}
						className={cn(
							"transition-all duration-700",
							i === index ? "opacity-100" : "opacity-0",
						)}
						key={src}
						src={src}
						unoptimized
					/>
				))}
				<CutoutCardOverlay />
				<button
					aria-label={`Expand ${project.title} screenshot`}
					className="absolute inset-0 cursor-zoom-in"
					onClick={() =>
						onExpand({ src: active, alt: `${project.title} screenshot` })
					}
					type="button"
				/>
				{images.length > 1 && (
					<div className="absolute bottom-[1rem] left-1/2 flex -translate-x-1/2 gap-1.5">
						{images.map((src, i) => (
							<button
								aria-label={`Show image ${i + 1} of ${images.length}`}
								className={cn(
									"size-[0.5rem] cursor-pointer rounded-full transition-colors",
									i === index ? "bg-white" : "bg-white/40 hover:bg-white/70",
								)}
								key={src}
								onClick={() => setIndex(i)}
								type="button"
							/>
						))}
					</div>
				)}
			</CutoutCardMedia>
			<CutoutCardContent>
				<m.div
					className="space-y-3"
					initial="hidden"
					variants={stagger.container}
					viewport={{ once: true }}
					whileInView="show"
				>
					<m.h3
						className="font-semibold text-lg tracking-tight"
						variants={stagger.item}
					>
						{project.title}
					</m.h3>
					<m.p
						className={cn(
							"text-lg text-muted-foreground",
							project.summary && "font-[450]",
							!expanded && !project.summary && "line-clamp-3",
						)}
						variants={stagger.item}
					>
						{project.summary ?? project.description}
					</m.p>
					{expanded && project.summary && (
						// Own initial/animate: the card's whileInView already ran
						// (`once: true`), so an inherited "hidden" would never resolve.
						<m.p
							animate="show"
							className="text-md text-muted-foreground"
							initial="hidden"
							variants={stagger.item}
						>
							{project.description}
						</m.p>
					)}
				</m.div>
				<m.div
					className="mt-3"
					initial="hidden"
					variants={stagger.container}
					viewport={{ once: true }}
					whileInView="show"
				>
					<m.button
						aria-expanded={expanded}
						className="cursor-pointer font-medium text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
						onClick={() => setExpanded((value) => !value)}
						type="button"
						variants={stagger.item}
					>
						{expanded ? "Read less" : "Read more"}
					</m.button>
				</m.div>
				<m.div
					className="mt-5 flex flex-wrap gap-2"
					initial="hidden"
					variants={stagger.container}
					viewport={{ once: true }}
					whileInView="show"
				>
					{links.map(({ href, label, icon: Icon }) => (
						<m.a
							className="group/link flex items-center rounded-full bg-secondary px-3.5 py-1.5 font-medium text-xs transition-colors duration-200 hover:bg-foreground active:scale-95"
							href={href}
							key={label}
							rel="noopener noreferrer"
							target="_blank"
							variants={stagger.item}
						>
							{/* Colour sits on this span, not the <a>: an unlayered
							    `a { color: inherit }` in once-ui's reset outranks Tailwind's
							    layered text-colour utilities on the anchor itself. */}
							<span className="flex items-center gap-1.5 text-secondary-foreground transition-colors duration-200 group-hover/link:text-background">
								<Icon className="size-3.5 transition-transform duration-200 group-hover/link:scale-110" />
								{label}
							</span>
						</m.a>
					))}
				</m.div>
			</CutoutCardContent>
		</CutoutCard>
	);
}

function ProjectCard() {
	const [lightbox, setLightbox] = useState<LightboxState | null>(null);

	return (
		<>
			<div className="grid grid-cols-1 items-start gap-2 md:grid-cols-2">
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
