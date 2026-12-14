import type { ComponentPropsWithoutRef } from "react";
import { cn } from "../../utils";
import { StatPillBase, StatPillButtonBase } from "./primitives";

export function StatPillRoot({
	className,
	...props
}: ComponentPropsWithoutRef<typeof StatPillBase>) {
	return (
		<StatPillBase
			className={cn(
				"ll-font-ja inline-flex items-center gap-2.5 rounded-full bg-ll-white py-1.5 pr-2 pl-1.5 text-ll-gray shadow-[0_2px_8px_color-mix(in_srgb,var(--color-ll-gray)_22%,transparent)]",
				className,
			)}
			{...props}
		/>
	);
}

export function StatPillRow({
	className,
	...props
}: ComponentPropsWithoutRef<"div">) {
	return (
		<div className={cn("flex items-center gap-2", className)} {...props} />
	);
}

export function StatPillLabel({
	className,
	...props
}: ComponentPropsWithoutRef<"span">) {
	return (
		<span
			className={cn(
				"inline-flex min-w-14 items-center justify-center rounded-full bg-ll-orange px-2.5 py-0.5 text-[0.72rem] leading-none font-bold text-ll-true-white",
				className,
			)}
			{...props}
		/>
	);
}

export function StatPillValue({
	className,
	...props
}: ComponentPropsWithoutRef<"span">) {
	return (
		<span
			className={cn(
				"text-[0.86rem] leading-none font-semibold tabular-nums",
				className,
			)}
			{...props}
		/>
	);
}

export function StatPillAction({
	className,
	...props
}: ComponentPropsWithoutRef<typeof StatPillButtonBase>) {
	return (
		<StatPillButtonBase
			className={cn(
				"ll-interactive-filter shrink-0 cursor-pointer rounded-full border border-ll-casual-yellow-edge bg-ll-casual-yellow px-3.5 py-1.5 text-[0.78rem] leading-none font-bold text-ll-casual-yellow-shade shadow-[0_2px_0_var(--color-ll-casual-yellow-edge)] focus-visible:outline-3 focus-visible:outline-ll-label",
				className,
			)}
			{...props}
		/>
	);
}

export function StatPillAddButton({
	className,
	...props
}: ComponentPropsWithoutRef<typeof StatPillButtonBase>) {
	return (
		<StatPillButtonBase
			className={cn(
				"ll-interactive-filter grid h-8 w-8 shrink-0 cursor-pointer place-items-center rounded-full border border-ll-casual-yellow-edge bg-ll-casual-yellow text-[1.05rem] leading-none font-bold text-ll-true-white shadow-[0_2px_0_var(--color-ll-casual-yellow-edge)] [text-shadow:0_1px_1px_color-mix(in_srgb,var(--color-ll-casual-yellow-shade)_70%,transparent)] focus-visible:outline-3 focus-visible:outline-ll-label",
				className,
			)}
			{...props}
		/>
	);
}

export function MeterTrack({
	className,
	...props
}: ComponentPropsWithoutRef<"div">) {
	return (
		<div
			className={cn(
				"h-[0.42rem] w-full overflow-hidden rounded-full bg-ll-gray",
				className,
			)}
			{...props}
		/>
	);
}

export function MeterFill({
	className,
	style,
	...props
}: ComponentPropsWithoutRef<"div">) {
	return (
		<div
			className={cn(
				"h-full rounded-full bg-linear-to-r from-ll-system-left to-ll-label",
				className,
			)}
			style={style}
			{...props}
		/>
	);
}
