import type { ComponentPropsWithoutRef } from "react";
import { cn } from "../../utils";
import { CostBubbleBase } from "./primitives";

export function CostBubbleRoot({
	className,
	...props
}: ComponentPropsWithoutRef<typeof CostBubbleBase>) {
	return (
		<CostBubbleBase
			className={cn(
				"ll-font-ja relative inline-flex h-[1.4rem] items-center gap-1 rounded-full border-[0.09rem] border-ll-bubble-blue bg-ll-true-white px-3 text-[0.72rem] leading-none font-bold whitespace-nowrap text-ll-casual-ink tabular-nums",
				className,
			)}
			{...props}
		/>
	);
}

export function CostBubbleTail({
	className,
	...props
}: ComponentPropsWithoutRef<"span">) {
	return (
		<span
			aria-hidden="true"
			className={cn(
				"absolute -bottom-[0.32rem] left-1/2 h-[0.55rem] w-[0.55rem] -translate-x-1/2 rotate-45 border-r-[0.09rem] border-b-[0.09rem] border-ll-bubble-blue bg-ll-true-white",
				className,
			)}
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
