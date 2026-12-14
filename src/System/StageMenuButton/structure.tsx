import type { ComponentPropsWithoutRef } from "react";
import { tv } from "tailwind-variants";
import { cn } from "../../utils";
import { StageMenuBase, StageMenuButtonBase } from "./primitives";

export type StageMenuTone =
	| "quest"
	| "daily"
	| "grade"
	| "learning"
	| "dream"
	| "grand-prix";

const stageMenuButtonVariants = tv({
	base: "ll-font-ja group relative block h-[2.4rem] w-full cursor-pointer text-left focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ll-label disabled:cursor-not-allowed disabled:grayscale",
	variants: {
		tone: {
			quest: "[--ll-stage-color:var(--color-ll-stage-quest)]",
			daily: "[--ll-stage-color:var(--color-ll-stage-daily)]",
			grade: "[--ll-stage-color:var(--color-ll-stage-grade)]",
			learning: "[--ll-stage-color:var(--color-ll-stage-learning)]",
			dream: "[--ll-stage-color:var(--color-ll-stage-dream)]",
			"grand-prix": "[--ll-stage-color:var(--color-ll-stage-grand-prix)]",
		},
	},
	defaultVariants: { tone: "quest" },
});

export interface StageMenuButtonProps
	extends ComponentPropsWithoutRef<typeof StageMenuButtonBase> {
	tone?: StageMenuTone;
}

export function StageMenuButtonRoot({
	className,
	tone = "quest",
	...props
}: StageMenuButtonProps) {
	return (
		<StageMenuButtonBase
			className={cn(stageMenuButtonVariants({ tone }), className)}
			{...props}
		/>
	);
}

export function StageMenuBand({
	className,
	...props
}: ComponentPropsWithoutRef<"span">) {
	return (
		<span
			aria-hidden="true"
			className={cn(
				"absolute inset-0 [clip-path:polygon(0.75rem_0,100%_0,calc(100%-0.75rem)_100%,0_100%)] bg-linear-to-r from-(--ll-stage-color) to-[color-mix(in_srgb,var(--ll-stage-color)_72%,var(--color-ll-true-white))] shadow-[inset_0_-0.22rem_0_color-mix(in_srgb,var(--ll-stage-color)_72%,var(--color-ll-gray))] transition-[filter] duration-150 group-hover:brightness-105",
				className,
			)}
			{...props}
		/>
	);
}

export function StageMenuIconPlate({
	children,
	className,
	...props
}: ComponentPropsWithoutRef<"span">) {
	return (
		<span
			className={cn(
				"absolute top-1/2 -left-1 block h-[2.7rem] w-[3.1rem] -translate-y-1/2 [clip-path:polygon(0.85rem_0,100%_0,calc(100%-0.85rem)_100%,0_100%)] bg-ll-disabled/45 p-[1.5px] text-ll-label",
				className,
			)}
			{...props}
		>
			<span className="grid h-full w-full place-items-center [clip-path:polygon(0.8rem_0,100%_0,calc(100%-0.8rem)_100%,0_100%)] bg-ll-white">
				{children}
			</span>
		</span>
	);
}

export function StageMenuLabel({
	className,
	...props
}: ComponentPropsWithoutRef<"span">) {
	return (
		<span
			className={cn(
				"relative z-10 flex h-full items-center pr-8 pl-[3.4rem] text-[1.18rem] leading-none font-extrabold tracking-[0.01em] text-ll-true-white italic [text-shadow:0_1px_2px_color-mix(in_srgb,var(--color-ll-gray)_45%,transparent)]",
				className,
			)}
			{...props}
		/>
	);
}

export function StageMenuTick({
	className,
	...props
}: ComponentPropsWithoutRef<"span">) {
	return (
		<span
			aria-hidden="true"
			className={cn(
				"absolute top-1/2 right-4 z-10 h-[62%] w-[2.5px] -translate-y-1/2 rotate-17 rounded-full bg-ll-true-white/90",
				className,
			)}
			{...props}
		/>
	);
}

export function StageMenuRoot({
	className,
	...props
}: ComponentPropsWithoutRef<typeof StageMenuBase>) {
	return (
		<StageMenuBase
			className={cn("flex w-full flex-col gap-[0.28rem] pl-1", className)}
			{...props}
		/>
	);
}

const stageTrapezoidVariants = tv({
	base: "ll-font-ja group relative block h-[4.6rem] w-[9.2rem] shrink-0 cursor-pointer focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ll-label disabled:cursor-not-allowed disabled:grayscale",
	variants: {
		tone: {
			orange: "[--ll-trap-color:var(--color-ll-trap-orange)]",
			pink: "[--ll-trap-color:var(--color-ll-stage-quest)]",
		},
		slant: {
			// Left button of the pair: both sides slope in toward the bottom.
			"narrow-bottom": "[clip-path:polygon(0_0,100%_0,85%_100%,15%_100%)]",
			// Right button: left side slopes out toward the bottom, right
			// edge flat where it meets the screen edge.
			"wide-bottom": "[clip-path:polygon(22%_0,100%_0,100%_100%,0_100%)]",
		},
	},
	defaultVariants: { tone: "orange", slant: "narrow-bottom" },
});

export type StageTrapezoidTone = "orange" | "pink";
export type StageTrapezoidSlant = "narrow-bottom" | "wide-bottom";

export interface StageTrapezoidButtonRootProps
	extends ComponentPropsWithoutRef<typeof StageMenuButtonBase> {
	slant?: StageTrapezoidSlant;
	tone?: StageTrapezoidTone;
}

export function StageTrapezoidButtonRoot({
	className,
	slant = "narrow-bottom",
	tone = "orange",
	...props
}: StageTrapezoidButtonRootProps) {
	return (
		<StageMenuButtonBase
			className={cn(stageTrapezoidVariants({ slant, tone }), className)}
			{...props}
		/>
	);
}

/** Solid trapezoid frame behind the artwork window and label band. */
export function StageTrapezoidFrame({
	className,
	...props
}: ComponentPropsWithoutRef<"span">) {
	return (
		<span
			aria-hidden="true"
			className={cn(
				"absolute inset-0 bg-(--ll-trap-color) transition-[filter] duration-150 group-hover:brightness-105",
				className,
			)}
			{...props}
		/>
	);
}

const stageTrapezoidArtworkVariants = tv({
	base: "absolute top-[0.16rem] right-[0.3rem] left-[0.3rem] block h-[2.55rem] overflow-hidden bg-ll-true-white [&_img]:size-full [&_img]:object-cover",
	variants: {
		slant: {
			"narrow-bottom": "[clip-path:polygon(2%_0,98%_0,90%_100%,10%_100%)]",
			"wide-bottom": "[clip-path:polygon(12%_0,100%_0,100%_100%,2%_100%)]",
		},
	},
	defaultVariants: { slant: "narrow-bottom" },
});

export interface StageTrapezoidArtworkProps
	extends ComponentPropsWithoutRef<"span"> {
	slant?: StageTrapezoidSlant;
}

/** Artwork window in the upper 58% of the trapezoid, clipped to match. */
export function StageTrapezoidArtwork({
	className,
	slant = "narrow-bottom",
	...props
}: StageTrapezoidArtworkProps) {
	return (
		<span
			className={cn(stageTrapezoidArtworkVariants({ slant }), className)}
			{...props}
		/>
	);
}

/** White bold label centered in the lower band. */
export function StageTrapezoidLabel({
	className,
	...props
}: ComponentPropsWithoutRef<"span">) {
	return (
		<span
			className={cn(
				"absolute right-0 bottom-0 left-0 flex h-[1.92rem] items-center justify-center text-[1.35rem] leading-none font-extrabold tracking-[0.08em] text-ll-true-white",
				className,
			)}
			{...props}
		/>
	);
}
