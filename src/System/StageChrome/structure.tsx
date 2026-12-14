import type { ComponentPropsWithoutRef } from "react";
import { tv } from "tailwind-variants";
import { cn } from "../../utils";
import { StageChromeBase, StageChromeButtonBase } from "./primitives";

/**
 * Edge-clipped half pill shared by the stage screens: outer shell 42pt
 * tall with a translucent white band (5.5pt) around a 31pt white core,
 * semicircular cap on the inner side, straight clip at the screen edge.
 * Place it flush against the left/right edge of an overflow-hidden
 * screen; the measured visible widths are screen-specific.
 */
const halfPillVariants = tv({
	base: "ll-font-ja flex h-10.5 bg-ll-true-white/60 p-[0.34rem] shadow-[0_2px_10px_color-mix(in_srgb,var(--color-ll-gray)_25%,transparent)]",
	variants: {
		side: {
			left: "rounded-r-full",
			right: "rounded-l-full",
		},
	},
});

export function HalfPillShell({
	className,
	side,
	...props
}: ComponentPropsWithoutRef<typeof StageChromeBase> & {
	side: "left" | "right";
}) {
	return (
		<StageChromeBase
			className={cn(halfPillVariants({ side }), className)}
			{...props}
		/>
	);
}

const halfPillCoreVariants = tv({
	base: "flex h-full flex-1 items-center bg-ll-true-white text-ll-gray",
	variants: {
		side: {
			left: "rounded-r-full",
			right: "rounded-l-full",
		},
	},
});

export function HalfPillCore({
	className,
	side,
	...props
}: ComponentPropsWithoutRef<typeof StageChromeBase> & {
	side: "left" | "right";
}) {
	return (
		<StageChromeBase
			className={cn(halfPillCoreVariants({ side }), className)}
			{...props}
		/>
	);
}

/** White title glyphs with the measured blue edge (#618ea9). */
export function ScreenTitlePillText({
	className,
	...props
}: ComponentPropsWithoutRef<"span">) {
	return (
		<span
			className={cn(
				"truncate text-[1.18rem] leading-none font-extrabold tracking-wide text-ll-true-white [-webkit-text-stroke:0.09rem_var(--color-ll-stage-title-edge)] [paint-order:stroke_fill] [text-shadow:0_2px_0_color-mix(in_srgb,var(--color-ll-stage-title-edge)_45%,transparent)]",
				className,
			)}
			{...props}
		/>
	);
}

export function PlayPointGaugeTrack({
	className,
	...props
}: ComponentPropsWithoutRef<"div">) {
	return (
		<div
			className={cn(
				"relative h-[0.33rem] w-full overflow-hidden rounded-full bg-ll-playpoint-gauge",
				className,
			)}
			{...props}
		/>
	);
}

export function PlayPointGaugeFill({
	className,
	...props
}: ComponentPropsWithoutRef<"span">) {
	return (
		<span
			className={cn(
				"absolute top-0 left-0 h-full rounded-full bg-ll-playpoint-fill",
				className,
			)}
			{...props}
		/>
	);
}

/** Yellow round add button with the measured orange lower shade. */
export function PlayPointAddButton({
	className,
	...props
}: ComponentPropsWithoutRef<typeof StageChromeButtonBase>) {
	return (
		<StageChromeButtonBase
			className={cn(
				"ll-interactive-filter flex size-[1.17rem] shrink-0 cursor-pointer items-center justify-center rounded-full bg-ll-playpoint-add text-[0.95rem] leading-none font-extrabold text-ll-true-white shadow-[0_0.16rem_0_var(--color-ll-playpoint-add-shade)] focus-visible:outline-3 focus-visible:outline-ll-label",
				className,
			)}
			{...props}
		/>
	);
}
