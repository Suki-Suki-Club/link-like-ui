import type { ComponentPropsWithoutRef } from "react";
import { cn } from "../../utils";
import { StatusHeaderBase, StatusHeaderButtonBase } from "./primitives";

export function StatusHeaderRoot({
	className,
	...props
}: ComponentPropsWithoutRef<typeof StatusHeaderBase>) {
	return (
		<StatusHeaderBase
			className={cn(
				"ll-font-ja flex w-full items-start gap-2 bg-ll-white px-3 pt-1.5 pb-2 text-ll-gray",
				className,
			)}
			{...props}
		/>
	);
}

export function StatusHeaderSide({
	className,
	...props
}: ComponentPropsWithoutRef<"div">) {
	return (
		<div
			className={cn("flex shrink-0 flex-col items-start gap-1", className)}
			{...props}
		/>
	);
}

export function StatusHeaderTime({
	className,
	...props
}: ComponentPropsWithoutRef<"span">) {
	return (
		<span
			className={cn(
				"[font-family:Poppins,'Segoe_UI',sans-serif] text-[1rem] leading-none font-normal tabular-nums",
				className,
			)}
			{...props}
		/>
	);
}

export function StatusHeaderRoundButton({
	className,
	...props
}: ComponentPropsWithoutRef<typeof StatusHeaderButtonBase>) {
	return (
		<StatusHeaderButtonBase
			className={cn(
				"ll-interactive-filter grid h-6 w-6 cursor-pointer place-items-center rounded-full border border-ll-disabled/25 bg-ll-white text-[0.8rem] leading-none font-semibold text-ll-label shadow-[0_1px_4px_color-mix(in_srgb,var(--color-ll-gray)_14%,transparent)] focus-visible:outline-3 focus-visible:outline-ll-label",
				className,
			)}
			{...props}
		/>
	);
}

export function StatusHeaderPill({
	className,
	...props
}: ComponentPropsWithoutRef<typeof StatusHeaderButtonBase>) {
	return (
		<StatusHeaderButtonBase
			className={cn(
				"ll-interactive-filter mt-3 flex h-9 min-w-0 flex-1 cursor-pointer items-stretch overflow-hidden rounded-[0.7rem] border border-ll-disabled/30 bg-ll-white text-left shadow-[0_1px_5px_color-mix(in_srgb,var(--color-ll-gray)_10%,transparent)] focus-visible:outline-3 focus-visible:outline-ll-label",
				className,
			)}
			{...props}
		/>
	);
}

export function StatusHeaderPillIcon({
	className,
	...props
}: ComponentPropsWithoutRef<"span">) {
	return (
		<span
			className={cn(
				"ll-bg-system-gradient grid w-10 shrink-0 place-items-center text-ll-white",
				className,
			)}
			{...props}
		/>
	);
}

export function StatusHeaderField({
	className,
	...props
}: ComponentPropsWithoutRef<"span">) {
	return (
		<span
			className={cn(
				"flex min-w-0 flex-col justify-center px-2 leading-none",
				className,
			)}
			{...props}
		/>
	);
}

export function StatusHeaderFieldLabel({
	className,
	...props
}: ComponentPropsWithoutRef<"span">) {
	return (
		<span
			className={cn(
				"text-[0.52rem] font-medium tracking-[0.04em] text-ll-label",
				className,
			)}
			{...props}
		/>
	);
}

export function StatusHeaderFieldValue({
	className,
	...props
}: ComponentPropsWithoutRef<"span">) {
	return (
		<span
			className={cn(
				"mt-0.5 truncate text-[1.08rem] leading-none font-normal text-ll-gray tabular-nums",
				className,
			)}
			{...props}
		/>
	);
}

export function StatusHeaderDivider({
	className,
	...props
}: ComponentPropsWithoutRef<"span">) {
	return (
		<span
			aria-hidden="true"
			className={cn("my-1.5 w-px shrink-0 bg-ll-disabled/35", className)}
			{...props}
		/>
	);
}

export function StatusHeaderCurrency({
	className,
	...props
}: ComponentPropsWithoutRef<"span">) {
	return (
		<span
			className={cn(
				"flex items-center gap-1 text-[1.08rem] leading-none font-normal tabular-nums",
				className,
			)}
			{...props}
		/>
	);
}
