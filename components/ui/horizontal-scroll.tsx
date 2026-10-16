"use client";

import { cn } from "@/lib/utils";
import {
	type PointerEvent as ReactPointerEvent,
	type ReactNode,
	useCallback,
	useEffect,
	useRef,
	useState,
} from "react";

/**
 * Horizontal scroll viewport with an always-visible scrollbar pinned to its
 * bottom edge.
 *
 * On macOS (Chromium *and* Safari) `overflow-x: auto` renders an overlay
 * scrollbar that fades away and reserves no space, and styling
 * `::-webkit-scrollbar` does not force it back into the layout. So the
 * scrollbar is drawn explicitly here: a track plus a draggable thumb that
 * mirrors the viewport's `scrollLeft` both ways.
 */

const TRACK_HEIGHT = 6;
const MIN_THUMB_WIDTH = 32;

export interface HorizontalScrollProps {
	children: ReactNode;
	className?: string;
	viewportClassName?: string;
	/** Accessible name for the scrollable region (focusable, keyboard-scrollable). */
	label?: string;
}

export function HorizontalScroll({
	children,
	className,
	viewportClassName,
	label,
}: HorizontalScrollProps) {
	const viewportRef = useRef<HTMLDivElement>(null);
	const contentRef = useRef<HTMLDivElement>(null);
	const trackRef = useRef<HTMLDivElement>(null);
	const thumbRef = useRef<HTMLDivElement>(null);
	const dragRef = useRef<{
		pointerId: number;
		startX: number;
		startScroll: number;
	} | null>(null);

	const [bar, setBar] = useState({ width: 0, left: 0, visible: false });
	const [dragging, setDragging] = useState(false);

	const updateFromViewport = useCallback(() => {
		const viewport = viewportRef.current;
		const track = trackRef.current;
		if (!viewport || !track) return;

		const trackWidth = track.clientWidth;
		const { scrollWidth, clientWidth, scrollLeft } = viewport;
		const maxScroll = scrollWidth - clientWidth;

		if (trackWidth === 0 || maxScroll <= 1) {
			setBar({ width: trackWidth, left: 0, visible: false });
			return;
		}

		const width = Math.min(
			Math.max(Math.round(trackWidth * (clientWidth / scrollWidth)), MIN_THUMB_WIDTH),
			trackWidth,
		);
		setBar({
			width,
			left: (scrollLeft / maxScroll) * (trackWidth - width),
			visible: true,
		});
	}, []);

	// Mirror the viewport: its own scrolling, plus anything that changes the
	// scrollable width (window resize, data load, webfont swap).
	useEffect(() => {
		const viewport = viewportRef.current;
		const content = contentRef.current;
		if (!viewport) return;

		updateFromViewport();

		let frame = 0;
		const onScroll = () => {
			if (frame) return;
			frame = requestAnimationFrame(() => {
				frame = 0;
				updateFromViewport();
			});
		};
		viewport.addEventListener("scroll", onScroll, { passive: true });

		const observer = new ResizeObserver(updateFromViewport);
		observer.observe(viewport);
		if (content) observer.observe(content);

		return () => {
			viewport.removeEventListener("scroll", onScroll);
			if (frame) cancelAnimationFrame(frame);
			observer.disconnect();
		};
	}, [updateFromViewport]);

	const scrollToThumbLeft = useCallback((thumbLeft: number) => {
		const viewport = viewportRef.current;
		const track = trackRef.current;
		const thumb = thumbRef.current;
		if (!viewport || !track || !thumb) return;

		const travel = track.clientWidth - thumb.offsetWidth;
		const maxScroll = viewport.scrollWidth - viewport.clientWidth;
		if (travel <= 0 || maxScroll <= 0) return;

		viewport.scrollLeft =
			(Math.min(Math.max(thumbLeft, 0), travel) / travel) * maxScroll;
	}, []);

	const handleThumbPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
		const viewport = viewportRef.current;
		if (!viewport) return;
		event.preventDefault();
		event.currentTarget.setPointerCapture(event.pointerId);
		dragRef.current = {
			pointerId: event.pointerId,
			startX: event.clientX,
			startScroll: viewport.scrollLeft,
		};
		setDragging(true);
	};

	const handleThumbPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
		const drag = dragRef.current;
		const viewport = viewportRef.current;
		const track = trackRef.current;
		const thumb = thumbRef.current;
		if (
			!drag ||
			drag.pointerId !== event.pointerId ||
			!viewport ||
			!track ||
			!thumb
		)
			return;

		const travel = track.clientWidth - thumb.offsetWidth;
		if (travel <= 0) return;

		const maxScroll = viewport.scrollWidth - viewport.clientWidth;
		viewport.scrollLeft =
			drag.startScroll +
			(event.clientX - drag.startX) * (maxScroll / travel);
	};

	const handleThumbPointerEnd = (event: ReactPointerEvent<HTMLDivElement>) => {
		if (dragRef.current?.pointerId !== event.pointerId) return;
		dragRef.current = null;
		setDragging(false);
	};

	const handleTrackPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
		// The thumb captures its own drags.
		if (event.target !== trackRef.current) return;
		const track = trackRef.current;
		const thumb = thumbRef.current;
		if (!track || !thumb) return;

		const rect = track.getBoundingClientRect();
		scrollToThumbLeft(event.clientX - rect.left - thumb.offsetWidth / 2);
	};

	return (
		<div className={cn("flex w-full min-w-0 flex-col gap-2", className)}>
			<div
				ref={viewportRef}
				tabIndex={0}
				aria-label={label}
				className={cn(
					"scrollbar-hidden w-full min-w-0 overflow-x-auto overflow-y-hidden outline-none focus-visible:ring-2 focus-visible:ring-ring/60",
					viewportClassName,
				)}
			>
				<div ref={contentRef} className="w-max">
					{children}
				</div>
			</div>
			{/* Kept in the layout even when there is nothing to scroll, so the
			    scrollbar appearing never shifts the content below it. */}
			<div
				ref={trackRef}
				aria-hidden="true"
				onPointerDown={handleTrackPointerDown}
				style={{ height: TRACK_HEIGHT }}
				className={cn(
					"relative w-full shrink-0 touch-none rounded-full bg-muted-foreground/15 transition-opacity duration-200",
					bar.visible ? "opacity-100" : "pointer-events-none opacity-0",
				)}
			>
				<div
					ref={thumbRef}
					onPointerDown={handleThumbPointerDown}
					onPointerMove={handleThumbPointerMove}
					onPointerUp={handleThumbPointerEnd}
					onPointerCancel={handleThumbPointerEnd}
					onLostPointerCapture={handleThumbPointerEnd}
					style={{ width: bar.width, transform: `translateX(${bar.left}px)` }}
					className={cn(
						"absolute inset-y-0 left-0 touch-none rounded-full bg-muted-foreground/45",
						dragging
							? "cursor-grabbing bg-muted-foreground/70"
							: "cursor-grab hover:bg-muted-foreground/70",
					)}
				/>
			</div>
		</div>
	);
}
