import type { ComponentPropsWithoutRef } from "react";
import { tv } from "tailwind-variants";
import { cn } from "../../utils";
import { GlassPillBase } from "./primitives";

/**
 * Consumer-driven extension built on the measured glass surface token
 * (white 28% + backdrop blur; measurements §2/§10). The pill geometry
 * matches the consumer's current home pills; "chip" is the tighter,
 * shadowless form used over thumbnails. Not a traced original component.
 */
const glassPillVariants = tv({
	base: "ll-font-ja ll-glass-surface inline-flex max-w-full items-center gap-1 truncate rounded-full py-1 text-xs font-bold text-ll-gray",
	variants: {
		variant: {
			pill: "ll-shadow-float px-3",
			chip: "px-2.5",
		},
	},
	defaultVariants: {
		variant: "pill",
	},
});

export type GlassPillVariant = "pill" | "chip";

export function GlassPillRoot({
	className,
	variant,
	...props
}: ComponentPropsWithoutRef<typeof GlassPillBase> & {
	variant?: GlassPillVariant | undefined;
}) {
	return (
		<GlassPillBase
			className={cn(glassPillVariants({ variant }), className)}
			{...props}
		/>
	);
}
