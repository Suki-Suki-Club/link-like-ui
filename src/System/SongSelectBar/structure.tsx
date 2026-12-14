import type { ComponentPropsWithoutRef } from "react";
import { cn } from "../../utils";
import { SongSelectBase, SongSelectButtonBase } from "./primitives";

/** Empty jacket frame: 61pt square, deep brown, white plus centered. */
export function SongJacketFrame({
	className,
	...props
}: ComponentPropsWithoutRef<typeof SongSelectButtonBase>) {
	return (
		<SongSelectButtonBase
			className={cn(
				"ll-interactive-filter flex size-[3.81rem] shrink-0 cursor-pointer items-center justify-center rounded-[0.27rem] bg-ll-stage-brown-deep text-[1.05rem] leading-none font-light text-ll-true-white focus-visible:outline-3 focus-visible:outline-ll-label [&_img]:size-full [&_img]:object-cover",
				className,
			)}
			{...props}
		/>
	);
}

/** Brown play triangle between jacket frame and song bar: 9x13pt. */
export function SongPlayTriangle({
	className,
	...props
}: ComponentPropsWithoutRef<"span">) {
	return (
		<span
			aria-hidden="true"
			className={cn(
				"h-[0.83rem] w-[0.58rem] shrink-0 bg-ll-stage-brown [clip-path:polygon(0_0,100%_50%,0_100%)]",
				className,
			)}
			{...props}
		/>
	);
}

/**
 * Song bar: 229x43pt deep brown with a centered lighter band one
 * third of the height carrying the prompt text.
 */
export function SongBarShell({
	className,
	...props
}: ComponentPropsWithoutRef<typeof SongSelectButtonBase>) {
	return (
		<SongSelectButtonBase
			className={cn(
				"ll-font-ja ll-interactive-filter flex h-[2.71rem] min-w-0 flex-1 cursor-pointer items-center rounded-[0.23rem] bg-ll-stage-brown-deep focus-visible:outline-3 focus-visible:outline-ll-label",
				className,
			)}
			{...props}
		/>
	);
}

export function SongBarBand({
	className,
	...props
}: ComponentPropsWithoutRef<typeof SongSelectBase>) {
	return (
		<SongSelectBase
			className={cn(
				"flex h-[0.9rem] w-full items-center justify-center gap-1.5 bg-ll-stage-band px-2 text-[0.63rem] leading-none font-bold whitespace-nowrap text-ll-true-white",
				className,
			)}
			{...props}
		/>
	);
}

/** Small orange triangle leading the band prompt text. */
export function SongBarMarker({
	className,
	...props
}: ComponentPropsWithoutRef<"span">) {
	return (
		<span
			aria-hidden="true"
			className={cn(
				"h-[0.52rem] w-[0.38rem] shrink-0 bg-ll-stage-label [clip-path:polygon(0_0,100%_50%,0_100%)]",
				className,
			)}
			{...props}
		/>
	);
}

/** Black deck-name pill: 175x22pt, semicircular caps both ends. */
export function DeckNamePillShell({
	className,
	...props
}: ComponentPropsWithoutRef<typeof SongSelectButtonBase>) {
	return (
		<SongSelectButtonBase
			className={cn(
				"ll-font-ja ll-interactive-filter flex h-[1.35rem] w-[10.92rem] cursor-pointer items-center rounded-full bg-ll-deck-pill pr-[0.6rem] pl-[0.6rem] text-[0.7rem] leading-none font-bold whitespace-nowrap text-ll-true-white focus-visible:outline-3 focus-visible:outline-ll-label",
				className,
			)}
			{...props}
		/>
	);
}

/** Yellow page-count pill beside the deck name: 68x19pt. */
export function DeckPagePillShell({
	className,
	...props
}: ComponentPropsWithoutRef<typeof SongSelectButtonBase>) {
	return (
		<SongSelectButtonBase
			className={cn(
				"ll-font-ja ll-interactive-filter flex h-[1.21rem] w-17 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-ll-deck-page text-[0.68rem] leading-none font-bold whitespace-nowrap text-ll-true-white tabular-nums shadow-[0_0.13rem_0_var(--color-ll-orange)] focus-visible:outline-3 focus-visible:outline-ll-label",
				className,
			)}
			{...props}
		/>
	);
}
