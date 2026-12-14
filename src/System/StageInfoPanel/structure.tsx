import type { ComponentPropsWithoutRef } from "react";
import { tv } from "tailwind-variants";
import { cn } from "../../utils";
import { StageInfoBase } from "./primitives";

/**
 * Orange section label chip on the stage-info panel: 105x14pt, flat at
 * the panel edge with a semicircular cap on the inner side. The right
 * column chip mirrors it (cap on the left, flat at the right edge).
 * Place flush against the panel edge; width is the measured default.
 */
const labelChipVariants = tv({
	base: "ll-font-ja flex h-[0.88rem] w-[6.56rem] items-center bg-ll-stage-label text-[0.63rem] leading-none font-bold whitespace-nowrap text-ll-true-white",
	variants: {
		side: {
			left: "justify-start rounded-r-full pr-3 pl-[0.96rem]",
			right: "justify-center rounded-l-full pr-3 pl-3",
		},
	},
});

export function StageLabelChipShell({
	className,
	side = "left",
	...props
}: ComponentPropsWithoutRef<typeof StageInfoBase> & {
	side?: "left" | "right";
}) {
	return (
		<StageInfoBase
			className={cn(labelChipVariants({ side }), className)}
			{...props}
		/>
	);
}

/**
 * Brown dot-meter chip from the stage-info header rows: 116x14pt,
 * semicircular cap on the left, flat at the panel's right edge.
 */
export function StageMeterChipShell({
	className,
	...props
}: ComponentPropsWithoutRef<typeof StageInfoBase>) {
	return (
		<StageInfoBase
			className={cn(
				"ll-font-ja flex h-[0.88rem] w-[7.27rem] items-center rounded-l-full bg-ll-stage-brown pr-[0.81rem] pl-[0.67rem] text-[0.55rem] leading-none font-bold whitespace-nowrap text-ll-true-white",
				className,
			)}
			{...props}
		/>
	);
}

const meterDotVariants = tv({
	base: "size-1 shrink-0 rounded-full",
	variants: {
		filled: {
			true: "bg-ll-meter-dot",
			false: "bg-ll-meter-dot-empty",
		},
	},
});

export function StageMeterDot({
	className,
	filled,
	...props
}: ComponentPropsWithoutRef<"span"> & { filled: boolean }) {
	return (
		<span
			aria-hidden="true"
			className={cn(meterDotVariants({ filled }), className)}
			{...props}
		/>
	);
}

/**
 * White reward icon circle: 40pt diameter. The reference edge glow
 * varies per item artwork, so no ring color is baked in.
 */
export function RewardIconCircleShell({
	className,
	...props
}: ComponentPropsWithoutRef<typeof StageInfoBase>) {
	return (
		<StageInfoBase
			className={cn(
				"flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-ll-true-white [&_img]:size-full [&_img]:object-contain",
				className,
			)}
			{...props}
		/>
	);
}
