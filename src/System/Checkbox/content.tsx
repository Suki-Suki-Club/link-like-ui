import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { CheckboxFieldRoot, CheckboxRoot } from "./structure";

export interface CheckboxProps
	extends Omit<
		ComponentPropsWithoutRef<typeof CheckboxRoot>,
		"checked" | "onChange"
	> {
	checked: boolean;
	onCheckedChange?: (checked: boolean) => void;
}

export function Checkbox({
	checked,
	onCheckedChange,
	...props
}: CheckboxProps) {
	return (
		<CheckboxRoot
			checked={checked}
			onChange={(event) => onCheckedChange?.(event.target.checked)}
			{...props}
		/>
	);
}

export interface CheckboxFieldProps extends CheckboxProps {
	children: ReactNode;
	labelClassName?: string;
}

/** Checkbox plus label content in one tappable row. */
export function CheckboxField({
	children,
	labelClassName,
	...props
}: CheckboxFieldProps) {
	return (
		<CheckboxFieldRoot className={labelClassName}>
			<Checkbox {...props} />
			{children}
		</CheckboxFieldRoot>
	);
}
