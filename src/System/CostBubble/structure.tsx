import type { ComponentPropsWithoutRef } from "react";
import { tv } from "tailwind-variants";
import { cn } from "../../utils";
import { CostBubbleBase } from "./primitives";

const costBubbleRootVariants = tv({
	base: "ll-font-ja relative inline-flex h-[1.4rem] items-center gap-1 rounded-full border-[0.09rem] bg-ll-true-white px-3 text-[0.72rem] leading-none font-bold whitespace-nowrap text-ll-casual-ink tabular-nums",
	variants: {
		variant: {
			cost: "border-ll-bubble-blue",
			alert: "border-ll-bubble-red",
		},
	},
	defaultVariants: { variant: "cost" },
});

const costBubbleTailVariants = tv({
	base: "absolute -bottom-[0.32rem] left-1/2 h-[0.55rem] w-[0.55rem] -translate-x-1/2 rotate-45 border-r-[0.09rem] border-b-[0.09rem] bg-ll-true-white",
	variants: {
		variant: {
			cost: "border-ll-bubble-blue",
			alert: "border-ll-bubble-red",
		},
	},
	defaultVariants: { variant: "cost" },
});

export type CostBubbleVariant = "cost" | "alert";

export interface CostBubbleRootProps
	extends ComponentPropsWithoutRef<typeof CostBubbleBase> {
	variant?: CostBubbleVariant;
}

export function CostBubbleRoot({
	className,
	variant = "cost",
	...props
}: CostBubbleRootProps) {
	return (
		<CostBubbleBase
			className={cn(costBubbleRootVariants({ variant }), className)}
			{...props}
		/>
	);
}

export interface CostBubbleTailProps extends ComponentPropsWithoutRef<"span"> {
	variant?: CostBubbleVariant;
}

export function CostBubbleTail({
	className,
	variant = "cost",
	...props
}: CostBubbleTailProps) {
	return (
		<span
			aria-hidden="true"
			className={cn(costBubbleTailVariants({ variant }), className)}
			{...props}
		/>
	);
}

export function CostBubbleAccent({
	className,
	...props
}: ComponentPropsWithoutRef<"span">) {
	return <span className={cn("text-ll-bubble-pink", className)} {...props} />;
}
