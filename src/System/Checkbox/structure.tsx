import type { ComponentPropsWithoutRef } from "react";
import { cn } from "../../utils";
import { CheckboxInputBase, CheckboxLabelBase } from "./primitives";

/**
 * Consumer-driven extension: no checkbox was measured in the reference
 * material. Native input (20px, label-token accent) matching the
 * consumer's current task rows, so form semantics stay native.
 */
export function CheckboxRoot({
	className,
	...props
}: ComponentPropsWithoutRef<typeof CheckboxInputBase>) {
	return (
		<CheckboxInputBase
			className={cn("h-5 w-5 shrink-0 accent-(--color-ll-label)", className)}
			{...props}
		/>
	);
}

export function CheckboxFieldRoot({
	className,
	...props
}: ComponentPropsWithoutRef<typeof CheckboxLabelBase>) {
	return (
		<CheckboxLabelBase
			className={cn(
				"ll-font-ja flex min-h-9 flex-1 cursor-pointer items-center gap-3",
				className,
			)}
			{...props}
		/>
	);
}
