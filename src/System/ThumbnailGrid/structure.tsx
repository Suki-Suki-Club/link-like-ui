import type { ComponentPropsWithoutRef } from "react";
import { tv } from "tailwind-variants";
import { cn } from "../../utils";
import { ThumbnailGridBase, ThumbnailGridItemBase } from "./primitives";

/**
 * Consumer-driven extension (wallpaper picker): no selectable thumbnail
 * grid was measured in the reference material. Geometry and selection
 * ring match the consumer's current settings picker and reuse measured
 * tokens (ll-label ring, tile radius scale from measurements §2).
 */
export function ThumbnailGridRoot({
	className,
	...props
}: ComponentPropsWithoutRef<typeof ThumbnailGridBase>) {
	return (
		<ThumbnailGridBase
			className={cn("ll-font-ja grid grid-cols-4 gap-2", className)}
			{...props}
		/>
	);
}

const thumbnailGridItemVariants = tv({
	base: "ll-interactive-filter grid cursor-pointer justify-items-center gap-1 rounded-2xl p-1.5",
	variants: {
		selected: {
			true: "bg-ll-white shadow-[0_0_0_2px_var(--color-ll-label)]",
			false: "bg-ll-white/60",
		},
	},
	defaultVariants: {
		selected: false,
	},
});

export function ThumbnailGridItem({
	className,
	selected = false,
	...props
}: ComponentPropsWithoutRef<typeof ThumbnailGridItemBase> & {
	selected?: boolean;
}) {
	return (
		<ThumbnailGridItemBase
			aria-pressed={selected}
			className={cn(thumbnailGridItemVariants({ selected }), className)}
			{...props}
		/>
	);
}

export function ThumbnailGridThumb({
	className,
	...props
}: ComponentPropsWithoutRef<"span">) {
	return <span className={cn("relative block w-full", className)} {...props} />;
}

export function ThumbnailGridImage({
	className,
	...props
}: ComponentPropsWithoutRef<"img">) {
	return (
		<img
			alt=""
			className={cn(
				"aspect-3/4 w-full rounded-xl object-cover object-[50%_30%]",
				className,
			)}
			{...props}
		/>
	);
}

/** Gradient swatch shown when an option has no thumbnail image. */
export function ThumbnailGridSwatch({
	className,
	...props
}: ComponentPropsWithoutRef<"span">) {
	return (
		<span
			aria-hidden="true"
			className={cn(
				"block aspect-3/4 w-full rounded-xl bg-linear-to-b from-ll-white via-ll-system-left/40 to-ll-orange/50",
				className,
			)}
			{...props}
		/>
	);
}

export function ThumbnailGridOverlay({
	className,
	...props
}: ComponentPropsWithoutRef<"span">) {
	return (
		<span
			className={cn("absolute inset-0 grid place-items-center", className)}
			{...props}
		/>
	);
}

export function ThumbnailGridOverlayBadge({
	className,
	...props
}: ComponentPropsWithoutRef<"span">) {
	return (
		<span
			className={cn(
				"grid h-7 w-7 place-items-center rounded-full bg-ll-gray/45 text-ll-white",
				className,
			)}
			{...props}
		/>
	);
}

export function ThumbnailGridLabel({
	className,
	...props
}: ComponentPropsWithoutRef<"span">) {
	return (
		<span
			className={cn(
				"flex items-center gap-0.5 text-center text-xs leading-tight font-bold break-all text-ll-gray",
				className,
			)}
			{...props}
		/>
	);
}

export function ThumbnailGridSublabel({
	className,
	...props
}: ComponentPropsWithoutRef<"span">) {
	return (
		<span
			className={cn(
				"text-center text-[0.65rem] leading-tight text-ll-disabled",
				className,
			)}
			{...props}
		/>
	);
}
