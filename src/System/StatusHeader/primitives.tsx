import type { ComponentPropsWithoutRef } from "react";

export function StatusHeaderBase(props: ComponentPropsWithoutRef<"header">) {
	return <header {...props} />;
}

export function StatusHeaderButtonBase(
	props: ComponentPropsWithoutRef<"button">,
) {
	return <button type={props.type ?? "button"} {...props} />;
}
