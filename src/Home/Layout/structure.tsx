import type {
	ButtonHTMLAttributes,
	ComponentPropsWithoutRef,
	HTMLAttributes,
} from "react";
import { cn } from "../../utils";
import {
	LayoutButtonBase,
	LayoutLayerBase,
	LayoutRootBase,
} from "./primitives";

export function LayoutRoot({
	className,
	...props
}: ComponentPropsWithoutRef<typeof LayoutRootBase>) {
	return (
		<LayoutRootBase
			className={cn(
				"relative isolate h-dvh w-full overflow-hidden [--ll-home-dock-height:4rem] [--ll-home-sheet-gap:0.95rem] [--ll-home-sheet-top-safe:2rem] bg-linear-to-b from-ll-white via-ll-system-left/14 to-ll-orange/18",
				className,
			)}
			{...props}
		/>
	);
}

export function LayoutBackground({
	className,
	...props
}: ComponentPropsWithoutRef<typeof LayoutLayerBase>) {
	return (
		<LayoutLayerBase
			className={cn(
				"absolute inset-0 bg-[linear-gradient(180deg,color-mix(in_srgb,var(--color-ll-system-left)_18%,var(--color-ll-white))_0%,color-mix(in_srgb,var(--color-ll-white)_92%,var(--color-ll-system-left))_12%,color-mix(in_srgb,var(--color-ll-white)_74%,var(--color-ll-system-left))_36%,color-mix(in_srgb,var(--color-ll-white)_70%,var(--color-ll-orange))_74%,color-mix(in_srgb,var(--color-ll-white)_56%,var(--color-ll-orange))_100%)]",
				className,
			)}
			{...props}
		/>
	);
}

export function LayoutScenery({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) {
	return (
		<div
			className={cn("absolute inset-0 overflow-hidden", className)}
			{...props}
		/>
	);
}

export interface LayoutCustomBackgroundProps {
	poster?: string;
	preload?: "auto" | "metadata" | "none";
	src: string;
	type: "image" | "video";
}

export function LayoutCustomBackground({
	poster,
	preload = "auto",
	src,
	type,
}: LayoutCustomBackgroundProps) {
	if (type === "video") {
		return (
			<div className="absolute inset-0 z-0">
				<video
					autoPlay
					loop
					muted
					playsInline
					poster={poster}
					preload={preload}
					className="h-full w-full object-cover"
					src={src}
				/>
			</div>
		);
	}

	return (
		<div
			className="absolute inset-0 z-0 bg-cover bg-center"
			style={{ backgroundImage: `url(${src})` }}
		/>
	);
}

/**
 * Home custom piece layer: above the wallpaper, below the clock, menu
 * scrim/sheet, header, and dock. Clips pieces at the wallpaper area edge
 * (below the header, above the dock) like the original custom canvas.
 */
export function LayoutStickerLayer({
	className,
	...props
}: HTMLAttributes<HTMLDivElement>) {
	return (
		<div
			className={cn(
				"pointer-events-none absolute inset-x-0 top-[3.05rem] bottom-(--ll-home-dock-height) z-5 overflow-hidden",
				className,
			)}
			{...props}
		/>
	);
}

export function LayoutScrim({
	className,
	...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
	return (
		<LayoutButtonBase
			className={cn("absolute inset-0 z-15 bg-ll-gray/14", className)}
			{...props}
		/>
	);
}
