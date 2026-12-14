import type { ComponentPropsWithoutRef } from "react";
import { cn } from "../../utils";
import {
	SectionHeadingBase,
	StreamCardBase,
	StreamCardButtonBase,
} from "./primitives";

export type SectionHeadingSize = "default" | "small";

export function SectionHeadingRoot({
	className,
	size = "default",
	...props
}: ComponentPropsWithoutRef<typeof SectionHeadingBase> & {
	size?: SectionHeadingSize;
}) {
	return (
		<SectionHeadingBase
			className={cn(
				"ll-font-ja flex w-full items-baseline justify-between gap-3 text-ll-gray",
				// Small headings sit directly on the page surface in the
				// consumer, so no band background or inset padding.
				size === "small" ? "" : "bg-ll-white px-3.5 pt-4 pb-2.5",
				className,
			)}
			{...props}
		/>
	);
}

export function SectionHeadingTitle({
	className,
	size = "default",
	...props
}: ComponentPropsWithoutRef<"h2"> & { size?: SectionHeadingSize }) {
	return (
		<h2
			className={cn(
				"flex items-center leading-none tracking-[0.01em]",
				// Default is the measured Connect heading (measurements §3).
				// "small" is a consumer-driven extension matching the
				// consumer's current small headings, not a traced original.
				size === "small"
					? "gap-2 text-sm font-bold"
					: "gap-1.5 text-[1.3rem] font-semibold",
				className,
			)}
			{...props}
		/>
	);
}

export function SectionHeadingMeta({
	className,
	...props
}: ComponentPropsWithoutRef<"span">) {
	return (
		<span
			className={cn(
				"shrink-0 text-[0.82rem] leading-none font-normal text-ll-gray/85 tabular-nums",
				className,
			)}
			{...props}
		/>
	);
}

export function StreamCardRoot({
	className,
	...props
}: ComponentPropsWithoutRef<typeof StreamCardBase>) {
	return (
		<StreamCardBase
			className={cn("ll-font-ja w-full bg-ll-white text-ll-gray", className)}
			{...props}
		/>
	);
}

export function StreamCardThumbnail({
	className,
	...props
}: ComponentPropsWithoutRef<typeof StreamCardButtonBase>) {
	return (
		<StreamCardButtonBase
			className={cn(
				"ll-interactive-filter relative block aspect-video w-full cursor-pointer overflow-hidden bg-ll-modal-content-gray p-0 focus-visible:outline-3 focus-visible:outline-ll-label",
				className,
			)}
			{...props}
		/>
	);
}

/**
 * Non-interactive thumbnail frame with the same 16:9 geometry as
 * StreamCardThumbnail, for cards whose thumbnail is not a button
 * (consumer-driven extension; the traced Connect thumbnail is tappable).
 */
export function StreamCardThumbnailStatic({
	className,
	...props
}: ComponentPropsWithoutRef<"div">) {
	return (
		<div
			className={cn(
				"relative block aspect-video w-full overflow-hidden bg-ll-modal-content-gray",
				className,
			)}
			{...props}
		/>
	);
}

/**
 * Date chip overlaid on the thumbnail. Consumer-driven extension using
 * the measured glass surface token (white 28% + blur, measurements §2/§10)
 * at the consumer's current chip geometry.
 */
export function StreamCardDateChip({
	className,
	...props
}: ComponentPropsWithoutRef<"span">) {
	return (
		<span
			className={cn(
				"ll-glass-surface absolute bottom-2.5 left-3 rounded-full px-2.5 py-1 text-xs font-bold text-ll-gray",
				className,
			)}
			{...props}
		/>
	);
}

export function StreamCardLiveBadge({
	className,
	...props
}: ComponentPropsWithoutRef<"span">) {
	return (
		<span
			className={cn(
				"absolute top-2.5 right-3 inline-flex items-center gap-1 rounded-full bg-ll-live px-3 py-1 text-[0.72rem] leading-none font-bold tracking-[0.08em] text-ll-white",
				className,
			)}
			{...props}
		/>
	);
}

export function StreamCardTitle({
	className,
	...props
}: ComponentPropsWithoutRef<"h3">) {
	return (
		<h3
			className={cn(
				"px-3.5 py-2.5 text-[1rem] leading-[1.35] font-normal text-ll-gray",
				className,
			)}
			{...props}
		/>
	);
}
