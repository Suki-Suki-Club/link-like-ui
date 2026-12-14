import type { ComponentPropsWithoutRef } from "react";
import { tv } from "tailwind-variants";
import { cn } from "../../utils";
import { IdolCardBase } from "./primitives";

export type IdolCardRarity = "r" | "sr" | "ur" | "br" | "dr";

const idolCardFrameVariants = tv({
	base: "ll-font-ja relative block aspect-5/7 w-full overflow-hidden rounded-[0.55rem] p-[3px] text-left shadow-[0_3px_10px_color-mix(in_srgb,var(--color-ll-gray)_28%,transparent)]",
	variants: {
		rarity: {
			r: "bg-linear-to-b from-ll-disabled to-ll-badge-gray",
			sr: "bg-linear-to-b from-ll-system-left to-ll-label",
			ur: "bg-linear-to-b from-ll-casual-yellow to-ll-orange",
			br: "bg-linear-to-b from-ll-pink to-ll-badge-accent",
			dr: "bg-linear-to-b from-ll-stage-grade to-ll-system-right",
		},
	},
	defaultVariants: { rarity: "ur" },
});

export interface IdolCardFrameProps
	extends ComponentPropsWithoutRef<typeof IdolCardBase> {
	rarity?: IdolCardRarity;
}

export function IdolCardFrame({
	className,
	rarity = "ur",
	...props
}: IdolCardFrameProps) {
	return (
		<IdolCardBase
			className={cn(idolCardFrameVariants({ rarity }), className)}
			{...props}
		/>
	);
}

export function IdolCardArtwork({
	className,
	...props
}: ComponentPropsWithoutRef<"div">) {
	return (
		<div
			className={cn(
				"relative h-full w-full overflow-hidden rounded-[0.42rem] bg-ll-modal-content-gray",
				className,
			)}
			{...props}
		/>
	);
}

export function IdolCardRarityBadge({
	className,
	...props
}: ComponentPropsWithoutRef<"span">) {
	return (
		<span
			className={cn(
				"absolute top-1.5 left-1.5 z-10 rounded-[0.3rem] bg-ll-gray/55 px-1.5 py-0.5 text-[0.62rem] leading-none font-extrabold tracking-[0.08em] text-ll-true-white italic",
				className,
			)}
			{...props}
		/>
	);
}

export function IdolCardNamePlate({
	className,
	...props
}: ComponentPropsWithoutRef<"div">) {
	return (
		<div
			className={cn(
				"absolute right-0 bottom-0 left-0 z-10 bg-linear-to-t from-ll-gray/72 via-ll-gray/38 to-transparent px-2 pt-5 pb-1.5 text-ll-true-white",
				className,
			)}
			{...props}
		/>
	);
}

export function IdolCardName({
	className,
	...props
}: ComponentPropsWithoutRef<"p">) {
	return (
		<p
			className={cn(
				"truncate text-[0.8rem] leading-tight font-bold [text-shadow:0_1px_2px_color-mix(in_srgb,var(--color-ll-gray)_60%,transparent)]",
				className,
			)}
			{...props}
		/>
	);
}

export function IdolCardMeta({
	className,
	...props
}: ComponentPropsWithoutRef<"p">) {
	return (
		<p
			className={cn(
				"mt-0.5 flex items-center justify-between text-[0.62rem] leading-none font-semibold tabular-nums",
				className,
			)}
			{...props}
		/>
	);
}

export function IdolCardFormationPanel({
	className,
	panelColor,
	style,
	...props
}: ComponentPropsWithoutRef<"article"> & { panelColor: string }) {
	return (
		<IdolCardBase
			className={cn(
				"ll-font-ja relative block aspect-[0.66] w-full text-left",
				className,
			)}
			style={{ backgroundColor: panelColor, ...style }}
			{...props}
		/>
	);
}

export function IdolCardFormationNamePlate({
	className,
	panelColor,
	style,
	...props
}: ComponentPropsWithoutRef<"p"> & { panelColor: string }) {
	return (
		<p
			className={cn(
				"absolute -top-[0.55rem] right-0 z-20 max-w-[72%] truncate px-1.5 py-0.5 text-[0.62rem] leading-none font-extrabold text-ll-true-white",
				className,
			)}
			style={{ backgroundColor: panelColor, ...style }}
			{...props}
		/>
	);
}

export function IdolCardFormationVerticalLabel({
	className,
	...props
}: ComponentPropsWithoutRef<"span">) {
	return (
		<span
			className={cn(
				"absolute z-10 text-[0.58rem] leading-none font-extrabold tracking-[0.14em] text-ll-true-white [writing-mode:vertical-rl] transform-[rotate(180deg)]",
				className,
			)}
			{...props}
		/>
	);
}

export function IdolCardFormationSlot({
	className,
	...props
}: ComponentPropsWithoutRef<"div">) {
	return (
		<div
			className={cn(
				"absolute z-10 aspect-5/7 overflow-hidden rounded-[0.3rem] border-2 border-ll-card-frame bg-ll-modal-content-gray",
				className,
			)}
			{...props}
		/>
	);
}

export function IdolCardFormationEmptySlot({
	className,
	...props
}: ComponentPropsWithoutRef<"div">) {
	return (
		<div
			className={cn(
				"flex h-full w-full items-center justify-center bg-ll-slot-empty text-[1rem] font-bold text-ll-true-white bg-[repeating-linear-gradient(45deg,transparent,transparent_4px,color-mix(in_srgb,var(--color-ll-gray)_22%,transparent)_4px,color-mix(in_srgb,var(--color-ll-gray)_22%,transparent)_5px)]",
				className,
			)}
			{...props}
		>
			+
		</div>
	);
}

export function IdolCardFormationApLabel({
	className,
	...props
}: ComponentPropsWithoutRef<"span">) {
	return (
		<span
			className={cn(
				"absolute top-0 left-0 z-10 bg-ll-card-frame/72 px-1 py-0.5 text-[0.62rem] leading-none font-extrabold text-ll-true-white tabular-nums",
				className,
			)}
			{...props}
		/>
	);
}

/**
 * Three-column formation grid traced from the deck screen: panel 274px,
 * column gap 41px, row gap 50px at 1180px frame width (91.3 / 13.7 /
 * 16.7pt at 393pt). Panels carry their own aspect ratio.
 */
export function IdolCardFormationGrid({
	className,
	...props
}: ComponentPropsWithoutRef<"div">) {
	return (
		<div
			className={cn(
				"grid grid-cols-3 gap-x-[0.86rem] gap-y-[1.04rem]",
				className,
			)}
			{...props}
		/>
	);
}

/** Yellow formation scrollbar: 20px thumb over a thin gray track. */
export function IdolCardFormationScrollbar({
	className,
	thumbRatio = 0.62,
	...props
}: ComponentPropsWithoutRef<"div"> & { thumbRatio?: number }) {
	return (
		<div
			aria-hidden="true"
			className={cn("relative w-[0.42rem]", className)}
			{...props}
		>
			<span className="absolute top-0 bottom-0 left-1/2 w-px -translate-x-1/2 bg-ll-formation-scroll-track" />
			<span
				className="absolute top-0 left-0 w-full rounded-full bg-ll-formation-scroll-thumb"
				style={{ height: `${thumbRatio * 100}%` }}
			/>
		</div>
	);
}
