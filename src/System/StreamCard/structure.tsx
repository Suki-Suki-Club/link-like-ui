import type { ComponentPropsWithoutRef } from "react";
import { cn } from "../../utils";
import {
	SectionHeadingBase,
	StreamCardBase,
	StreamCardButtonBase,
} from "./primitives";

export function SectionHeadingRoot({
	className,
	...props
}: ComponentPropsWithoutRef<typeof SectionHeadingBase>) {
	return (
		<SectionHeadingBase
			className={cn(
				"ll-font-ja flex w-full items-baseline justify-between gap-3 bg-ll-white px-3 pt-2.5 pb-1.5 text-ll-gray",
				className,
			)}
			{...props}
		/>
	);
}

export function SectionHeadingTitle({
	className,
	...props
}: ComponentPropsWithoutRef<"h2">) {
	return (
		<h2
			className={cn(
				"flex items-center gap-1.5 text-[1.02rem] leading-none font-semibold tracking-[0.01em]",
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
				"shrink-0 text-[0.68rem] leading-none font-normal text-ll-gray/85 tabular-nums",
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

export function StreamCardLiveBadge({
	className,
	...props
}: ComponentPropsWithoutRef<"span">) {
	return (
		<span
			className={cn(
				"absolute top-2 right-2 inline-flex items-center gap-1 rounded-full bg-ll-badge-red px-2 py-0.5 text-[0.62rem] leading-none font-bold tracking-[0.08em] text-ll-white",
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
				"px-3 py-2 text-[0.86rem] leading-[1.35] font-normal text-ll-gray",
				className,
			)}
			{...props}
		/>
	);
}
