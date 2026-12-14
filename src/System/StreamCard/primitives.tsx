import type { ComponentPropsWithoutRef } from "react";

export function StreamCardBase(props: ComponentPropsWithoutRef<"article">) {
	return <article {...props} />;
}

export function StreamCardButtonBase(
	props: ComponentPropsWithoutRef<"button">,
) {
	return <button type={props.type ?? "button"} {...props} />;
}

export function SectionHeadingBase(props: ComponentPropsWithoutRef<"div">) {
	return <div {...props} />;
}
