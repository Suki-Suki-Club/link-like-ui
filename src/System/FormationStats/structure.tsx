import type { ComponentPropsWithoutRef } from "react";
import { tv } from "tailwind-variants";
import { cn } from "../../utils";
import { FormationStatsBase, FormationStatsButtonBase } from "./primitives";

/**
 * Cream statistics panel from the formation screen: 356x95pt measured,
 * with dashed gridlines every 18pt. The orange label pills sit on its
 * bottom edge, so the band shell reserves their height below the cream.
 */
export function FormationStatsPanel({
	className,
	...props
}: ComponentPropsWithoutRef<typeof FormationStatsBase>) {
	return (
		<FormationStatsBase
			className={cn(
				"relative h-[5.94rem] w-full rounded-t-[0.9rem] bg-ll-formation-cream",
				className,
			)}
			{...props}
		/>
	);
}

export function FormationStatsGridLine({
	className,
	...props
}: ComponentPropsWithoutRef<"span">) {
	return (
		<span
			aria-hidden="true"
			className={cn(
				"absolute right-[1.1rem] left-[1.1rem] border-t border-dashed border-ll-formation-grid",
				className,
			)}
			{...props}
		/>
	);
}

const formationOrangePillVariants = tv({
	base: "ll-font-ja flex h-[1.35rem] items-center bg-ll-formation-orange text-[0.72rem] leading-none font-bold whitespace-nowrap text-ll-true-white",
	variants: {
		cap: {
			// Style pill: flat against the panel's left edge, round right cap.
			right: "rounded-r-full pr-2.5 pl-[0.7rem]",
			// AP pill: round left cap, flat against the panel's right edge.
			left: "rounded-l-full pr-[0.7rem] pl-3.5",
		},
	},
	defaultVariants: { cap: "right" },
});

export interface FormationOrangePillProps
	extends ComponentPropsWithoutRef<typeof FormationStatsBase> {
	cap?: "left" | "right";
}

export function FormationOrangePill({
	cap = "right",
	className,
	...props
}: FormationOrangePillProps) {
	return (
		<FormationStatsBase
			className={cn(formationOrangePillVariants({ cap }), className)}
			{...props}
		/>
	);
}

const formationBarSegmentVariants = tv({
	base: "w-full border-x border-ll-stage-brown",
	variants: {
		tone: {
			pink: "bg-ll-bar-pink",
			white: "bg-ll-true-white",
			blue: "bg-ll-mood-blue",
		},
	},
});

export type FormationBarTone = "pink" | "white" | "blue";

export function FormationBarSegment({
	className,
	tone,
	...props
}: ComponentPropsWithoutRef<"span"> & { tone: FormationBarTone }) {
	return (
		<span
			aria-hidden="true"
			className={cn(formationBarSegmentVariants({ tone }), className)}
			{...props}
		/>
	);
}

/** Stacked histogram bar: 16pt wide, brown outline, value label above. */
export function FormationStatBarShell({
	className,
	...props
}: ComponentPropsWithoutRef<typeof FormationStatsBase>) {
	return (
		<FormationStatsBase
			className={cn(
				"ll-font-ja flex w-4 flex-col items-center justify-end",
				className,
			)}
			{...props}
		/>
	);
}

export function FormationStatBarValue({
	className,
	...props
}: ComponentPropsWithoutRef<"span">) {
	return (
		<span
			className={cn(
				"mb-[0.12rem] text-[0.72rem] leading-none font-bold text-ll-stage-brown tabular-nums",
				className,
			)}
			{...props}
		/>
	);
}

export function FormationStatBarStack({
	className,
	...props
}: ComponentPropsWithoutRef<"span">) {
	return (
		<span
			className={cn(
				"flex w-full flex-col overflow-hidden border-t border-ll-stage-brown",
				className,
			)}
			{...props}
		/>
	);
}

const formationMoodDotVariants = tv({
	base: "size-[0.54rem] shrink-0 rounded-full",
	variants: {
		tone: {
			pink: "bg-ll-mood-pink",
			blue: "bg-ll-mood-blue",
			neutral: "bg-ll-true-white",
		},
	},
});

export type FormationMoodTone = "pink" | "blue" | "neutral";

export function FormationMoodDot({
	className,
	tone,
	...props
}: ComponentPropsWithoutRef<"span"> & { tone: FormationMoodTone }) {
	return (
		<span
			aria-hidden="true"
			className={cn(formationMoodDotVariants({ tone }), className)}
			{...props}
		/>
	);
}

/** Brown mood pill under the stats band: 79x14pt, colored dot + label. */
export function FormationMoodPillShell({
	className,
	...props
}: ComponentPropsWithoutRef<typeof FormationStatsBase>) {
	return (
		<FormationStatsBase
			className={cn(
				"ll-font-ja flex h-[0.88rem] w-[4.95rem] items-center gap-[0.42rem] rounded-full bg-ll-stage-brown pr-2 pl-[0.42rem] text-[0.66rem] leading-none font-bold whitespace-nowrap text-ll-true-white",
				className,
			)}
			{...props}
		/>
	);
}

/**
 * Yellow period selector pill beside the deck name: 82x19pt, same yellow
 * and orange under-shadow as the page-count pill.
 */
export function FormationPeriodPillShell({
	className,
	...props
}: ComponentPropsWithoutRef<typeof FormationStatsButtonBase>) {
	return (
		<FormationStatsButtonBase
			className={cn(
				"ll-font-ja ll-interactive-filter flex h-[1.19rem] w-[5.13rem] cursor-pointer items-center justify-between rounded-full bg-ll-deck-page pr-[0.72rem] pl-[0.95rem] text-[0.78rem] leading-none font-bold whitespace-nowrap text-ll-true-white tabular-nums shadow-[0_0.13rem_0_var(--color-ll-orange)] focus-visible:outline-3 focus-visible:outline-ll-label [&_svg]:size-[0.72rem]",
				className,
			)}
			{...props}
		/>
	);
}
