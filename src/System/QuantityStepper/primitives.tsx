import type { ComponentPropsWithoutRef } from "react";

export function QuantityStepperBase(props: ComponentPropsWithoutRef<"div">) {
	return <div {...props} />;
}

export function QuantityStepperButtonBase(
	props: ComponentPropsWithoutRef<"button">,
) {
	return <button type={props.type ?? "button"} {...props} />;
}

export function QuantityStepperValueBase(
	props: ComponentPropsWithoutRef<"output">,
) {
	return <output {...props} />;
}
