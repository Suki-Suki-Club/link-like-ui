import type { ComponentPropsWithoutRef } from "react";

export function IdolCardBase(props: ComponentPropsWithoutRef<"article">) {
	return <article {...props} />;
}

export function IdolCardButtonBase(props: ComponentPropsWithoutRef<"button">) {
	return <button type={props.type ?? "button"} {...props} />;
}
