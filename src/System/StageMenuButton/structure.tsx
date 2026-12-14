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
				"absolute top-1/2 right-4 z-10 h-[62%] w-[2.5px] -translate-y-1/2 rotate-[17deg] rounded-full bg-ll-true-white/90",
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
