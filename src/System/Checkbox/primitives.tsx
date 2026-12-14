import type { ComponentPropsWithoutRef } from "react";

export function CheckboxInputBase(
	props: Omit<ComponentPropsWithoutRef<"input">, "type">,
) {
	return <input type="checkbox" {...props} />;
}

export function CheckboxLabelBase(props: ComponentPropsWithoutRef<"label">) {
	// biome-ignore lint/a11y/noLabelWithoutControl: control is passed as children by CheckboxField
	return <label {...props} />;
}
