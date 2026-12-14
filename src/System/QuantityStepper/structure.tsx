import type { ComponentPropsWithoutRef } from "react";
import { cn } from "../../utils";
import {
	QuantityStepperBase,
	QuantityStepperButtonBase,
	QuantityStepperValueBase,
} from "./primitives";

export function QuantityStepperRoot({
	className,
	...props
}: ComponentPropsWithoutRef<typeof QuantityStepperBase>) {
	return (
		<QuantityStepperBase
			className={cn("ll-font-ja inline-flex items-center gap-1", className)}
			{...props}
		/>
	);
}

export function QuantityStepperButtonPair({
	className,
	...props
}: ComponentPropsWithoutRef<"div">) {
	return (
		<div
			className={cn("flex items-center gap-[0.46rem]", className)}
			{...props}
		/>
	);
}

export function QuantityStepperButton({
	className,
	disabled,
	...props
}: ComponentPropsWithoutRef<typeof QuantityStepperButtonBase>) {
	return (
		<QuantityStepperButtonBase
			className={cn(
				"ll-interactive-filter grid h-5 w-5 shrink-0 place-items-center rounded-full text-ll-true-white focus-visible:outline-3 focus-visible:outline-ll-label",
				disabled
					? "cursor-not-allowed bg-ll-stepper-disabled shadow-[0_2px_0_var(--color-ll-stepper-disabled-shade)]"
					: "cursor-pointer bg-ll-casual-yellow shadow-[0_2px_0_var(--color-ll-stepper-shade)]",
				className,
			)}
			disabled={disabled}
			{...props}
		/>
	);
}

export function QuantityStepperValue({
	className,
	...props
}: ComponentPropsWithoutRef<typeof QuantityStepperValueBase>) {
	return (
		<QuantityStepperValueBase
			className={cn(
				"grid h-[1.9rem] w-[5.56rem] place-items-center rounded-[0.21rem] border border-ll-stepper-value-edge bg-ll-stepper-value text-base leading-none font-bold text-ll-casual-ink tabular-nums shadow-[inset_0_2px_0_color-mix(in_srgb,var(--color-ll-stepper-value-edge)_45%,transparent)] focus-visible:outline-3 focus-visible:outline-ll-label",
				className,
			)}
			{...props}
		/>
	);
}
