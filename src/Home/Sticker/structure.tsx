import type { ComponentPropsWithoutRef } from "react";
import { tv } from "tailwind-variants";
import { cn } from "../../utils";
import {
	HomeStickerBase,
	HomeStickerHandleBase,
	HomeStickerLayerBase,
} from "./primitives";

/**
 * Placement layer for home custom pieces (stickers / card pieces / data
 * pieces). Fills its positioned parent and clips pieces at the wallpaper
 * area edge, matching the original home custom canvas. Pieces opt back
 * into pointer events individually.
 */
export function HomeStickerLayer({
	className,
	...props
}: ComponentPropsWithoutRef<typeof HomeStickerLayerBase>) {
	return (
		<HomeStickerLayerBase
			className={cn(
				"pointer-events-none absolute inset-0 overflow-hidden",
				className,
			)}
			{...props}
		/>
	);
}

export function HomeStickerRoot({
	className,
	...props
}: ComponentPropsWithoutRef<typeof HomeStickerBase>) {
	return <HomeStickerBase className={cn("absolute", className)} {...props} />;
}

export function HomeStickerMedia({
	alt = "",
	className,
	...props
}: ComponentPropsWithoutRef<"img">) {
	return (
		<img
			alt={alt}
			className={cn("block h-full w-full object-contain", className)}
			draggable={false}
			{...props}
		/>
	);
}

/** Selection frame: square corners, ~1pt mid-gray line, no shadow. */
export function HomeStickerFrame({
	className,
	...props
}: ComponentPropsWithoutRef<"div">) {
	return (
		<div
			aria-hidden="true"
			className={cn(
				"pointer-events-none absolute inset-0 border border-ll-sticker-frame",
				className,
			)}
			{...props}
		/>
	);
}

export type HomeStickerCorner =
	| "top-left"
	| "top-right"
	| "bottom-left"
	| "bottom-right";

const handleVariants = tv({
	// Measured handle: ~29pt circle whose center sits ~5pt outside the
	// piece corner, independent of piece size.
	base: "ll-shadow-control pointer-events-auto absolute flex h-[1.8rem] w-[1.8rem] items-center justify-center rounded-full focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ll-label",
	variants: {
		corner: {
			"top-left": "-top-[1.19rem] -left-[1.19rem]",
			"top-right": "-top-[1.19rem] -right-[1.19rem]",
			"bottom-left": "-bottom-[1.19rem] -left-[1.19rem]",
			"bottom-right": "-right-[1.19rem] -bottom-[1.19rem]",
		},
		tone: {
			default: "bg-ll-white text-ll-label",
			delete:
				"bg-linear-to-br from-ll-sticker-delete-from to-ll-sticker-delete-to text-ll-white",
		},
	},
	defaultVariants: {
		tone: "default",
	},
});

export interface HomeStickerHandleProps
	extends ComponentPropsWithoutRef<typeof HomeStickerHandleBase> {
	corner: HomeStickerCorner;
	tone?: "default" | "delete";
}

export function HomeStickerHandle({
	className,
	corner,
	tone,
	...props
}: HomeStickerHandleProps) {
	return (
		<HomeStickerHandleBase
			className={cn(handleVariants({ corner, tone }), className)}
			{...props}
		/>
	);
}
